import React from 'react'
import '../Css/Footer.css'
import telephone from '../assets/Icons/telephone (1).png'
import message from '../assets/Icons/email (1).png'
import internet from '../assets/Icons/internet.png'
import location from '../assets/Icons/location.png'

const Footer = () => {

  return (
    <>
      <section className="contact-container">
        <footer className="contact-content">
          <div className="contact-txt">
            <h2>Everstream <span>Solutions</span></h2>
            <p>Professional services to keep your property in pristine condition. Quality, reliability, and customer satisfaction are our top priorities. </p>
          </div>

          <div className="contact-details">
            <h2>Contact Us</h2>
            <div>
              <span><img src={telephone} alt="" />
              </span>
              <span>(555) 123-4567</span>
            </div>

            <div>
              <span><img src={message} alt="" /></span>
              <span>info@everstreamsolutions.com
              </span>
            </div>

            <div>
              <span><img src={internet} alt="" /></span>
              <span>www.everstreamsolutions.com
              </span>
            </div>

            <div>
              <span><img src={location} alt="" /></span>
              <span>123 Business Ave, Suite 200, City, ST 12345
              </span>
            </div>
          </div>

        </footer>
        <div className="copyright">
          &copy; 2025 Everstream Solutions. All rights reserved.
        </div>
      
      </section>
    </>
  )
}

export default Footer