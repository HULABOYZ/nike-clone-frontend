export const ShoeCard = ({ imageURL, changeBigShoeImage, bigShoeImage }) => {
  const handleClick = () => {
    if (bigShoeImage !== imageURL.bigShoe) {
      changeBigShoeImage(imageURL.bigShoe)
    }
  }
  return (
    <div
      className={`border-2 border-orange-600 rounded-xl ${
        bigShoeImage === imageURL.bigShoe
          ? "border-orange-600"
          : "border-transparent"
      } cursor-pointer max-sm:flex-1`}
      onClick={handleClick}
    >
      <div className="flex flex-1 justify-center items-center bg-card bg-center bg-cover sm:w-40 sm:h-40 rounded-xl">
        <img
          src={imageURL.thumbnail}
          alt="Shoe collection"
          width={125}
          height={100}
          draggable="false"
          className="object-contain"
        />
      </div>
    </div>
  )
}
