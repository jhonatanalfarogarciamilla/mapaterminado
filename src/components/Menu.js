import React from "react";
import {
  PlusIcon,
  MinusIcon,
  HomeIcon, // reemplazo de ArrowsExpandIcon
} from "@heroicons/react/24/outline";
const Menu = () => {
  return (
    <nav className="bg-[#FFFFFF] text-black p-4 w-full fixed z-50">
      <ul className="flex flex-row gap-8 justify-star items-center">
        <li className="flex flex-col items-center">
          <HomeIcon className="h-6 w-6 text-[#c4e2b4]" />
          <span className="text-[#c4e2b4] text-sm">Inicio</span>
        </li>
        <li className="flex flex-col items-center">
          <PlusIcon className="h-6 w-6 text-[#c4e2b4]" />
          <span className="text-[#c4e2b4] text-sm">Zoom</span>
        </li>
        <li className="flex flex-col items-center">
          <MinusIcon className="h-6 w-6 text-[#c4e2b4]" />
          <span className="text-[#c4e2b4] text-sm">Reducir</span>
        </li>
      </ul>
    </nav>
  );
};

export default Menu;
