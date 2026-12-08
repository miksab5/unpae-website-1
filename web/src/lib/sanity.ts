import {createClient} from '@sanity/client'
import {createImageUrlBuilder} from '@sanity/image-url'
import {readFile} from 'node:fs/promises'
import {parse, evaluate} from 'groq-js'
import type {Lang} from './i18n'

const projectId: string | undefined =
  import.meta.env.PUBLIC_SANITY_PROJECT_ID ?? (import.meta.env.PUBLIC_USE_SEED ? undefined : 'g7dqxq71')
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production'

const client = projectId
  ? createClient({projectId, dataset, apiVersion: '2026-12-01', useCdn: false, perspective: 'published'})
  : null

const builder = client ? createImageUrlBuilder(client) : null

let seed: unknown[] | null = null
async function loadSeed() {
  if (!seed) {
    const file = new URL('../studio/seed/content.ndjson', `file://${process.cwd()}/`)
    const text = await readFile(file, 'utf8')
    seed = text
      .split('\n')
      .filter((line) => line.trim())
      .map((line) => JSON.parse(line))
  }
  return seed
}

/** Runs a GROQ query against Sanity, or against the local seed file when no project is configured. */
export async function query<T>(groq: string, params: Record<string, unknown> = {}): Promise<T> {
  if (client) return client.fetch<T>(groq, params)
  const result = await evaluate(parse(groq, {params}), {dataset: await loadSeed(), params})
  return (await result.get()) as T
}

export type SanityImage = {
  _key: string
  alt?: string
  asset?: {_ref: string}
  /** Only in the local seed file: "image@<url>" */
  _sanityAsset?: string
}

export function imageUrl(image: SanityImage, height = 1200) {
  if (image._sanityAsset) return image._sanityAsset.replace(/^image@/, '')
  if (!builder || !image.asset) return ''
  return builder.image(image).height(height).fit('max').auto('format').url()
}

/** Picks the value for `lang` from an internationalized array field. */
export const t = (field: string, lang: Lang) => `${field}[language == "${lang}"][0].value`
