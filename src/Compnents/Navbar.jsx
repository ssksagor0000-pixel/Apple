import React from 'react'


const Navbar = () => {
  return (
    <>
    <div className="navbar">
      <h1 className="Hot-Gadgets">Hot Gadgets</h1>
      <button className="Sign-Up">Sign Up</button>
    </div>
    
    <div className="Apple-Iphone">
        <h1 className='iphone'>Apple Iphone 13 Pro Max</h1>
        <p>There are many variations of passages of Lorem Ipsum available, but the majority <br /> have suffered alteration in some form, by injected humou.</p>
        <button className="Buy-Now">Buy Now</button>
    </div>

    <div className="image">
            <img src="Images/pngwing 1.png" alt="" className='image-1' />
            <img src="Images/pngwing 1.png" alt="" className='image-2' />
            <img src="Images/pngwing 1.png" alt="" className='image-3'/>
    </div>
    </>
  )
}

export default Navbar
