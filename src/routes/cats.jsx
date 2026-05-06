import { CatchBoundary, createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/cats")({
  component: RouteComponent,
});

function RouteComponent() {
  const [cats, setCats] = useState({});

  const fetchData = async () => {
    const response = await fetch(
      "https://api.freeapi.app/api/v1/public/cats/cat/random",
    );
    const data = await response.json();
    setCats(data.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const changeData = () => {
    fetchData();
  };

  return (
    <div className="bg-orange-400/60">
      <div className="flex justify-center items-center flex-col h-screen">
        <div
          className="max-w-md w-full bg-white/50 backdrop-blur-md rounded-2xl 
shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-neutral-200"
        >
          <div className="">
            <img
              src={cats.image}
              alt="Random Cat"
              className="w-full h-80 object-cover transform hover:scale-105 transition duration-500"
            />
          </div>

          <div className="p-5 space-y-4 text-center">
            <h2 className="text-xl font-semibold text-neutral-900">
              {cats.name}
            </h2>

            <div className="flex justify-center gap-2 flex-wrap">
              <p className="bg-blue-100 text-blue-600 text-sm px-3 py-1 rounded-full">
                {cats.origin}
              </p>
              <p className="bg-green-100 text-green-600 text-sm px-3 py-1 rounded-full">
                Energy Level: {cats.energy_level}
              </p>
              <p className="bg-red-100 text-red-600 text-sm px-3 py-1 rounded-full">
                Health Issues: {cats.health_issues}
              </p>
              <p className="bg-neutral-100 text-neutral-600 text-sm px-3 py-1 rounded-full">
                Grooming: {cats.grooming}
              </p>
              <p className="bg-orange-100 text-orange-600 text-sm px-3 py-1 rounded-full">
                Intelligence: {cats.intelligence}
              </p>
            </div>

            <p className="text-md text-neutral-800 leading-relaxed line-clamp-3">
              {cats.description}
            </p>

            <button
              onClick={changeData}
              className="mt-3 w-full bg-black text-white py-2 rounded-lg 
    font-medium hover:bg-neutral-900 active:scale-95 transition"
            >
              Get Another Cat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
