import common from './ar/common'
import meta from './ar/meta'
import landing from './ar/landing'

export default defineI18nLocale(() => {
  return {
    ...common,
    meta,
    landing,
  }
})
