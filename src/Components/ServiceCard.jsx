const ServiceCard = ({ imgURL, label, subtext }) => {
  return (
    <div className="flex-1  w-full rounded-3xl shadow-3xl shadow-gray-400/100 px-10 py-16 ">
      <div className="bg-orange-600 flex justify-center items-center rounded-full h-11 w-11">
        <img src={imgURL} alt={label} height={24} width={24} />
      </div>
      <h3 className="font-montserrat font-bold mt-5 text-3xl">{label}</h3>
      <p className="text-slate-gray font-montserrat text-lg leading-8 mt-2">
        {subtext}
      </p>
    </div>
  )
}

export default ServiceCard
