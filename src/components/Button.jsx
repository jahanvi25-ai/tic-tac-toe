
const Button = ({name,isBeam= false, containerClass}) => {
  return (
    <button className={`btn ${containerClass} items-center flex justify-center gap-2 `}>
        {isBeam &&(
            <span className="flex w-3 h-3 relative">
                <span className="ping-dot items-center"/>
            </span>
        )}
        {name}
    </button>
  )
}

export default Button