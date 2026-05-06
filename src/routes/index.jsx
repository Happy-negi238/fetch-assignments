import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [state, setState] = useState([]);
  const fetchData = async () => {
    const response = await fetch(
      "https://api.freeapi.app/api/v1/public/youtube/videos",
    );
    const data = await response.json();
    setState(data.data.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <div className="bg-neutral-950 text-[#efefef]">
        <div className="container mx-auto px-4 py-8 space-y-4">
          <div className="flex justify-center">
            <div className=""></div>
            <div
              className="text-center w-[35%] py-1 px-4
            rounded-2xl border border-neutral-500 bg-transparent flex gap-2 items-center
            shadow-inner shadow-white/10 p-1 placeholder:text-white"
            >
              <input
                type="text"
                name="text"
                id=""
                placeholder="search.."
                className="w-full bg-transparent focus:outline-none text-sm"
              />
              <i class="ri-search-line"></i>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {/* Add inset shadow white color */}
            {state.map((item, index) => (
              <div
                key={index}
                className=" rounded-lg overflow-hidden bg-neutral-900 cursor-pointer
                 border border-neutral-800/70 shadow-inner shadow-white/10 p-1"
              >
                <img
                  src={item.items.snippet.thumbnails.high.url}
                  alt="Thumbnail"
                  className="w-full h-48 object-cover rounded-lg"
                />

                <div className="px-4 py-3">
                  <h3 className="text-lg font-semibold mb-2">
                    {item.items.snippet.title}
                  </h3>
                  <p className="text-sm text-gray-400 mb-1 flex items-center gap-1">
                    {item.items.snippet.channelTitle}
                  </p>
                  {/* <p className="text-sm text-gray-400 mb-1 flex items-center gap-1">
                    {item.items.snippet.description}
                  </p> */}
                  <div className="h-[1px] bg-neutral-800 my-2"></div>
                  <div className="flex gap-4 justify-between items-center my-1">
                    <p className="text-sm text-gray-400 mb-1 flex items-center gap-1">
                      <i className="ri-heart-fill text-rose-500"></i>
                      {item.items.statistics.likeCount} likes
                    </p>
                    <p className="text-sm text-gray-400 mb-1 flex items-center gap-1">
                      <i className="ri-eye-fill"></i>
                      {item.items.statistics.viewCount} views
                    </p>
                  </div>
                  <p className="text-sm text-gray-400 flex items-center gap-1">
                    <i className="ri-chat-3-line"></i>
                    {item.items.statistics.commentCount} comments
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
