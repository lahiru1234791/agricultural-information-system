import { useEffect, useState } from 'react'
import loadJson from './loadJson'

// Loads one crop's figures. Paddy (crop 1) uses the short address.
export default function useCropData(address, cropId) {
  const [answer, setAnswer] = useState({})

  useEffect(() => {
    const url = cropId === '1' ? address : `${address}/${cropId}`
    loadJson(url)
      .then((result) => setAnswer({ cropId, result }))
      .catch(() => setAnswer({ cropId, failed: true }))
  }, [address, cropId])

  return {
    loading: answer.cropId !== cropId,
    failed: answer.failed,
    result: answer.result,
  }
}
