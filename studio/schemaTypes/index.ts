import {blockContent, headlineContent} from './objects/block-content'
import {gallery} from './objects/gallery'
import {textBox} from './objects/text-box'
import {project} from './documents/project'
import {product} from './documents/product'
import {page} from './documents/page'
import {customPage} from './documents/custom-page'
import {homePage} from './documents/home-page'
import {siteSettings} from './documents/site-settings'

export const schemaTypes = [
  blockContent,
  headlineContent,
  gallery,
  textBox,
  project,
  product,
  page,
  customPage,
  homePage,
  siteSettings,
]
