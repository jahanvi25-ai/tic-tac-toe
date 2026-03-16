import { Canvas } from '@react-three/fiber'
import {myProjects} from '../constants/index'
import { Suspense, useState } from 'react'
import { DirectionalLight } from 'three'
import { Center } from '@react-three/drei'
import {CanvasLoader} from '../components/CanvasLoader'
import DemoComputer from '../components/DemoComputer'
import { OrbitControls } from '@react-three/drei' 

 
const Projects = () => {
 const projectCount = myProjects.length
  const [selectedProjectIdx, setSelectedProjectIdx] = useState(0)
  console.log(selectedProjectIdx)
  const currentProject = myProjects[selectedProjectIdx]
  const handleNavigation = (direction)=>{
      setSelectedProjectIdx((prevIndex)=>{
          if(direction=='previous'){
           return prevIndex == 0? projectCount - 1 : prevIndex - 1
          }
          else{
            return prevIndex == projectCount - 1 ? 0 : prevIndex + 1
          }
      })
  }
  return (
    <section className='c-space my-20' id='project'>
        <p className='head-text'>My Work</p>

        <div className="grid xl:grid-cols-2 grid-cols-1 gap-5 mt-12 w-full">
          <div className="flex flex-col sm:p-10 py-10 px-5 gap-5 relative shadow-2xl shadow-black-200  ">
            <div className="absolute right-0 left-0 pointer-events-none">
             <img src={currentProject.spotlight} alt="spotight" className='w-full object-cover h-96 rounded-xl' />
            </div>
            <div className='p-3 backdrop-filter backdrop-blur-3xl w-fit rounded-lg' style={currentProject.logoStyle} >
              <img src={currentProject.logo} alt="logo" className='w-10 h-10 shadow-sm'/>

            </div>
            <div className='flex flex-col gap-5 my-5 text-white'>
              <p className='text-white text-2xl font-semibold animatedText'>{currentProject.title}</p>
              <p className='animatedText text-white text-xs font-sans font-light '>{currentProject.desc}</p>

            </div>
            <div className='flex flex-wrap gap-5 items-center justify-between'>
               <div className='flex items-center gap-3'>
                  {currentProject.tags.map((tag,index)=>(
                        <div key={index} className='tech-logo'>
                           <img src={tag.path} alt={tag.name} />
                        </div>
                  ))}
               </div>
               <a href={currentProject.href} target='_blank' rel='noreferrer' className='flex items-center gap-2 cursor-pointer text-white'>
                <p className='text-white'>Check Live Site</p>
                <img src='/assets/arrow-up.png' alt="up-arrow" className='w-3 h-3 ' />
               </a>
            </div>
            <div className='flex justify-between items-center mt-7'>
              <button className='arrow-btn bg-red' onClick={()=>handleNavigation('previous')}>
                <img src="/assets/left-arrow.png" alt="left-arrow" className='w-4 h-4'/>
              </button>

              <button className='arrow-btn bg-red' onClick={()=>handleNavigation('next')}>
                <img src="/assets/right-arrow.png" alt="right-arrow" className='w-4 h-4'/>
              </button>

            </div>
          </div>
          <div className='border border-black/90 bg-black/95 h-96 md:h-full rounded-lg'>
             <Canvas>
               <ambientLight intensity={3}/>
               <directionalLight position={[10,10,5]}/>

               <Center>
                <Suspense fallback={<CanvasLoader/>}>
                  <group scale={2} position={[0,-3,0]} rotation={[0,-0.1,0]}>
                   <DemoComputer texture={currentProject.texture}/>
                  </group>
                </Suspense>
               </Center>
                 <OrbitControls maxPolarAngle={Math.PI/2} enableZoom={false}/>
             </Canvas>
          </div>
        </div>
    </section>
  )
}

export default Projects