import React from "react"
import ReviewCard from "../Components/ReviewCard"
import { reviews } from "../constants"

const CustomerReview = () => {
  return (
    <section className="max-container ">
      <h3 className="font-palanquin font-bold text-4xl text-center max-sm:text-[36px] max-lg:text-[42px]">
        What Our <span className="text-orange-600">Customers</span> Say?
      </h3>
      <p className="text-xl info-text text-slate-gray mt-4 mr-auto leading-8 max-sm:text-start text-center">
        Here are the genuine stories of some of our satisfied customers
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-10 mt-14 ">
        {reviews.map((review) => (
          <ReviewCard key={review.customerName} {...review} />
        ))}
      </div>
    </section>
  )
}

export default CustomerReview
