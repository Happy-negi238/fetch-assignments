import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/jokes")({
  component: RouteComponent,
});

function RouteComponent() {
  const [jokes, setJokes] = useState([]);
  function MyJokes() {
    useEffect(() => {
      const fetchData = async () => {
        const response = await fetch(
          "https://api.freeapi.app/api/v1/public/randomjokes",
        );
        const data = await response.json();
        setJokes(data.data.data);
      };

      fetchData();
    }, []);
  }
  {
    MyJokes();
  }
  return (
    <div>
      <div className="max-w-[1000px] mx-auto">
        <h1 className="text-3xl font-semibold tracking-tight text-center pt-12 text-gray-900">
          Random jokes 😂
        </h1> 
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
          {jokes.map((joke, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-lg 
    shadow hover:shadow-xl transition-all duration-300 border border-neutral-300"
            >
              <div className="p-4 text-neutral-800 ">{joke.content}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
