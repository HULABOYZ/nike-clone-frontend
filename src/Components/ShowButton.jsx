const ShowButton = ({ label, iconUrl, isRotated }) => {
  return (
    <button className="flex cursor-pointer justify-center items-center px-7 py-4 leading-none bg-orange-500 text-white-400 hover:bg-orange-700  hover: shadow-lg font-montserrat rounded-[30px] transition duration-300 ease-in-out hover:-translate-y-1 hover:scale-110  gap-2 text-lg">
      {label}
      <span className="max-sm:hidden">
        <img src={iconUrl} className={` ${isRotated ? "rotate-180" : ""}`} />
      </span>
    </button>
  )
}

export default ShowButton
