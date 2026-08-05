import React from 'react'
import Navbar from '../Component/Navbar'
import { Outlet } from 'react-router'

const Root = () => {
  return (
    <div>
        <Navbar/>
        <div className='mt-20'>
           <Outlet/>
        </div>
       
      
    </div>
  )
}

export default Root
