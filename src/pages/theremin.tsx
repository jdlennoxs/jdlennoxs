import { useEffect, useRef, useState } from 'react'
import { Camera } from '@/components/camera'
import Oscillator from '@/components/Oscillator'
import { useAudioContext } from '@/components/WebAudioContext'
import Analyser from '@/components/Analyser'

const Theremin = () => {
  const [source, setSource] = useState(null)
  const [play, setPlay] = useState(null)

  const [frequency, setFrequency] = useState(440)
  const canvasRef = useRef()

  const { audioContext } = useAudioContext()

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true }).then((src) => {
      setSource(src)
    })

    return () => {
      source?.stop()
    }
  }, [])

  const handleDetect = ({ area, isPresent }) => {
    setFrequency(area / 200 + 200)
    setPlay(isPresent)
  }

  return (
    <div className="flex">
      {source && (
        <Camera displayVideo source={source} onDetect={handleDetect} canvasRef={canvasRef} />
      )}
      <canvas className="app__canvas" ref={canvasRef} />
      {audioContext && play && <Oscillator frequency={frequency} />}
      {audioContext && <Analyser />}
    </div>
  )
}

export default Theremin
