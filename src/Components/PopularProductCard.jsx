import { star } from "../assets/icons"

const PopularProductCard = ({ imgURL, name, price, rating }) => {
  return (
    <div className="flex flex-col max-sm:justify-center max-sm:items-center max-sm:w-full max-lg:justify-center max-lg:items-center max-lg:w-full">
      <div>
        <img
          src={imgURL}
          alt={name}
          draggable="false"
          className="object-fill h-220 w-220 overflow-visible shadow-2xl rounded-[30px]"
        />
      </div>
      <div className="mt-6 flex justify-start gap-3">
        <img src={star} alt="rating" height={24} width={24} />
        <p className="font-montserrat text-slate-gray text-xl leading-normal">
          {rating}
        </p>
      </div>
      <h3 className="mt-2 font-palanquin text-xl leading-normal text-slate-gray font-semibold">
        {name}
      </h3>
      <p className="mt-2 font-montserrat text-2xl leading-normal font-semibold text-orange-600">
        {price}
      </p>
    </div>
  )
}

export default PopularProductCard
