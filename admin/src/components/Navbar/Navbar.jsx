import React from 'react'
import './Navbar.css'
import {assets} from '../../assets/assets'


const Navbar = () => {

  return (

    <div className='navbar'>

        <img className='logo' src={assets.logo} alt="" />
        
        <img className='profile' src={assets.sanu_image} alt="" />

    </div>
  )
}

export default Navbar