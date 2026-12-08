import {blockContent, headlineContent} from './objects/block-content'
import {gallery} from './objects/gallery'
import {textBox} from './objects/text-box'
import {project} from './documents/project'
import {product} from './documents/product'
import {page} from './documents/page'
import {navigation} from './documents/navigation'
import {productList} from './objects/product-list'
import {homePage} from './documents/home-page'
import {siteSettings} from './documents/site-settings'

export const schemaTypes = [
  blockContent,
  headlineContent,
  gallery,
  textBox,
  productList,
  project,
  product,
  page,
  navigation,
  homePage,
  siteSettings,
]
