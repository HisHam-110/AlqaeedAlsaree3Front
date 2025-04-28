import { FetchError } from 'ofetch'

const VALIDATION_ERROR_CODE = 422
const SERVER_ERROR_CODE = 500

function mapLaravelErrors(errors: Record<string, string[]>) {
  return Object.entries(errors).reduce(
    (acc, [key, messages]) => {
      acc[key] = messages[0] ?? '' // Store as `{ field: message }`
      return acc
    },
    {} as Record<string, string>,
  )
}

export const useSanctumError = (error: unknown) => {
  const isFetchError = error instanceof FetchError
  const isValidationError = isFetchError && error.response?.status === VALIDATION_ERROR_CODE

  const code = isFetchError ? error.response?.status : SERVER_ERROR_CODE

  return {
    isValidationError,
    code,
    message: isFetchError ? error.message : 'Server error',
    errors: isValidationError ? mapLaravelErrors(error.response?._data.errors) : {},
  }
}
