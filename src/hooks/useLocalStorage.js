import { useCallback, useState } from 'react'

function read(key, initialValue, isValid) {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return { value: initialValue, error: null }
    const parsed = JSON.parse(raw)
    if (isValid && !isValid(parsed)) throw new Error('Saved data has an unexpected format.')
    return { value: parsed, error: null }
  } catch (error) {
    return { value: initialValue, error }
  }
}

// Reads a value from localStorage once and lets you save a new one.
// If the stored data is corrupted, `error` is set and the initial value is used,
// and nothing is overwritten until `reset` is called.
export default function useLocalStorage(key, initialValue, isValid) {
  const [{ value, error }, setState] = useState(() => read(key, initialValue, isValid))
  const [saveError, setSaveError] = useState(null)

  const save = useCallback(
    (next) => {
      setState((prev) => ({ ...prev, value: next }))
      try {
        window.localStorage.setItem(key, JSON.stringify(next))
        setSaveError(null)
      } catch (err) {
        setSaveError(err)
      }
    },
    [key],
  )

  const reset = useCallback(() => {
    try {
      window.localStorage.removeItem(key)
    } catch {
      // nothing else to do, the next save will try again
    }
    setState({ value: initialValue, error: null })
  }, [key, initialValue])

  return [value, save, { error, saveError, reset }]
}
