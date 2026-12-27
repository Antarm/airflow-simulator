import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'
import towerUrl from '../models/airflow-tower.glb?url'

function Tower() {
  const { scene } = useGLTF(towerUrl)
  return <primitive object={scene} />
}

export default function TowerPreview() {
  return (
    <div
      className="tower-preview"
      role="img"
      aria-label="3D PC tower with a wood front and glass side. Drag to rotate."
    >
      <Canvas
        frameloop="demand"
        camera={{ position: [0.6, -0.09, 1.1], fov: 32 }}
      >
        <hemisphereLight intensity={1.8} groundColor="#c9b7af" />
        <directionalLight position={[4, 5, 3]} intensity={2.4} />
        <directionalLight position={[-3, 1, 2]} intensity={1.5} />
        <Tower />
        <OrbitControls enablePan={false} enableZoom={false} />
      </Canvas>
    </div>
  )
}
