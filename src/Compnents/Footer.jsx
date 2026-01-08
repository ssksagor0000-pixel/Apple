import React from 'react'
import {RiFacebookLine, RiTwitterFill, RiInstagramLine} from '@remixicon/react';


const Footer = () => {
  return (
    <div className='main-div'>
      <div className="footer">
        <div className="text">
          <h1>Hot Gadgets</h1>
          <h4>You can definitely work.</h4>
        </div>
        <div className="link_button">
          <RiFacebookLine className="social-icon" />
          <RiTwitterFill className="social-icon" />
          <RiInstagramLine className="social-icon" />
          <div className="btn">
            <button>Join Premium</button>
          </div>
        </div>
      </div>
      <div className="bottom-footer">
        <div className="bottom_parts">
          <li><a href="#">Product</a></li>
          <li><a href="#">Browse jobs</a></li>
          <li><a href="#">Remote jobs</a></li>
          <li><a href="#">Startup jobs</a></li>
          <li><a href="#">Company jobs</a></li>
        </div>
        <div className="bottom_parts">
          <li><a href="#">Popular</a></li>
          <li><a href="#">UIUX Design</a></li>
          <li><a href="#">Product Design</a></li>
          <li><a href="#">Back-End Developer</a></li>
          <li><a href="#">Front-End Developer</a></li>
        </div>
        <div className="bottom_parts">
          <li><a href="#">Resource</a></li>
          <li><a href="#">FAQ</a></li>
          <li><a href="#">Support</a></li>
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Terms of Service</a></li>
        </div>
        <div className="bottom_parts">
          <li><a href="#">Company</a></li>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Contact Us</a></li>
          <li><a href="#">Career Tips</a></li>
          <li><a href="#">Careers</a></li>
        </div>
      </div>
    </div>
  )
}

export default Footer