import { useEffect } from 'react'

const APP_NAME = 'Flashy-Flashcard Learning'

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${APP_NAME}` : APP_NAME
  }, [title])
}
