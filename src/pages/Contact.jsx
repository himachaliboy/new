import React from 'react'
import images from "../assets/background.webp"

const Contact = () => {
  return (
    <div>
      <h1>contact</h1>
      <div className="mb-10 rounded-xl overflow-hidden shadow-lg">
        <img
          src={images}
          alt="Heart made of flowers"
          className="w-full object-cover h-64 md:h-80"
        />
      </div>
      
      
    </div>
  )
}

export default Contact
