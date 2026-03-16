

const Footer = () => {
  return (
    <section className='c-space pt-7 pb-3 border-t z-30 text-white border-black flex flex-wrap items-center justify-between gap-5'>
      <div className='text-white flex gap-2'>
        <p>Terms & Conditions</p>
        <p>|</p>
        <p>Privacy Policy</p>
      </div>
      <div className='flex justify-center'>
        <div className='social-icon  '>
         <a href="https://github.com/jahanvi25-ai" target="_blank" rel="noopener noreferrer">  
         <img src="/assets/github.svg" alt="git-hub" className='w-1/2 h-1/2 translate-x-3'  />
         </a>
        </div>

          <div className='social-icon '>
           <img src="/assets/instagram.svg" alt="Instagram" className='w-1/2 h-1/2 ' />
        </div>

          <div className='social-icon'>
          <a href="https://www.linkedin.com/in/jahanvi-chauhan-b71a2632a/" target="_blank" rel="noopener noreferrer">
             <img src="/assets/LinkedIn.svg" alt="Linkedin" className='w-1/2 h-1/2 translate-x-3' />
          </a>
        </div>
      </div>
      <p className="text-white">© 2026 jahanvi. All rights reserved</p>
    </section>
  )
}

export default Footer
