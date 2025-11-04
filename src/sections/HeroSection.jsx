import NikeButton from "../Components/NikeButton"
import { ShoeCard } from "../Components/ShoeCard"
import { arrowRight } from "../assets/icons"
import { bigShoe1 } from "../assets/images"
import { statistics, shoes } from "../constants"
import { useState } from "react"

const HeroSection = () => {
  const [bigShoeImage, setBigShoeImage] = useState(bigShoe1)
  return (
    <section
      id="home"
      className="w-full flex xl:flex-row flex-col min-h-screen justify-center gap-10 max-container"
    >
      <div className="relative xl:w-2/5 flex flex-col justify-center items-start w-full max-xl:padding-x pt-28">
        <p className="text-xl font-montserrat text-orange-500 hover:animate-shake cursor-grabbing">
          Our All Time <span className="font-bold">GOAT</span> Collections
        </p>
        <h1 className="mt-10 text-8xl font-palanquin max-sm:text-[72px] max-sm:leading-[82px] font-bold">
          <span className="xl:bg-white xl:whitespace-nowrap relative z-10 pr-10">
            The New Arrival
          </span>
          <br />
          <span className="text-orange-600 inline-block mt-3">Nike</span> Shoes
        </h1>
        <div className="mt-6 mb-14 sm:max-w-md leading-8">
          <p className="font-montserrat text-slate-gray text-lg leading-8 mt-6  sm:max-w-sm">
            Discover our new shoes, provides 360° comfort inside your foot and
            wearing it feels like{" "}
            <span
              className="font-montserrat text-slate-gray text-lg leading-8 mt-6 mb-14 sm:max-w-sm
          "
            >
              "এই পথ যদি না শেষ হয়, তবে কেমন হতো তুমি বলো তো?"
            </span>
          </p>
        </div>
        <a href="/#products">
          <NikeButton label="Shop now" iconUrl={arrowRight} />
        </a>
        <div className="flex flex-wrap gap-16 mt-10 w-full justify-start items-start ">
          {statistics.map((stat, idx) => (
            <div key={idx}>
              <p className="text-4xl font-bold font-palanquin">{stat.value}</p>
              <p className="font-montserrat text-slate-gray leading-8">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative flex flex-1 justify-center items-center  xl:min-h-screen max-xl:py-40 bg-primary bg-hero bg-cover bg-center">
        <img
          src={bigShoeImage}
          alt="shoe-collection"
          width={610}
          height={500}
          draggable="false"
          className="object-contain relative z-10"
        />
        <div className="flex sm:gap-6 gap-4 absolute -bottom-[5%] sm:left-[10%] max-sm:px-6">
          {shoes.map((shoe) => (
            <div key={shoe.bigShoe}>
              <ShoeCard
                imageURL={shoe}
                changeBigShoeImage={(shoe) => setBigShoeImage(shoe)}
                bigShoeImage={bigShoeImage}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HeroSection
