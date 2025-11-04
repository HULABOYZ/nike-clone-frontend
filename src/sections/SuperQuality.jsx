import ShowButton from "../components/ShowButton"
import { arrowRight } from "../assets/icons"
import { useState, useEffect } from "react"
import { shoe5, shoe7, shoe8 } from "../assets/images"

const paragraphText = `At our company, we are committed to delivering the highest quality footwear that combines comfort, durability, and style. Each pair of shoes is crafted with premium materials and meticulous attention to detail to ensure long-lasting performance and customer satisfaction. Whether you're looking for everyday wear, athletic performance, or formal elegance, our diverse range meets the needs of every lifestyle. We prioritize both innovation and tradition, ensuring our shoes not only look exceptional but also support your feet with unmatched comfort. Trust us to provide footwear that exceeds expectations in both quality and value.`

const SuperQuality = () => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [visibleChunks, setVisibleChunks] = useState(1)
  const [isExpanding, setIsExpanding] = useState(false)

  const chunks = paragraphText
    .split(". ")
    .map((sentence) => (sentence.endsWith(".") ? sentence : sentence + "."))

  useEffect(() => {
    let interval

    if (isExpanding && visibleChunks < chunks.length) {
      interval = setInterval(() => {
        setVisibleChunks((prev) => {
          if (prev >= chunks.length) {
            clearInterval(interval)
            return prev
          }
          return prev + 1
        })
      }, 300)
    }

    if (!isExpanding && visibleChunks > 1) {
      interval = setInterval(() => {
        setVisibleChunks((prev) => {
          if (prev <= 1) {
            clearInterval(interval)
            return prev
          }
          return prev - 1
        })
      }, 300)
    }

    return () => clearInterval(interval)
  }, [isExpanding, visibleChunks])

  const handleToggle = () => {
    const nextState = !isExpanded
    setIsExpanded(nextState)
    setIsExpanding(nextState)
  }

  return (
    <section
      id="about-us"
      className="flex justify-between max-lg:flex-col items-center gap-10 w-full max-container "
    >
      <div className="flex flex-1 flex-col">
        <h2 className="mt-10 text-[48px] font-palanquin capitalize font-bold lg:max-w-lg leading-normal">
          We provide you
          <br />
          <span className="text-orange-600 inline-block mt-3">
            super quality
          </span>{" "}
          shoes
        </h2>

        <div className="mt-6 mb-4 sm:max-w-3xl leading-8 min-h-[300px]">
          <p className="font-montserrat text-slate-gray text-lg leading-8 mt-6 sm:max-w-2xl transition-all duration-300">
            {chunks.map((chunk, idx) => {
              const isVisible = idx < visibleChunks

              return (
                <span
                  key={idx}
                  className={`block transition-all duration-300 ease-out origin-left ${
                    isVisible
                      ? "opacity-100 scale-100 text-xl leading-8"
                      : "opacity-30 scale-95 text-base overflow-hidden"
                  }`}
                  style={{
                    transitionDelay: `${
                      (isExpanding ? idx : chunks.length - idx) * 10
                    }ms`,
                  }}
                >
                  {chunk}
                </span>
              )
            })}
          </p>
        </div>

        <button onClick={handleToggle} className="mt-4">
          <ShowButton
            label={isExpanded ? "Show less" : "Show more"}
            iconUrl={arrowRight}
            isRotated={isExpanded}
          />
        </button>
      </div>
      <div className="flex flex-1 relative justify-center items-center">
        <img
          src={shoe8}
          alt="Nike shoe"
          width={570}
          height={522}
          draggable="false"
          className="object-contain"
        />
      </div>
    </section>
  )
}

export default SuperQuality
