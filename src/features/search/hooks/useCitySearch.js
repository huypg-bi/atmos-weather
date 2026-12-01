import { useEffect, useState } from 'react'
import axios from 'axios'
import { getErrorMessage } from '@/shared/services/errorMessage'
import { searchCities } from '../services/geocodingService'
import { DEBOUNCE_MS, MIN_QUERY_LENGTH } from '../constants'

const NO_CITIES = []

/** Gợi ý thành phố theo từ khóa, có debounce và hủy request cũ. */
export function useCitySearch(query) {
  const term = query.trim().normalize('NFC')
  const [result, setResult] = useState({ term: '', cities: NO_CITIES, error: '' })

  useEffect(() => {
    if (term.length < MIN_QUERY_LENGTH) return undefined
    const controller = new AbortController()

    const timer = setTimeout(() => {
      searchCities(term, { signal: controller.signal })
        .then((cities) => setResult({ term, cities, error: '' }))
        .catch((error) => {
          if (axios.isCancel(error)) return
          setResult({ term, cities: NO_CITIES, error: getErrorMessage(error) })
        })
    }, DEBOUNCE_MS)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [term])

  if (term.length < MIN_QUERY_LENGTH) {
    return { status: 'idle', cities: NO_CITIES, error: '' }
  }
  if (result.term !== term) {
    return { status: 'loading', cities: NO_CITIES, error: '' }
  }
  if (result.error) {
    return { status: 'error', cities: NO_CITIES, error: result.error }
  }
  return { status: 'success', cities: result.cities, error: '' }
}
