import common from './en/common'
import meta from './en/meta'
import landing from './en/landing'

export default defineI18nLocale(() => {
  return {
    ...common,
    meta,
    landing,
  }
})
