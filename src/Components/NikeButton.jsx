const NikeButton = ({
  label,
  iconUrl,
  backgroundColor,
  borderColor,
  textColor,
  fullWidth,
}) => {
  return (
    <button
      className={`flex cursor-pointer justify-center items-center px-7 py-4 font-montserrat rounded-[30px] transition duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 gap-2 text-lg hover:shadow-lg leading-none ${
        backgroundColor
          ? `${backgroundColor} ${borderColor} ${textColor}`
          : "bg-orange-500 text-white-400 hover:bg-orange-700  hover:shadow-orange-500/70"
      } ${fullWidth && "w-full"} ${fullWidth && "hover:shadow-none"}`}
    >
      {label}
      <span className="max-sm:hidden">
        <img src={iconUrl} className="ml-2 w-5 h-5" />
      </span>
    </button>
  )
}

export default NikeButton
