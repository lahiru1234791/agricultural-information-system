import { useEffect, useState } from 'react'
import loadJson from './loadJson'

// Loads one crop's figures. Paddy (crop 1) uses the short address.
export default function useCropData(address, cropId) {
  const [answer, setAnswer] = useState({})
  const [tries, setTries] = useState(0) // goes up when "Try again" is pressed

  useEffect(() => {
    const url = cropId === '1' ? address : `${address}/${cropId}`
    loadJson(url)
      .then((result) => setAnswer({ cropId, result }))
      .catch(() => setAnswer({ cropId, failed: true }))
  }, [address, cropId, tries])

  const retry = () => {
    setAnswer({}) // shows the loading text again
    setTries(tries + 1)
  }

  return {
    loading: answer.cropId !== cropId,
    failed: answer.failed,
    result: answer.result,
    retry,
    tries,
  }
}
