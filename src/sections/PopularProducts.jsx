import { products } from "../constants"
import PopularProductCard from "../Components/PopularProductCard"

const PopularProducts = () => {
  return (
    <section id="products" className="max-container  max-sm:mt-12">
      <div className="flex flex-col justify-start gap-5">
        <h2 className="text-4xl font-palanquin font-bold">
          Our <span className="text-orange-600">Popular</span> Products
        </h2>
        <p className="lg:max-w-xl text-lg leading-8 mt-2 text-slate-gray font-montserrat">
          {" "}
          Explore our most sought-after products, handpicked based on customer
          favorites and top-rated reviews. These selections reflect quality,
          innovation, and style trusted by our community.
        </p>
      </div>
      <div className=" mt-16 grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 sm:gap-6 gap-14">
        {products.map((product) => (
          <PopularProductCard key={product.name} {...product} />
        ))}
      </div>
    </section>
  )
}

export default PopularProducts
