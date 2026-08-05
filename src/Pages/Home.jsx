import React from 'react'
import Banner from '../Component/Banner'
import Product from './Product'

const Home = () => {
  return (
    <div className=''>
      <div className="mt-10">
        <Banner />
      </div>
      <div className=" container mt-10 border-2 rounded-xl border-[#4c52eb] p-5 ">
        <Product />
      </div>
    </div>
  );
}

export default Home
