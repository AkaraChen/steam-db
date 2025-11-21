import { useCallback, useState, useEffect } from 'react'

export function useUrlParamState<T extends string | number>(
  key: string,
  defaultValue: T
): [T, (value: T) => void] {
  const getValueFromUrl = useCallback(() => {
    const params = new URLSearchParams(window.location.search)
    const param = params.get(key)
    if (!param) return defaultValue

    if (typeof defaultValue === 'number') {
      const num = Number(param)
      return (isNaN(num) ? defaultValue : num) as T
    }
    return param as T
  }, [key, defaultValue])

  const [value, setValue] = useState<T>(getValueFromUrl)

  const updateValue = useCallback(
    (newValue: T) => {
      const url = new URL(window.location.href)
      if (newValue === defaultValue || newValue === '' || newValue === 0) {
        url.searchParams.delete(key)
      } else {
        url.searchParams.set(key, String(newValue))
      }
      window.history.pushState({}, '', url)
      setValue(newValue)
    },
    [key, defaultValue]
  )

  useEffect(() => {
    const handlePopState = () => {
      setValue(getValueFromUrl())
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [getValueFromUrl])

  return [value, updateValue]
}
