import { createContext } from 'react'

const AudioContext = createContext({ audioContext: null, setAudioContext: () => {} })

export default AudioContext
