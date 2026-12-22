import { useEffect, useContext, useState, useRef } from 'react'
import { useAudioContext } from '@/components/WebAudioContext'

export default ({ frequency = 440, type = 'sine' } = {}) => {
  const [analyser, setAnalyser] = useState(undefined)
  const [source, setSource] = useState()
  const [dataArray, setDataArray] = useState(new Uint8Array())
  const { audioContext } = useAudioContext()

  const requestRef = useRef()

  const animate = () => {
    console.log(analyser.getByteTimeDomainData(dataArray))
    analyser.getByteTimeDomainData(dataArray)
    setDataArray(dataArray)
    requestRef.current = requestAnimationFrame(animate)
  }

  useEffect(() => {
    const analyser = audioContext.createAnalyser()
    const source = audioContext.createMediaStreamSource(props.audio)
    setAnalyser(analyser)
    setDataArray(new Uint8Array(analyser.frequencyBinCount))
    // setSource()
    source.connect(analyser)
    requestRef.current = requestAnimationFrame(animate)
    console.log(dataArray)

    return () => {
      analyser.disconnect()
      source.disconnect(analyser)
      cancelAnimationFrame(requestRef.current)
    }
  }, [])

  return null // <AudioVisualiser audioData={this.state.audioData} />
}
