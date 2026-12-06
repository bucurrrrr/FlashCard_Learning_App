import { useEffect } from 'react'

const APP_NAME = 'Flashy-Flashcard Learning'

// Sets the browser tab title, so every page is announced with its own name.
export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${APP_NAME}` : APP_NAME
  }, [title])
}
