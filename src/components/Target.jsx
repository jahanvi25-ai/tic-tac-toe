
import { useGLTF } from '@react-three/drei'
import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

export function Target(props) {
 const targetRef = useRef()
  const { nodes, materials } = useGLTF('/models/scene-compressed.glb')
  useGSAP(()=>{
    if(!targetRef.current) return
    gsap.to(targetRef.current.position,{
    y:targetRef.current.position.y + 0.5,
    duration: 1.5,
    repeat: Infinity,
    yoyo: true
  })
  })
   

  return (
    <group ref={targetRef} {...props} dispose={null}>
      <group position={[0, 2.657, -0.133]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Object_4.geometry}
          material={materials.WoodLegs}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Object_5.geometry}
          material={materials.Black}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Object_6.geometry}
          material={materials.Target}
        />
      </group>
    </group>
  )
}

useGLTF.preload('/models/scene-compressed.glb')
export default Target