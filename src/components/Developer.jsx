import { useRef} from 'react'
import { useAnimations, useFBX } from '@react-three/drei'
import { useEffect } from 'react'

export function Developer({activeExperiance,...props}) {
  
  const group = useRef()
  
const salute = useFBX('/models/Salute.fbx')
 const greeting = useFBX('/models/Standing Greeting.fbx')
 const happy = useFBX('/models/Happy.fbx')
  
 useEffect(() => {
  if (!salute?.animations?.length) return
  salute.animations[0].name = "salute"
  if (!greeting?.animations?.length) return
   greeting.animations[0].name = "greeting"
  if (!happy?.animations?.length) return
  happy.animations[0].name = "happy"

}, [salute, greeting, happy])

const animations=[
  ...salute.animations,
...greeting.animations,
...happy.animations
]
const { actions } = useAnimations(animations, group)

useEffect(() => {
  if (!actions) return

  const animationNames = ["salute", "greeting", "happy"]
  const selected = animationNames[activeExperiance]

  // stop all animations first
  Object.values(actions).forEach((action) => {
    action.stop()
  })

  // play selected
  if (selected && actions[selected]) {
    actions[selected]
      .reset()
      .fadeIn(0.3)
      .play()
  }

}, [activeExperiance, actions])

  return (<group>
    <primitive ref={group} object={salute} position={[0,-2.5,0]}  scale={3}/>
  </group>)
}
  export default Developer;
