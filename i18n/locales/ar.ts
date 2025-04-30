import common from './ar/common'
import meta from './ar/meta'
import landing from './ar/landing'
import forms from './ar/forms'

export default defineI18nLocale(() => {
  return {
    ...common,
    meta,
    landing,
    forms,
  }
})
