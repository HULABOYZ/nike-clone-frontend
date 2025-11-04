import { arrowRight } from "../assets/icons"
import NikeButton from "../Components/NikeButton"

const Subscribe = () => {
  return (
    <section
      className="max-container flex justify-between items-center max-lg:flex-col gap-10"
      id="subscribe"
    >
      <h3 className="text-4xl leading-[68px] font-palanquin font-semibold lg:max-w-md">
        Sign Up For
        <span className="text-orange-600"> Updates </span>&
        <span className="text-orange-600"> Newsletters</span>
      </h3>
      <div
        className="lg:max-w-[40%] w-full flex items-center max-sm:flex-col max-sm:gap-10 sm:border sm:border-slate-gray gap-5 sm:rounded-full sm:p-2.5
      "
      >
        <input type="text" placeholder="subscribe@nike.com" className="input" />
        <div className="flex max-sm:justify-end items-center max-sm:w-full">
          <NikeButton label="Sign Up" iconUrl={arrowRight} fullWidth />
        </div>
      </div>
    </section>
  )
}

export default Subscribe
