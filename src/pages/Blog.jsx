import React from 'react'
import Sidebar from '../Component/Sidebar'
import { Outlet } from 'react-router'

const Blog = () => {
  return (
    <div className="" style={
      {
        display:"flex",
        flexDirection: "row",
        height: "100vh",

      }
    }>
     <Sidebar/>
     <Outlet/>

    </div>
  )
}

export default Blog
