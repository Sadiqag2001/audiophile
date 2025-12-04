import React from 'react'

const Navbar = () => {
  return (    
    <div className="usersNavbar h-fit w-full flex justify-between items-center flex-wrap-reverse px-20 py-5 bg-black font-light text-white flex-row gap-4 mb-6">
        <div>
            <h1 className='font-bold'>audiophile</h1>
        </div> 
        <div className='flex flex-row gap-5 '>
            <p>HOME</p>
            <p>HEADPHONES</p>
            <p>SPEAKERS</p>
            <p>EARPHONES</p>
        </div>
        <div>Cart</div>
    </div>
  )
}

export default Navbar
