import { useEffect, useRef } from "react"
import axios from "axios"

export default function GenerativeCanvas({ videoRef }) {
  const canvasRef = useRef(null)

  const HF_TOKEN = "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"

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")

    // Full screen
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const drawFrame = async () => {
      if (!videoRef.current || videoRef.current.videoWidth === 0) return

      const video = videoRef.current

      // Draw current video frame to an offscreen canvas
      const offCanvas = document.createElement("canvas")
      offCanvas.width = video.videoWidth
      offCanvas.height = video.videoHeight
      const offCtx = offCanvas.getContext("2d")
      offCtx.drawImage(video, 0, 0, offCanvas.width, offCanvas.height)

      // Convert frame to base64
      const imageBase64 = offCanvas.toDataURL("image/png").split(",")[1]

      try {
        // Hugging Face inference
        const response = await axios.post(
          "https://api-inference.huggingface.co/models/CompVis/stable-diffusion-v1-4",
          {
            inputs: `A painterly Van Gogh style portrait of this image`,
            parameters: {
              init_image: imageBase64,
              strength: 0.7,
              guidance_scale: 7.5,
            },
          },
          {
            headers: {
              Authorization: `Bearer ${HF_TOKEN}`,
              "Content-Type": "application/json",
            },
            responseType: "json",
          }
        )

        const returnedBase64 = response.data?.image || null
        if (returnedBase64) {
          const img = new Image()
          img.src = `data:image/png;base64,${returnedBase64}`
          img.onload = () => {
            // Draw stylized image full screen
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
          }
        }
      } catch (err) {
        console.log("HF API error:", err)
      }
    }

    // Run every 1 second
    const interval = setInterval(drawFrame, 1000)

    // Cleanup
    return () => clearInterval(interval)
  }, [videoRef])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 1,
      }}
    />
  )
}
