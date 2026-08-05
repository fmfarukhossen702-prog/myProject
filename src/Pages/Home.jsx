import React from "react";
import Banner from "../Component/Banner";
import Product from "./Product";
import { useSelector } from "react-redux";
import About from "./About";
import Services from "./Services";
import Contact from "./Contact";

const Home = () => {
  const active = useSelector((state) => state.counter.active);
  return (
    <div className="">
      <div className={` ${active ? "mt-35 " : "mt-10"}  `}>
        <Banner />
      </div>

      <div className=" container mt-10 md:mt-30 border-2 rounded-xl border-[#4c52eb] p-5 ">
        <Product />
      </div>
      <div className= "  flex flex-col gap-5 py-20 ">
        <About />
        <Services />
        <Contact />
      </div>
    </div>
  );
};

export default Home;
