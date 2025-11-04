import { copyrightSign } from "../assets/icons"
import { footerLogo } from "../assets/images"
import { footerLinks, socialMedia } from "../constants"

const footer = () => {
  return (
    <footer className="max-container" id="contact-us">
      <div className="flex justify-between items-start gap-20 flex-wrap max-lg:flex-col ">
        <div className="flex flex-col items-start">
          <a href="/">
            <img src={footerLogo} alt="Nike Logo" width={150} height={46} />
          </a>
          <p className="font-montserrat mt-8 text-base leading-7 text-white-400 sm:max-w-sm">
            Get shoes ready for the new term at your nearest Nike store. Find
            your perfect size in the store. Get rewards, so hurry up now!
          </p>
          <div className="flex items-center gap-5 mt-8">
            {socialMedia.map((icon) => (
              <div className="flex items-center justify-center w-12 h-12 bg-white rounded-full">
                <a href={icon.url} target="_blank" rel="noopener noreferrer">
                  <img
                    src={icon.src}
                    alt={icon.alt}
                    width={24}
                    height={24}
                    className="cursor-pointer"
                  />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-1 justify-between lg:gap-14  gap-20 flex-wrap max-sm:flex-col">
          {footerLinks.map((section) => (
            <div key={section} className="text-nowrap">
              <h4 className="text-2xl max-sm:text-xl font-montserrat font-medium leading-normal">
                {section.title}
              </h4>
              <ul className="mt-4 max-sm:mt-8 font-palanquin text-lg max-sm:text-base">
                {section.links.map((link) => (
                  <a
                    href={link.link}
                    className="mt-4 hover:text-orange-400 hover:underline"
                  >
                    <li key={link.name} className="mb-3 font-montserrat">
                      {link.name}{" "}
                    </li>
                  </a>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between max-sm:flex-col max-sm:items-center mt-20">
        <div className="flex flex-1 justify-start items-center gap-2 max-sm:font-montserrat cursor-pointer">
          <img src={copyrightSign} alt="copy right logo" />
          <p className="font-montserrat">All rights reserved @Nike 2025</p>
        </div>
        <p className="max-sm:mt-4 font-montserrat cursor-pointer">
          Terms and Conditions
        </p>
      </div>
    </footer>
  )
}

export default footer
