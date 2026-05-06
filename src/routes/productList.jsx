import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/productList")({
  component: RouteComponent,
});

function RouteComponent() {
  const [list, setList] = useState([]);
  function productListcomponent() {
    useEffect(() => {
      const fetchDate = async () => {
        const response = await fetch(
          "https://api.freeapi.app/api/v1/public/randomproducts",
          { method: "GET" },
        );

        const data = await response.json();
        setList(data.data.data);
      };
      fetchDate();
    }, []);
  }

  {
    productListcomponent();
  }
  return (
    <div className="bg-[#efefef]">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center py-12 space-y-3">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 leading-tight">
            Take a look at what’s new <br />
            <span className="text-neutral-900">in the store</span>
          </h2>

          <div className="w-20 h-1 bg-blue-500 mx-auto rounded-lg mt-3"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
          {list.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-neutral-200"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={item.images[0]}
                  loading="lazy"
                  alt={item.title}
                  className="w-full h-48 object-cover "
                />

                {/* Discount badge */}
                <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                  {item.discountPercentage}% OFF
                </span>
              </div>

              {/* Content */}
              <div className="p-4 space-y-3">
                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
                  {item.title}
                </h3>

                {/* Price + rating */}
                <div className="flex justify-between items-center">
                  <p className="text-xl font-bold text-gray-900">
                    ${item.price.toFixed(2)}
                  </p>

                  <p className="flex items-center gap-1 text-yellow-500 font-medium">
                    <i className="ri-star-fill"></i>
                    {item.rating}
                  </p>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-500 line-clamp-2">
                  {item.description}
                </p>

                {/* Stock + category */}
                <div className="flex justify-between items-center">
                  <span className="text-xs text-green-600 font-medium">
                    In stock: {item.stock}
                  </span>

                  <span className="bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full capitalize">
                    {item.category}
                  </span>
                </div>

                {/* Button */}
                <button
                  className="w-full mt-2 bg-black text-white py-2 rounded-lg font-medium 
                hover:shadow-[inset_0px_0px_10px_rgba(255,255,255,0.5)] active:scale-95 transition duration-200
                shadow-[inset_0px_0px_10px_rgba(255,255,255,0.6)]
                "
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className=""></div>
      </div>
    </div>
  );
}
