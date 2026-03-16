import Globe from "react-globe.gl"
import Button from "../components/Button"
import {useMediaQuery} from "react-responsive"
import { useState } from "react"
const About = () => {
const [hasCopied, setHasCopied] = useState(false)
  const handleCopy = ()=>{
     navigator.clipboard.writeText('Chauhanjahanvi@69gmail.com')
     setHasCopied(true)
     setTimeout(()=>{
      setHasCopied(false)
     },2000)
  }

   const isMobile = useMediaQuery({maxWidth:480})
   const isTablet = useMediaQuery({maxWidth:768})
   const isDesktop = useMediaQuery({maxWidth:1024})
  return (
    <section className="my-20 mx-30 " id="about">
        <div className="grid xl:grid-cols-3 xl:grid-rows-6 md:grid-cols-2 grid-cols-1 gap-5 h-full">
          <div className="col-span-1 row-span-3">
             <div className="grid-container h-fit sm:h-fit rounded-xl overflow-hidden  w-fit flex flex-col">
  
  <img
    src="/assets/grid1 (2).png"
    className="w-full sm:w-69 object-contain h-fit px-6"
  />

  <p className="mt-4 pl-2 text-white text-xl font-semibold">
    Hi, I'm Jahanvi
  </p>
  <p className="grid-subtext">
    I'am a fresher, but i have worked on my skills in frontend and are focusing on animated 3D websites
  </p>

</div>
          </div>
          <div className="col-span-1 xl:row-span-3">
            <div className="grid-container  rounded-xl overflow-hidden w-fit  h-fit flex flex-col">
               
               <img src="/assets/grid2 (2).png" alt="grid2.png" className="w-full px-6 sm:w-69 h-fit object-contain"/>
               <div>
                 <p className="mt-4 pl-2 text-white text-xl font-semibold">
                Tech Stack
                 </p>
                  <p className="grid-subtext">
                 I specialised in Javascript/Typescript with a focus on react
                  </p>

               </div>

            </div>

          </div>
          <div className="col-span-1 xl:row-span-4 ">
           <div className="grid-container  rounded-xl overflow-hidden  w-fit flex flex-col">
             <div className="rounded-3xl w-full sm:h-81.5 h-fit flex justify-center items-center">
               <Globe
               height={isMobile? 226:isTablet? 300: 360} 
               width={isMobile? 226 :isTablet? 300 : 360 }
               backgroundColor="rgba(0,0,0,0)"
               backgroundImageOpacity={0.5}
               showAtmosphere
               showGraticules
               rendererConfig={{antialias:true, alpha:true}}
               globeImageUrl="https://unpkg.com/three-globe/example/img/earth-night.jpg"
               bumpImageUrl="https://unpkg.com/three-globe/example/img/earth-topology.png"
               />
             </div>
             <div>
              <p className="mt-4 pl-2 text-white text-xl font-semibold"> 
                I work remotely across most timezoans.
              </p>
              <p className="grid-subtext">
                I'am based in India, with remote work available.
              </p>
              <Button name='Contact Me' isBeam containerClass='w-full mt-10 ' />
             </div>
           </div>

          </div>
          <div className="xl:col-span-2 xl:row-span-3">
            <div className="grid-container  rounded-xl overflow-hidden p-2 w-fit flex flex-col">
              <img src="/assets/grid3.png" alt="grid-3" className="w-full sm:h-66.5 h-fit object-contain" />
              <div>
                <p className="grid-headtext">I enjoy coding,through hurdles to solution </p>
                <p className="grid-subtext"> I want to build solutions through coding, everything is not always known i learn while building.</p>
              </div>
            </div>

          </div>
          <div className="xl:col-span-1 xl:row-span-2">
            <div className="grid-container">
              <img src="/assets/grid4.png" alt="grid-4" className="w-full md:h-31.5 sm:h-69 h-fit object-contain sm:object-top"/>
               <div className="space-y-2">
              <p className="grid-subtext  text-center">
               Contact Me
              </p>
              <div className=" copy-container" onClick={handleCopy}>
                <img src={hasCopied?'/assets/tick.svg':'src/assets/copy.svg'} alt="hasCopied" />
                <p className="xl:text-xl md:text-lg text-gray_gradient text-white font-medium">
                  Chauhanjahanvi69@gmail.com
                </p>

              </div>
            </div>

            </div>
           

          </div>
        </div>
    </section>
  )
}

export default About