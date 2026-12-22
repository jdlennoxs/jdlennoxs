import { useContext, useEffect, useState } from 'react'
import AudioContext from './AudioContext'

function Provider({ children }) {
  const [audioContext, setAudioContext] = useState(null)
  console.log(audioContext)
  return (
    <AudioContext.Provider value={{ audioContext, setAudioContext }}>
      {children}
    </AudioContext.Provider>
  )
}

export default function AudioProvider({ children }) {
  const ctx = useContext(AudioContext)
  useEffect(() => {
    ctx.setAudioContext(new (window.AudioContext || window.webkitAudioContext)())
  }, [])
  return <Provider>{children}</Provider>
}

export function useAudioContext() {
  return useContext(AudioContext)
}
