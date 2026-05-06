import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";


export const Route = createFileRoute("/randomUsers")({
  component: RouteComponent,
});

function RouteComponent() {
  const [state, setState] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const fetchData = async () => {
    const response = await fetch(
      `https://api.freeapi.app/api/v1/public/randomusers?page=${currentPage}&limit=${itemsPerPage}`,
    );
    const data = await response.json();
    console.log(data.data);
    setState(data.data);
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, itemsPerPage]);

  function goToNextPage() {
    setCurrentPage((prev) => prev + 1);
  }

  function goToPrevPage() {
    setCurrentPage((prev) => prev - 1);
  }

  function goToSpecificPage(pageNumber) {
    setCurrentPage(pageNumber);
  }

  function renderPagination() {
    const totalPages = state.totalPages;
    const visiblePages = 10;

    const getPages = () => {
      let pages = [];

      let start = Math.max(1, currentPage - Math.floor(visiblePages / 2));
      let end = Math.min(totalPages, start + visiblePages - 1);

      // adjust start if we are near the end
      if (end - start + 1 < visiblePages) {
        start = Math.max(1, end - visiblePages + 1);
      }

      // always show first page
      if (start > 1) {
        pages.push(1);
        if (start > 2) pages.push("...");
      }

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      // always show last page
      if (end < totalPages) {
        if (end < totalPages - 1) pages.push("...");
        pages.push(totalPages);
      }

      return pages;
    };

    return (
      <div className="flex justify-center mt-6">
        <div className="flex items-center gap-2 bg-violet-700 px-4 py-2 rounded-lg">

          <button
            onClick={goToPrevPage}
            disabled={currentPage === 1}
            className="text-white disabled:opacity-30"
          >
            
            <i className="ri-arrow-left-s-line"></i>

          </button>

          {getPages().map((page, index) =>
            page === "..." ? (
              <span key={index} className="text-gray-400 px-2">
                ...
              </span>
            ) : (
              <button
                key={index}
                onClick={() => goToSpecificPage(page)}
                className={`px-3 py-1 rounded-md text-sm ${
                  currentPage === page
                    ? "bg-white/90 text-black"
                    : "text-white hover:bg-violet-600"
                }`}
              >
                {page}
              </button>
            ),
          )}

          {/* Next */}
          <button
            onClick={goToNextPage}
            disabled={currentPage === totalPages}
            className="text-white disabled:opacity-30"
          >
            <i className="ri-arrow-right-s-line"></i>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-neutral-100 min-h-screen py-10">
      <div className="max-w-[1200px] mx-auto px-4">
        <h1 className="text-3xl font-bold py-10 text-center">User Cards</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {state.data &&
            state.data.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl overflow-hidden shadow-xl bg-white"
              >
                <div className="bg-violet-600 h-28 relative flex justify-center">
                  <img
                    src={item.picture.large}
                    alt=""
                    className="h-24 w-24 rounded-full object-cover border-4 border-white absolute top-14 shadow-md"
                  />
                </div>

                <div className="pt-16 pb-6 px-5 text-left ">
                  <div className="flex justify-between">
                    <h2 className="font-semibold text-lg text-gray-800">
                      {item.name.title}. {item.name.first} {item.name.last}
                    </h2>

                    <p className="text-md text-gray-500 mt-1">
                      🌍 {item.location.country}
                    </p>
                  </div>
                  <p className="text-md text-gray-500">
                    <i className="ri-map-pin-user-fill text-violet-600 text-lg"></i>{" "}
                    {item.location.city}, {item.location.state}
                  </p>

                  <p className="text-md text-gray-600 mt-2">
                    <i className="ri-mail-unread-fill text-lg"></i> {item.email}
                  </p>

                  <p className="text-sm text-gray-700 mt-2">
                    <i className="ri-time-zone-fill"></i>{" "}
                    {item.location.timezone?.description}
                  </p>

                  <button className="mt-4 w-full bg-violet-600 text-white py-2 rounded-lg hover:bg-violet-700 transition">
                    Show Details →
                  </button>
                </div>
              </div>
            ))}
        </div>
        {renderPagination()}
      </div>
    </div>
  );
}
