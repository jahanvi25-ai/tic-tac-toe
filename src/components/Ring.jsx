import { useRef, useEffect } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'
import gsap from 'gsap'
export function Ring(props) {
  const ring1 = useRef()
    const ring2 = useRef()
      const ring3 = useRef()
  const { nodes, materials} = useGLTF('/models/scene.compressedRings.glb')

  

  useEffect(() => {
    gsap.to(ring1.current.rotation, {
  y: '+='+ Math.PI * 2,
  duration: 6,
  repeat: -1,
  ease: "none"
}),

 gsap.to(ring2.current.rotation, {
  x: '+=' + Math.PI * 2,
  duration: 8,
  repeat: -1,
  ease: "none"
}),

 gsap.to(ring3.current.rotation, {
  z: '+=' + Math.PI * 2,
  duration: 10,
  repeat: -1,
  ease: "none"
})
  }, [])

  return (
    <group  dispose={null}>
      <group {...props} name="Sketchfab_Scene">
        <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]}>
          <group name="circular_ring_arrayfbx" rotation={[Math.PI / 2, 0, 0]} scale={0.007}>
            <group name="Object_2">
              <group name="RootNode">
                <group
                ref={ring3}
                  name="Orbital_Ring_2"
                  position={[-46.563, 36.76, 52.498]}
                  rotation={[0.96, 0, Math.PI / 5]}>
                  <mesh
                    name="Orbital_Ring_2_Ring_0"
                   
                    geometry={nodes.Orbital_Ring_2_Ring_0.geometry}
                    material={materials.Ring}
                  />
                  <mesh
                    name="Orbital_Ring_2_Ring_light_0"
                   
                    geometry={nodes.Orbital_Ring_2_Ring_light_0.geometry}
                    material={materials.Ring_light}
                  />
                </group>
                <group
                ref={ring2}
                  name="Orbital_Ring_1"
                  position={[56.984, 47.169, -28.342]}
                  rotation={[-0.541, 0, -0.803]}>
                  <mesh
                    name="Orbital_Ring_1_Ring_0"
                  
                    geometry={nodes.Orbital_Ring_1_Ring_0.geometry}
                    material={materials.Ring}
                  />
                  <mesh
                    name="Orbital_Ring_1_Ring_light_0"
                    
                    geometry={nodes.Orbital_Ring_1_Ring_light_0.geometry}
                    material={materials.Ring_light}
                  />
                </group>
                <group ref={ring1} name="Orbital_Ring" position={[0, 79.218, 0]}>
                  <mesh
                    name="Orbital_Ring_Ring_0"
                    
                    geometry={nodes.Orbital_Ring_Ring_0.geometry}
                    material={materials.Ring}
                  />
                  <mesh
                    name="Orbital_Ring_Ring_light_0"
                    
                    geometry={nodes.Orbital_Ring_Ring_light_0.geometry}
                    material={materials.Ring_light}
                  />
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('/models/scene.compressedRings.glb')
export default Ring