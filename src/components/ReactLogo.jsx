
import { Float, useGLTF } from '@react-three/drei'

export function ReactLogo(props) {
  const { nodes, materials } = useGLTF('/models/scene-compressed2.glb')
  return (
    <Float  dispose={null}>
      <group {...props} scale={0.006}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes['React-Logo_Material002_0'].geometry}
          material={materials['Material.002']}
          position={[0, 7.935, -20.102]}
          rotation={[0, 0, -Math.PI / 2]}
          scale={[33.166, 33.166, 48.734]}
        />
      </group>
    </Float>
  )
}

useGLTF.preload('/models/scene-compressed2.glb')

export default ReactLogo
