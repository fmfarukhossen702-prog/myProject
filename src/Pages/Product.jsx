import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { productReducer } from "../Store/slice";
import Card from "../Component/Card";

const Product = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      //   .then(console.log);
      .then((data) => dispatch(productReducer(data.products)));
  }, []);

  const products = useSelector((state) => state.counter.value);
  console.log(products);
  return (
    <>
      <div className="container">
        <h1 className=" text-2xl md:text-4xl text-center font-semibold mb-5  ">Products</h1>
        <div className="flex flex-wrap gap-y-5 lg:justify-between justify-center  gap-y-5 ">
          {products.map((item) => {
            return (
              <Card
                title={item.title}
                rating={item.rating}
                image={item.thumbnail}
                price={item.price}
              />
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Product;
