
import { practiceExperiences } from "../constants"
import { OrbitControls } from "@react-three/drei"
import { Suspense } from "react"
import CanvasLoader from '../components/CanvasLoader'
import Developer from '../components/Developer'
import { Canvas } from "@react-three/fiber"
import { useState } from "react"
const Experiance = () => {
  const [activeExperiance, setActiveExperiance] = useState(0)
  return (
    <section className="c-space my-20">
        <div className="text-white  w-full">
          <h3 className="font-semibold text-4xl">My Practice Experiance</h3>

          <div className="work-container">
            <div className="work-canvas">
               <Canvas>
                   <ambientLight intensity={7}/>
                   <spotLight position={[10,10,10]} angle={0.15} penumbra={1}/>
                   <directionalLight position={[10,10,10]} intensity={1}/>
                   <OrbitControls enableZoom={false} maxPolarAngle={Math.PI/2} />
                <Suspense fallback={<CanvasLoader />}>
                    <Developer activeExperiance={activeExperiance} position-y={-3} scale={10}/>
                </Suspense>
               </Canvas>
            </div>
            <div className="work-content">
               <div className="sm:py-10 py-5 px-5 sm:px-2.5">
                     {practiceExperiences.map(({id,focus,duration,tech,description,icon})=>(
                        <div key={id} className="work-content_container group"
                        onMouseEnter={()=>setActiveExperiance(id)}
                        onMouseLeave={()=>setActiveExperiance(1)}
                        > 
                             <div className="flex flex-col justify-start items-center py-2 h-full">
                                 <div className="work-content_logo">
                                     <img src={icon} alt="logo" className="w-full h-full " />
                                 </div>
                                 <div className="work-content_bar"/>
                             </div>
                             <div className="sm:p-5 px-2.5 py-5">
                                     <p className="font-bold text-white">{tech}</p> 
                                     <p className="text-sm mb-5">
                                       {focus} --{duration}
                                     </p>
                                     <p className="group-hover:text-whitetransition ease-in-out duration-500">
                                        {description}
                                     </p>
                             </div>
                        </div>
                     ))}
               </div>
            </div>
          </div>
        </div>

    </section>
  )
}

export default Experiance