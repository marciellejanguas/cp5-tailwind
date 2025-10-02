import { Menu } from "lucide-react";
import { useState } from "react";

export default function Header({ setPage }) {
  const [open, setOpen] = useState(false);

  function changeMenu() {
    setOpen(!open);
  }
  return (
    <header className="flex justify-between px-5 items-center bg-indigo-100 shadow-md ">
      <div className="flex md:hidden"></div>
      <div className="px-5 py-3 flex justify-between items-center md:w-full">
        
        <h1 className="text-2xl font-bold text-indigo-600">VIAJA COMIGO</h1>

        <nav className="hidden md:block space-x-6">
          <button
            onClick={() => setPage("home")}
            className="text-gray-700 hover:text-indigo-600"
          >
            Home
          </button>
          <button
            onClick={() => setPage("about")}
            className="text-gray-700 hover:text-indigo-600"
          >
            Sobre
          </button>
          <button
            onClick={() => setPage("contact")}
            className="text-gray-700 hover:text-indigo-600"
          >
            Contato
          </button>
        </nav>
      </div>
      <Menu onClick={() => changeMenu()} className="flex md:hidden " />
      <div
        className={`absolute bg-indigo-100 flex md:hidden flex-col py-5 w-full top-[56px] left-0 gap-4 shadow-md font-bold ${
          open ? "flex" : "hidden"
        }`}
      >
        <button
          onClick={() => setPage("home")}
          className="text-gray-700 hover:text-indigo-600"
        >
          Home
        </button>
        <button
          onClick={() => setPage("about")}
          className="text-gray-700 hover:text-indigo-600"
        >
          Sobre
        </button>
        <button
          onClick={() => setPage("contact")}
          className="text-gray-700 hover:text-indigo-600"
        >
          Contato
        </button>
      </div>
    </header>
  );
}
