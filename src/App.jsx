import CameraFeed from "./components/CameraFeed"
import GenerativeCanvas from "./components/GenerativeCanvas"
import { useRef } from "react"

export default function App() {
  const videoRef = useRef(null)

  return (
    
    <div style={{ background: "#111", height: "100vh" }}>
      <CameraFeed videoRef={videoRef} />
      <GenerativeCanvas videoRef={videoRef} />
    </div>
  )
}
