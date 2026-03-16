import { useState } from "react"

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const toggleMenu = ()=>{
        setIsOpen((prevState)=>!prevState)
    }
    const NavItems = () => {
  const items = [
    { id: 1, root: '#home', name: 'Home' },
    { id: 2, root: '#about', name: 'About' },
    { id: 3, root: '#project', name:'Project' },
    { id: 4, root: '#contact', name: 'Contact' }
  ]

  return (
    <ul className="flex  gap-6  text-neutral-400">
      {items.map((item) => (
        <li key={item.id}>
          <a href={item.root}>{item.name}</a>
        </li>
      ))}
    </ul>
  )
}

  return (
  <div className="fixed top-0 left-0 right-0 h-16 bg-black/90 z-50">

    {/* Top Bar */}
    <div className="max-w-8xl mx-auto h-full flex justify-between items-center px-20">

      {/* Logo */}
      <a href="/" className="text-neutral-400 text-l sm:text-xl font-semibold hover:text-white transition-colors">
        Jahanvi
      </a>

      {/* Desktop Menu */}
      <nav className="hidden sm:flex w-fit justify-center text-l sm:text-xl font-semibold ">
        <NavItems />
      </nav>

      {/* Mobile Button */}
      <button
        onClick={toggleMenu}
        className="sm:hidden"
        aria-label="Toggle Menu"
      >
        <img src={isOpen ? '/assets/x.png' : '/assets/menu.png'} className="w-6 h-6 " />
      </button>

    </div>

    {/* Mobile Menu */}
    {isOpen && (
      <div className="sm:hidden bg-black/70 text-black flex flex-col items-center gap-4 py-4">
        <NavItems />
      </div>
    )}

  </div>
)
}
