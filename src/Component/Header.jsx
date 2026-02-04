import React from 'react'
import { NavLink } from 'react-router'

export function Header(){
    let name="All kind's of Flower and Flower Decoration works"
    
  return(

    <div className='nav'>
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center text-xl font-bold text-pink-800">
            <p>{name}</p>
        </div>

    <div className="right">
        <ul className="flex space-x-6 text-pink-700 font-medium">
            <li className="hover:text-pink-900 cursor-pointer" ><NavLink to={"/"}>Home</NavLink></li>
             <li className="hover:text-pink-900 cursor-pointer"><NavLink to={"/about"}>About</NavLink></li>
              <li className="hover:text-pink-900 cursor-pointer"><NavLink to={"/contact"}>Contact</NavLink></li>
               <li className="hover:text-pink-900 cursor-pointer"> <NavLink to={"/blog"}>Blog</NavLink></li>
               <li>
  <NavLink to="/cart" className="hover:text-yellow-200 flex items-center gap-1">
    🛒 <span>Cart</span>
  </NavLink>
</li>
        </ul>
    </div>
    </div>
    

   )
  }

