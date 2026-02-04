import React, { useEffect, useState } from 'react'

function Usecallapi(filterdata){

    const[singeldata,setsingeldata]=useState(null)

    async function getsingeldata(){
        const response=await fetch(filterdata)
        const data=await response.json()
        setsingeldata(data)
    }

        useEffect(()=>{
            getsingeldata()
        },[filterdata])
    
  return singeldata
}

export default Usecallapi
