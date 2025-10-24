import React from 'react'
import About from './About'
import Service from './Service'
import '../Css/Home.css'
import Image1 from '../assets/Images/image1.png'

const Home = () => {
  return (
    <>
      <article className="hero-section">
        <div className="hero-img">
          <img src={Image1} alt="" />

          <div className="hero-text">
              <h2>Transform your outdoor spaces into <br />
                  a breathtaking retreat with <br />
                <span>EverstreamSolutions.</span>
              </h2>
              <div className="hero-btn">
                <button>Book Now</button>
                <button>Learn More</button>
              </div>
          </div>
        </div>
      </article>

      <About />
      <Service/>
    </>
  )
}

export default Home