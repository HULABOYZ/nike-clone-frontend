import { star } from "../assets/icons"

const ReviewCard = ({ imgURL, customerName, rating, feedback }) => {
  return (
    <div className="justify-center items-center flex flex-col shadow-xl rounded-3xl shadow-gray-300/100 w-full p-10">
      <img
        src={imgURL}
        alt="Customer card"
        className="rounded-full object-fill w-[120px] h-[120px]"
      />
      <h2 className="font-palanquin text-slate-500">{customerName}</h2>
      <p className="font-palanquin text-slate-gray info-text leading-8 mt-8">
        {feedback}
      </p>
      <div className="flex justify-center items-center mt-8 gap-2">
        <img src={star} alt="star icon" className="" />
        <p className="text-xl info-text">{rating}</p>
      </div>
    </div>
  )
}

export default ReviewCard
