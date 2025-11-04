import { arrowRight } from "../assets/icons"
import { offer } from "../assets/images"
import NikeButton from "../Components/NikeButton"

const SpecialOffer = () => {
  return (
    <section className="flex justify-between items-center max-xl:flex-col-reverse gap-10 max-container">
      <div className="flex-1">
        <img
          src={offer}
          alt="Shoe Promotion"
          width={773}
          height={687}
          draggable="false"
          loading="lazy"
          className="object-contain w-full"
        />
      </div>
      <div className="flex flex-1 flex-col">
        <h2 className="text-4xl font-palanquin font-bold">
          <span className="text-orange-600">Special </span>
          Offer
        </h2>
        <p className="mt-4 info-text">
          Embark on a shopping journey that redefines your experience with
          unbeatable deals. From premier selections to incredible savings, we
          offer unparalleled value that sets us apart.
        </p>
        <p className="mt-6 info-text">
          Navigate a realm of possibilities designed to fulfill your unique
          desires, surpassing the loftiest expectations. Your journey with us is
          nothing short of exceptional.
        </p>
        <div className="mt-11 flex flex-wrap gap-4">
          <a href="/#products">
            <NikeButton label="Shop now" iconUrl={arrowRight} />
          </a>
          <a href="/#contact-us">
            <NikeButton
              label="Learn more"
              backgroundColor="bg-white hover:shadow-gray-600/80"
              borderColor="border-slate-gray"
              textColor="text-slate-gray"
              iconUrl={arrowRight}
            />
          </a>
        </div>
      </div>
    </section>
  )
}

export default SpecialOffer
