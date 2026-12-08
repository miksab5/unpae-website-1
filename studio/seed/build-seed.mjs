// Converts the HTML of the original unpae.com (seed/source/*.html) into a
// Sanity dataset file (seed/content.ndjson) that can be imported with:
//   npx sanity dataset import seed/content.ndjson production --replace
// Images are referenced by URL and downloaded by Sanity during the import.
import {readFile, writeFile} from 'node:fs/promises'
import {DOMParser} from 'linkedom'

const IMG_BASE = 'https://www.unpae.com/en/'
let counter = 0
const key = () => 'k' + (++counter).toString(36).padStart(5, '0')

async function loadPages(lang) {
  const raw = await readFile(new URL(`./source/${lang}.html`, import.meta.url), 'utf8')
  const pages = {}
  for (const part of raw.split(/^@@@ /m).filter(Boolean)) {
    const [name, ...rest] = part.split('\n')
    pages[name.trim()] = new DOMParser().parseFromString(
      `<!doctype html><html><body>${rest.join('\n')}</body></html>`,
      'text/html',
    )
  }
  return pages
}

function spansOf(node, marks, markDefs, out) {
  for (const c of node.childNodes) {
    if (c.nodeType === 3) {
      const text = c.textContent.replace(/\s+/g, ' ')
      if (text) out.push({_type: 'span', _key: key(), text, marks: [...marks]})
    } else if (c.nodeType === 1) {
      const tag = c.tagName.toLowerCase()
      if (tag === 'br') out.push({_type: 'span', _key: key(), text: '\n', marks: [...marks]})
      else if (tag === 'a') {
        const href = c.getAttribute('href') || ''
        if (!href || href === '#') {
          spansOf(c, marks, markDefs, out)
          continue
        }
        const k = key()
        const def = {_type: 'link', _key: k, href}
        if (c.classList.contains('hl')) def.highlight = true
        markDefs.push(def)
        spansOf(c, [...marks, k], markDefs, out)
      } else if (tag === 'i' || tag === 'em') spansOf(c, [...marks, 'em'], markDefs, out)
      else spansOf(c, marks, markDefs, out)
    }
  }
  return out
}

function block(el, style, extra = {}) {
  const markDefs = []
  let spans = spansOf(el, [], markDefs, [])
  while (spans.length && !spans[0].text.trim()) spans.shift()
  while (spans.length && !spans.at(-1).text.trim()) spans.pop()
  if (!spans.length) return null
  spans[0].text = spans[0].text.replace(/^\s+/, '')
  spans.at(-1).text = spans.at(-1).text.replace(/\s+$/, '')
  const merged = []
  for (const s of spans) {
    s.text = s.text.replace(/ ?\n ?/g, '\n')
    const prev = merged.at(-1)
    if (prev && prev.marks.join() === s.marks.join()) prev.text += s.text
    else merged.push(s)
  }
  const used = new Set(merged.flatMap((s) => s.marks))
  return {
    _type: 'block',
    _key: key(),
    style,
    markDefs: markDefs.filter((d) => used.has(d._key)),
    children: merged,
    ...extra,
  }
}

const emptyBlock = () => ({
  _type: 'block',
  _key: key(),
  style: 'normal',
  markDefs: [],
  children: [{_type: 'span', _key: key(), text: '', marks: []}],
})

function toBlocks(elements) {
  const out = []
  let prevList = false
  for (const el of elements) {
    const tag = el.tagName.toLowerCase()
    if (tag === 'ul') {
      // An empty line separates two consecutive lists (e.g. team members)
      if (prevList) out.push(emptyBlock())
      for (const li of el.querySelectorAll('li')) {
        const b = block(li, 'normal', {listItem: 'bullet', level: 1})
        if (b) out.push(b)
      }
      prevList = true
      continue
    }
    prevList = false
    const b = block(el, ['h2', 'h3', 'h4'].includes(tag) ? tag : 'normal')
    if (b) out.push(b)
  }
  return out
}

const gallery = (carousel) =>
  carousel && {
    _type: 'gallery',
    images: [...carousel.querySelectorAll('img')].map((img) => ({
      _type: 'image',
      _key: key(),
      alt: img.getAttribute('alt') || '',
      _sanityAsset: 'image@' + encodeURI(IMG_BASE + img.getAttribute('src')),
    })),
  }

const text = (el) => el?.textContent.trim().replace(/\s+/g, ' ')

function entry(section) {
  const items = section.querySelectorAll(':scope > .item')
  const header = items[0]
  return {
    date: text(header.querySelector('h3')),
    headline: toBlocks([...header.querySelectorAll(':scope > h2')]).map((b) => ({...b, style: 'normal'})),
    details: toBlocks([...header.querySelectorAll(':scope > ul')]),
    gallery: gallery(section.querySelector('.carousel')),
    body: toBlocks([...(items[1]?.children ?? [])]),
  }
}

function pageSections(doc) {
  return [...doc.querySelector('.main').children].map((el) => {
    if (el.classList.contains('carousel')) return gallery(el)
    const kids = [...el.children]
    const heading = kids[0]?.tagName === 'H3' ? text(kids.shift()) : undefined
    return {_type: 'textBox', heading, body: toBlocks(kids), extraSpacing: el.classList.contains('marg')}
  })
}

