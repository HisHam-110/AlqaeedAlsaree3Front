import common from './ar/common'
import meta from './ar/meta'

export default defineI18nLocale(() => {
  return {
    ...common,
    meta,
  }
})
