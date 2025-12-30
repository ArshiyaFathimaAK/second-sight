import { useEffect } from "react"

export default function CameraFeed({ videoRef }) {
  useEffect(() => {
    if (!videoRef.current) return

    navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
      videoRef.current.srcObject = stream
      videoRef.current.play()
    })
  }, [videoRef])

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      style={{
        display: "none"  // hide the video
      }}
    />
  )
}
