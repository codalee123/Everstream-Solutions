import '../Css/About.css'
import checkIcon from '../assets/Icons/check-mark.png'
import Image3 from '../assets/Images/image3.jpg'
const About = () => {
  return (
    <>
      <section className="about-section">
          <div className="about-container">
              <div className="about-text">
                <h3>About Everstream Solutions</h3>
                <p>
                  Everstream Solutions provides comprehensive property care and visual <br /> media services designed to enhance your property's value and appeal. <br />
                  With our team of professionals, we deliver quality, affordable, and <br /> reliability to homeowners and business alike.
                </p>

                <p>
                  Our mission is to transform ordinary spaces into extraordinary environments throigh our experts landscaping, cleaning, and visual media services. We take pride in our attention to details and commitment to customer satisfaction.
                </p>

                <article className='about-list'>
                    <div className='icon-text'>
                      <span ><img src={checkIcon}alt="" /></span>
                      <span className='span-2'>Boost property value with professional care</span>
                    </div>

                     <div className='icon-text'>
                      <span ><img src={checkIcon}alt="" /></span>
                      <span className='span-2'>Enhance living environments through expert services</span>
                    </div>

                     <div className='icon-text'>
                      <span><img src={checkIcon}alt="" /></span>
                      <span className='span-2'>Keep spaces secured and visually appealing</span>
                    </div>

                    <div className='icon-text'>
                      <span><img src={checkIcon}alt="" /></span>
                      <span className='span-2'>Seasonal deal to maximize your budget</span>
                    </div>

                    <div className='icon-text'>
                      <span><img src={checkIcon}alt="" /></span>
                      <span className='span-2'>Referral discount for loyal customers</span>
                    </div>
                          
                </article>
              </div>

              <div className="about-img-container">
                <div className="about-img">
                  <img src={Image3} alt="" />
                  <div className="overlay overlay-green"></div>
                   <div className="overlay overlay-orange"></div>
              </div>
              </div>
          </div>
      </section>
    </>
  )
}

export default About