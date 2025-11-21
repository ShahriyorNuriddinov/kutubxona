import axios from "axios";
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Product = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/recipes")
      .then((res) => setData(res.data.recipes))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="p-6">
      <main className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {data.map((item) => {
          return (
            <Link to={`/product/${item.id}`}>
              <div
                key={item.id}
                className="w-full max-w-sm bg-neutral-primary-soft p-6  border-default rounded-base shadow-xs"
              >
                <img className="mb-6" src={item.image} />

                <div>
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="bg-brand-softer border border-brand-subtle text-fg-brand-strong text-xs font-medium px-1.5 py-0.5 rounded-sm">
                      {item.rating} ⭐
                    </span>
                  </div>

                  <h5 className="text-xl text-heading font-semibold tracking-tight mb-3">
                    {item.name}
                  </h5>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xl font-extrabold text-heading">
                      $1,249.99 sum
                    </span>

                    <button
                      type="button"
                      className="inline-flex items-center text-blue-950 bg-green-700 hover:bg-brand-strong border border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-3 py-2 focus:outline-none"
                    >
                      Add to cart
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </main>
    </div>
  );
};

export default Product;
