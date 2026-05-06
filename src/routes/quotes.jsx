import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/quotes")({
  component: RouteComponent,
});

function RouteComponent() {
  const [quotes, setQuotes] = useState([]);
  const fetchData = async () => {
    const response = await fetch(
      "https://api.freeapi.app/api/v1/public/quotes",
    );
    const data = await response.json();
    setQuotes(data.data.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div
      className="bg-gray-400/10"
      style={{
        backgroundImage: `
      linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px)
    `,
        backgroundSize: "60px 60px",
      }}
    >p
      <div className="max-w-[800px] mx-auto">
        <h1 className="text-3xl md:text-4xl font-medium pt-14 
        text-neutral-900 tracking-tight relative  text-center">
          Great Words by Great Persons
          <span className="block w-24 h-[2px] bg-black/60 mx-auto mt-3"></span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 p-6 place-items-center">
          {quotes.map((quote, index) => (
            <div
              key={index}
              className={`relative w-[250px] group bg-slate-200/80 overflow-hidden p-1 pt-6 rounded-lg 
    shadow hover:shadow-xl transition-all duration-300 border border-slate-300
    backdrop-blur-md
    ${index % 2 === 0 ? "rotate-[-8deg]" : "rotate-[8deg] mt-10"}
    origin-[40%_50%] transition-transform duration-300 ease-in-out`}
            >
              <div className="absolute top-1 left-1/2 -translate-x-1/2 z-10">
                <div className="w-4 h-4 bg-blue-300 rounded-full shadow-md border-2 border-white"></div>
              </div>

              <span
                className="absolute top-0 left-0 w-0 h-1 bg-blue-500 
      transition-all duration-300 group-hover:w-full rounded-t-2xl"
              ></span>

              <p className="text-sm text-neutral-700 font-medium text-center">
                — {quote.author}
              </p>

              <div
                className="text-neutral-700 bg-white border border-slate-300 mt-4 rounded-md
      px-3 py-3 text-base leading-relaxed"
              >
                <p className="italic">“{quote.content}”</p>

                <p className="text-sm mt-3 text-gray-500">
                  {quote.tags.map((tag) => `#${tag}`).join(" ")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
