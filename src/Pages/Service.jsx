import '../Css/Service.css'
import Image1 from '../assets/Images/woman.png'
import icon1 from '../assets/Icons/cut.png'
import icon2 from '../assets/Icons/recycle-bin.png'
import icon3 from '../assets/Icons/photography.png'


const Service = () => {

  const services = [
    {
      id: 1,
      title:"Tailored Landscaping/Grass Cutting",
      description:"Craft outdoor spaces that reflect your unique vision, while increasing the overall value of your property with our customized landscaping services.",
      icon:`${icon1}`
    },
    {
      id: 2,
      title:"Revitalizing Carpet Cleaning",
      description:"Our thorough carpet cleaning services ensure that your indoor environments are just as appealing as your outdoor spaces, improving air quality and aesthetics.",
      icon:`${icon2}`
    },
    {
      id: 3,
      title:"Professional Lawn Care",
      description:"Keep your green spaces vibrant year-round with our meticulous lawn maintenance packages designed for optimal health and beauty.",
      icon:`${icon2}`
    },
    {
      id: 4,
      title:"Property Preservation",
      description:"Keep your green spaces vibrant year-round with our meticulous lawn maintenance packages designed for optimal health and beauty.",
      icon:`${icon2}`
    },
     {
      id: 5,
      title:"Photography",
      description:"We take professional events, portrait & estate photograph, also captures memorable with quality imagery",
      icon:`${icon3}`
    },

  ]
  return (
    <>
      <blockquote className="services">
          <div className="service-container">
              <div className="service-img">
                <img src={Image1} alt="" />
              </div>

              <div className="service-content">
                <div className="service-header">
                  <h2>Our Service</h2>
                  <p>Our dedicated team specializes in enhancing both the aesthetic and functional aspects of  your outdoor spaces, ensuring they not only look beautiful but also serve your needs.
                  Experience expert landscaping, meticulous lawn care, and through carpet cleaning that  elevate your propert's appeal value
                  </p>
                </div>

                <div className="service-grid">
                  {services.map((service) =>(
                    <div className="service-card" key={service.id}>
                      <div className="icon">
                        <div className="service-title">
                          <img src={service.icon} alt="" className='service-icon' />
                          <h3>{service.title}</h3>
                        </div>
                        <p>{service.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
          </div>
      </blockquote>
    </>
  )
}

export default Service