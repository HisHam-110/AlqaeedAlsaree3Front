import common from './en/common'
import meta from './en/meta'
import landing from './en/landing'
import forms from './en/forms'
import privacy from './en/privacy'

export default defineI18nLocale(() => {
  return {
    ...common,
    meta,
    landing,
    forms,
    privacy,
  }
})
