import { Html, useProgress } from "@react-three/drei"
export const CanvasLoader = () => {
    const {progress} = useProgress()
  return (
    <Html as="div" center className="flex flex-col justify-center items-center">
        <span className="" />
        <p className="text-[14px] text-[0xF1F1F1] font-black m-10">
            {progress != 0? `${progress.toFixed(2)}%`:'Loading...'}
        </p>
    </Html>
  )
}

export default CanvasLoader