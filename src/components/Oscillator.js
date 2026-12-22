import { useEffect, useContext, useState } from 'react'
import { useAudioContext } from '@/components/WebAudioContext'

export default ({ frequency = 440, type = 'sine' } = {}) => {
  const [oscillator, setOscillator] = useState(undefined)
  const { audioContext } = useAudioContext()

  useEffect(() => {
    const oscillator = audioContext.createOscillator()

    oscillator.frequency.value = frequency
    oscillator.type = type

    oscillator.connect(audioContext.destination)
    oscillator.start()

    setOscillator(oscillator)

    return () => {
      oscillator.stop()
      oscillator.disconnect()
    }
  }, [])

  useEffect(() => {
    if (oscillator) {
      oscillator.frequency.value = frequency
    }
  }, [frequency]) // only trigger this effect when frequency changes

  return null
}
