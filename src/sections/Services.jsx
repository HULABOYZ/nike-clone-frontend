import ServiceCard from "../Components/ServiceCard"
import { services } from "../constants"

const Services = () => {
  return (
    <section className="justify-center max-container flex-wrap gap-9  grid sm:grid-cols-1 lg:grid-cols-3">
      {services.map((service) => (
        <ServiceCard key={service.label} {...service} />
      ))}
    </section>
  )
}

export default Services
