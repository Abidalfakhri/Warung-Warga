import { useEffect } from 'react'

const base = 'Warung Warga: belanja dari tetangga sendiri'

export default function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Warung Warga` : base
  }, [title])
}
