import React from 'react'
import { NavLink } from 'react-router'

const Sidebar = () => {
  return (
    <>
    <div>
        <ul>
            <li>
                <NavLink to={"booke_Flower"}> Flower Booke </NavLink>
            </li>
             <li>
                <NavLink to={"all_Decoration"}> Flower Decoration </NavLink>
            </li>
             <li>
                <NavLink to={"flower_Pot"}> Flower Pot's </NavLink>
            </li>
        </ul>
      

    </div>
    </>
  )
}

export default Sidebar
