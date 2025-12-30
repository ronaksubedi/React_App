import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import Sidebar from "./component/Sidebar";

export default function Header() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      <div className="relative bg-black text-white px-4 py-8 sm:px-8 sm:py-10">
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="absolute left-0 top-0 text-2xl sm:text-3xl cursor-pointer px-3 py-2  rounded"
          aria-label="Open menu"
        >
          <FontAwesomeIcon icon={faBars} />
        </button>

        <div className="mx-auto max-w-5xl flex flex-col items-center justify-center gap-3 text-center">
          <p className="text-lg sm:text-xl">Beautiful Responsive Web Sites</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Build with W3.CSS
          </h1>
          <button className="bg-gray-300 text-black font-bold px-6 py-3 text-lg sm:text-xl rounded hover:bg-gray-100 transition">
            Learn W3.CSS
          </button>
        </div>
      </div>

      {isSidebarOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsSidebarOpen(false)}
          />
          <Sidebar onClose={() => setIsSidebarOpen(false)} />
        </>
      )}
    </>
  );
}
