import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/meals")({
  component: RouteComponent,
});

function RouteComponent() {
  const [state, setState] = useState({});
  const [selected, setSelected] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const fetchData = async () => {
    const response = await fetch(
      `https://api.freeapi.app/api/v1/public/meals?page=${currentPage}&limit=${itemsPerPage}`,
    );
    const data = await response.json();
    setState(data.data);
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, itemsPerPage]);

  function goToNextPage() {
    setCurrentPage((prev) => prev + 1);
    console.log("Next page: ", currentPage);
  }

  function goToPrevPage() {
    setCurrentPage((prev) => prev - 1);
    console.log("Prev page: ", currentPage);
  }

  function goToSpecificPage(pageNumber) {
    setCurrentPage(pageNumber);
  }

  function renderPagination() {
    const totalPages = state.totalPages;
    return (
      <div className="">
        <div className="flex gap-1 justify-center">
          <button
            onClick={goToPrevPage}
            disabled={currentPage === 1}
            className={`${currentPage === 1 ? "text-neutral-900 cursor-not-allowed" : "text-neutral-200"}`}
          >
            <i class="ri-arrow-left-s-line"></i>
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => goToSpecificPage(i + 1)}
              className={`px-[10px] py-1 rounded text-md ${
                currentPage === i + 1
                  ? `bg-gray-100 hover:bg-gray-200
                  shadow-[inset_0_1px_10px_0_rgba(0,0,0,0.2)]`
                  : `bg-neutral-900 border border-neutral-700/10 text-white 
                  shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.2)]`
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={goToNextPage}
            disabled={currentPage >= totalPages}
            className={`${currentPage >= totalPages ? "text-neutral-900 cursor-not-allowed" : "text-neutral-200"}`}
          >
            <i class="ri-arrow-right-s-line"></i>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen py-10">
      <div className="max-w-[1300px] mx-auto px-4">
        <h1 className="text-5xl py-7 font-medium tracking-tight leading-tight bg-gradient-to-r from-neutral-200/90 to-white/90 bg-clip-text text-transparent">
          Food <span>bucket</span>, Create your own
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 ">
          {state.data &&
            state.data.map((item, index) => (
              <div key={index} onClick={() => setSelected(item)} className="">
                <div
                  className="max-w-2xl mx-auto bg-neutral-950/80 rounded-2xl p-2
shadow-lg border border-neutral-500/30 flex gap-4 items-center"
                >
                  <div className="w-40 h-32 flex-shrink-0 overflow-hidden rounded-xl">
                    <img
                      src={item.strMealThumb}
                      alt={item.strMeal}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 text-white space-y-2">
                    <span className="inline-block border border-neutral-600 text-xs px-3 py-1 rounded-full text-neutral-300">
                      {item.strCategory || "Low Calorie"}
                    </span>

                    <h2 className="text-lg font-semibold ">{item.strMeal}</h2>

                    <ul>
                      <li className="text-sm ">
                        {item.strTags && item.strTags.split(",").join(", ")}
                      </li>
                    </ul>

                    <div className="flex gap-6 text-sm text-neutral-300 mt-2">
                      <div className="flex items-center gap-1 text-neutral-400 hover:text-neutral-200 cursor-pointer">
                        <a
                          href={item.strSource}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="ri-instagram-line"></i>{" "}
                          <span>Instagram</span>
                        </a>
                      </div>

                      <div className="flex items-center gap-1 text-neutral-400 hover:text-neutral-200">
                        <a
                          href={item.strYoutube}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="ri-youtube-line"></i>{" "}
                          <span>YouTube</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
        <div className="text-center mt-6">{renderPagination()}</div>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-950 rounded-2xl max-w-6xl w-full shadow-2xl relative overflow-hidden">
            <button
              onClick={() => setSelected(null)}
              className="absolute top-2 right-7 text-white font-medium hover:text-gray-500 text-xl"
            >
              ✕
            </button>

            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2 w-full h-72 md:h-auto">
                <img
                  src={selected.strMealThumb}
                  alt={selected.strMeal}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="md:w-1/2 w-full p-6 overflow-y-auto max-h-[80vh] space-y-4">
                <h2 className="text-2xl font-semibold text-white/80">
                  {selected.strMeal}
                </h2>

                <p className="text-sm text-gray-400">
                  {selected.strCategory} • {selected.strArea}
                </p>

                <div>
                  <h3 className="font-semibold text-lg mb-2 text-white/80">
                    Instructions
                  </h3>
                  <p className="text-neutral-300 text-md leading-relaxed whitespace-pre-line">
                    {selected.strInstructions}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-2 text-white/80">
                    Ingredients
                  </h3>

                  <ul className="grid grid-cols-2 gap-2 text-sm text-gray-700">
                    {Array.from({ length: 20 }, (_, i) => {
                      const ingredient = selected[`strIngredient${i + 1}`];
                      const measure = selected[`strMeasure${i + 1}`];

                      if (!ingredient || ingredient.trim() === "") return null;

                      return (
                        <li
                          key={i}
                          className="px-3 py-1 rounded-full bg-neutral-900 text-neutral-300 w-fit
                          shadow-sm border border-neutral-300/10 shadow-[inset_0px_-1px_0px_0_rgba(255,255,255,0.2)]
                          flex justify-center items-center gap-2"
                        >
                          <i
                            class="ri-circle-fill text-[5px]
                            text-orange-500
                          "
                          ></i>{" "}
                          {measure} - {ingredient}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
