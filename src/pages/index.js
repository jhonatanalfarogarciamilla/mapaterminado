import React, { useState } from "react";
import dynamic from "next/dynamic";
import "ol/ol.css";
import Menu from "../components/Menu";
import CustomModal from "../components/general/customModal";
import ExampleComponent from "../components/ExampleComponent";

const Map = dynamic(() => import("../components/Map"), { ssr: false });

export default function Home() {
  const [isModalOpen, setModalOpen] = useState(false);

  const handleOpenModal = () => setModalOpen(true);
  const handleCloseModal = () => setModalOpen(false);

  return (
    <>
      <div className="w-screen h-screen relative">
        <nav className="bg-blue-500 text-white p-4">
          <ul className="flex gap-4">
            <li className="hover:bg-blue-600 p-2 rounded">
              <a href="#">Inicio</a>
            </li>
            <li className="hover:bg-blue-600 p-2 rounded">
              <a href="#">Acerca de</a>
            </li>
            <li className="hover:bg-blue-600 p-2 rounded">
              <a href="#">Contacto</a>
            </li>
          </ul>
        </nav>
        <div className="h-full">
          <Map />
        </div>
        <button
          className="fixed top-20 right-4 bg-[#FF9E00] text-white p-4 rounded-full shadow-lg hover:bg-[#c4e2b4] hover:text-[#FF9E00]"
          onClick={handleOpenModal}
        >
          Abrir Modal
        </button>
        <CustomModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title="Ejemplo de Modal"
        >
          <ExampleComponent />
        </CustomModal>
      </div>
    </>
  );
}
