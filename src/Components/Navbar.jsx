import { headerLogo } from "../assets/images"
import { hamburger } from "../assets/icons"
import { navLinks } from "../constants"

const Navbar = () => {
  return (
    <header className="padding-x py-8 absolute z-10 w-full">
      <nav className="flex justify-between items-center max-container  gap-10">
        <a href="/">
          <img src={headerLogo} alt="Nike Logo" width={140} height={29} />
        </a>
        <ul className="flex flex-1 justify-center items-center hide-below-1240 gap-16">
          {navLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="font-montserrat leading-normal text-lg text-slate-500"
              >
                {item.label}
              </a>
            </li>
          ))}
          <a
            href="/#subscribe"
            className="text-slate-800 font-montserrat text-lg leading-relaxed"
          >
            Sign in / Explore now
          </a>
        </ul>
        <div className="hide-above-1240">
          <img src={hamburger} alt="Hamburger" width={25} height={25} />
        </div>
      </nav>
    </header>
  )
}

export default Navbar