function extract(pages) {
  const home = pages.home
  return {
    projects: [...home.querySelectorAll('.main section')].map(entry),
    products: [...pages.shop.querySelectorAll('.main section')].map(entry),
    pages: Object.fromEntries(
      ['about', 'contacts', 'residency-programs', 'open-calls', 'archive'].map((k) => [k, pageSections(pages[k])]),
    ),
    newsletterUrl: home.querySelector('.newsletter a')?.getAttribute('href'),
    newsletterText: text(home.querySelector('.newsletter h2')),
    footerText: text(home.querySelector('.footer .item')),
  }
}

// Internationalized array helpers ({language: 'it', value}, {language: 'en', value})
const isEmpty = (v) => v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length)
const i18n = (type) => (en, it) => {
  const out = []
  if (!isEmpty(it)) out.push({_key: key(), _type: type, language: 'it', value: it})
  if (!isEmpty(en)) out.push({_key: key(), _type: type, language: 'en', value: en})
  return out.length ? out : undefined
}
const S = i18n('internationalizedArrayStringValue')
const B = i18n('internationalizedArrayBlockContentValue')
const H = i18n('internationalizedArrayHeadlineContentValue')

const plain = (blocks) => blocks?.map((b) => b.children.map((c) => c.text).join('')).join(' ') ?? ''
const slugify = (s) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50).replace(/-$/, '')

const PAGE_TITLES = {
  about: ['About', 'Informazioni'],
  contacts: ['Contacts', 'Contatti'],
  'residency-programs': ['Residency programs', 'Programmi di residenza'],
  'open-calls': ['Open calls', 'Open call'],
  archive: ['Archive', 'Archivio'],
}

const en = extract(await loadPages('en'))
const it = extract(await loadPages('it'))
const docs = []

it.projects.forEach((p, i) => {
  const e = en.projects[i]
  const title = plain(p.headline.slice(0, 1))
  docs.push({
    _id: `project-${slugify(title)}`,
    _type: 'project',
    title,
    dateLabel: S(e?.date, p.date),
    headline: H(e?.headline, p.headline),
    gallery: p.gallery ?? e?.gallery,
    body: B(e?.body, p.body),
  })
})

docs.push({
  _id: 'homePage',
  _type: 'homePage',
  projects: docs
    .filter((d) => d._type === 'project')
    .map((d) => ({_type: 'reference', _key: key(), _ref: d._id})),
})

it.products.forEach((p, i) => {
  const e = en.products[i]
  const title = plain(p.headline.slice(-1))
  docs.push({
    _id: `product-${slugify(title)}`,
    _type: 'product',
    title,
    headline: H(e?.headline, p.headline),
    details: B(e?.details, p.details),
    gallery: p.gallery ?? e?.gallery,
    body: B(e?.body, p.body),
    orderRank: (i + 1) * 10,
  })
})

// Addresses of the pages on the current site: [en, it]
const PAGE_ADDRESSES = {
  about: ['about', 'informazioni'],
  contacts: ['contacts', 'contatti'],
  'residency-programs': ['residency-programs', 'programmi-di-residenza'],
  'open-calls': ['open-calls', 'open-call'],
  shop: ['shop', 'shop'],
  archive: ['archive', 'archivio'],
}
const slugs = (k) => ({
  slugEn: {_type: 'slug', current: PAGE_ADDRESSES[k][0]},
  slugIt: {_type: 'slug', current: PAGE_ADDRESSES[k][1]},
})

for (const [k, [titleEn, titleIt]] of Object.entries(PAGE_TITLES)) {
  docs.push({
    _id: `page-${k}`,
    _type: 'page',
    title: S(titleEn, titleIt),
    ...slugs(k),
    sections: it.pages[k].map((s, i) => {
      const e = en.pages[k][i]
      if (s._type === 'gallery') return {...s, _key: key()}
      return {
        _type: 'textBox',
        _key: key(),
        heading: S(e?.heading, s.heading),
        body: B(e?.body, s.body),
        extraSpacing: s.extraSpacing,
      }
    }),
  })
}

docs.push({
  _id: 'page-shop',
  _type: 'page',
  title: S('Shop', 'Shop'),
  ...slugs('shop'),
  sections: [{_type: 'productList', _key: key()}],
})

// Menu order of the current site
docs.push({
  _id: 'navigation',
  _type: 'navigation',
  pages: ['about', 'contacts', 'residency-programs', 'open-calls', 'shop', 'archive'].map((k) => ({
    _type: 'reference',
    _key: key(),
    _ref: `page-${k}`,
  })),
})

docs.push({
  _id: 'siteSettings',
  _type: 'siteSettings',
  supportUrl: 'https://paypal.me/unpaeproject',
  newsletterUrl: en.newsletterUrl,
  newsletterText: S(en.newsletterText, it.newsletterText),
  footerText: S(en.footerText, it.footerText),
})

const ndjson = docs.map((d) => JSON.stringify(d)).join('\n') + '\n'
await writeFile(new URL('./content.ndjson', import.meta.url), ndjson)
console.log(`Wrote ${docs.length} documents (${ndjson.length} bytes)`)
