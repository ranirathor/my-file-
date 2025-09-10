import React from 'react'
import "./Nav.css"
import {Link} from 'react-router-dom'

const Nav = () => {
  return (
    <div className='d3'>

        <ul>

        <li><Link to='/'>Home</Link></li>
        <li><Link to='/about'>About The List</Link></li>
        <li><Link to='/style'>From the Style</Link></li>

        </ul>


    </div>
  )
}

export default Nav