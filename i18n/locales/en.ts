import common from './en/common'
import meta from './en/meta'

export default defineI18nLocale(() => {
  return {
    ...common,
    meta,
  }
})
