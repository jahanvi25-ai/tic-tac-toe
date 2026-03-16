import {HackerRoom} from '../components/HackerRoom'
import { PerspectiveCamera } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import CanvasLoader from '../components/CanvasLoader'
import { useMediaQuery } from 'react-responsive'
import { Target } from '../components/Target'
import ReactLogo from '../components/ReactLogo'
import Cube from '../components/Cube'
import Ring from '../components/Ring'
import HeroCamera from '../components/HeroCamera'
import Button from '../components/Button'

export const Hero = () => {
   const isMobile = useMediaQuery({maxWidth:768})
  


  return (
    <section className='min-h-screen flex flex-col bg-black relative w-full ' id='home'>
         <div className='flex flex-col h-full w-full mx-auto  sm:mt-30 mt-28'>
            <p className=' sm:3xl text-2xl text-white font-medium  gap-3 font-generalsans text-center'> Hi, i am Jahanvi
                 <span className="inline-block origin-[70%_70%] animate-[wave_1.5s_ease-in-out_infinite]">🖐️</span>
                 </p>

            <p className="text-3xl sm:text-5xl h-20 font-bold bg-linear-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent animate-pulse text-center"> Bulding the Solution</p>
         
         </div>
         <div className='w-full h-full absolute inset-0'>
                {/* <Leva/> */}
            <Canvas className="w-full h-full">
               <Suspense fallback={<CanvasLoader/>}>
               <PerspectiveCamera makeDefault position={[0,0,26]}/>

               <HeroCamera isMobile={isMobile}>
                  <HackerRoom
                scale={isMobile? 0.07 : 0.1} 
               rotation={[0,-Math.PI,0]}
                position={[2,-8,2]} 
                />
               </HeroCamera>
                 <Target
                 scale={isMobile? 0.4 : 0.6} 
               rotation={[0,-Math.PI+0.6,0]}
                position={isMobile?[-5,-8,2]:[-18,-8,2]} 
                 />
                 <ReactLogo 
                 scale={isMobile? 0.1 : 0.1} 
               rotation={[0,-Math.PI,0]}
                position={isMobile?[6,6,2]:[20,6,2]} 
                 />

                 <Cube 
                  position={isMobile?[6,-10,2]:[18,-8,2]} 
                   scale={isMobile? 0.4 : 0.6} 
                 />

                 <Ring 
                  scale={isMobile? 0.1 : 0.2} 
               rotation={[0,-Math.PI,0]}
                position={isMobile?[-6,6,2]:[-20,6,2]}
                 />

               <ambientLight intensity={1} />
               <pointLight intensity={0.5} position={[0,10,10]}/>
               </Suspense> 
            </Canvas>
         </div>
         <div className='flex  justify-center relative  mx-auto text-center overflow-hidden rounded-xl mt-110 w-fit z-10 bottom-7'>
                <a href="#about" className='w-fit py-1 items-center '>
                    <Button name='Lets Work Together' isBeam containerClass='sm:w-fit  text-2xl text-white font-semibold items-center w-full  sm:min-w-96'/>
                </a>
         </div>
    </section>
  )
}



export default Hero