import React, { useRef, useState, useEffect } from 'react'
import * as handTrack from 'handtrackjs'

const defaultParams = {
  flipHorizontal: true,
  outputStride: 16,
  imageScaleFactor: 1,
  maxNumBoxes: 20,
  iouThreshold: 0.2,
  scoreThreshold: 0.6,
  modelType: 'ssd320fpnlite',
  modelSize: 'large',
  bboxLineWidth: '2',
  fontSize: 17,
}

/**
 *
 * @param {Boolean} displayVideo show or not video (default = false)
 * @param {MediaStream} source the video source (REQUIRED)
 * @param {Function} onDetect
 */
export const Camera = ({ displayVideo = false, source, onDetect, canvasRef }) => {
  const webcamRef = useRef()

  const [model, setModel] = useState(null)
  const [timeoutId, setTimeoutId] = useState(null)

  useEffect(() => {
    webcamRef.current.srcObject = source
    webcamRef.current.width = window.innerWidth / 2
    webcamRef.current.height = window.innerHeight / 2

    handTrack.load(defaultParams).then((m) => {
      setModel(m)
    })
  }, [])

  useEffect(() => {
    setTimeoutId(setTimeout(detection, 0))

    return () => {
      clearTimeout(timeoutId)
    }
  }, [model])

  const detection = async () => {
    try {
      if (model) {
        const result = await model.detect(webcamRef.current)
        result.forEach((h) => {
          if (h?.class === 1) {
            const width = h.bbox[2]
            const height = h.bbox[3]
            const area = width * height

            onDetect({ area, isPresent: true })
          } else {
            onDetect({ isPresent: false })
          }
        })
      }
    } catch (err) {
      console.error(err)
    } finally {
      setTimeoutId(setTimeout(detection, 80))
    }
  }

  return (
    <div className="camera">
      <video
        className="camera__video -scale-x-100"
        ref={webcamRef}
        autoPlay
        style={displayVideo ? {} : { display: 'none' }}
      ></video>
    </div>
  )
}
