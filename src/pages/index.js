import React, { useState } from "react";
import dynamic from "next/dynamic";
import "ol/ol.css";
import { fromLonLat } from "ol/proj";
import Menu from "../components/Menu";
import CustomModal from "../components/general/customModal";
import DepartmentInfo from "../components/DepartmentInfo";
import SearchComponent from "../components/SearchComponent";
import { departamentos } from "../data/departamentos";

const Map = dynamic(() => import("../components/Map"), { ssr: false });

const initialCenter = fromLonLat([-75.0152, -9.189967]);

export default function Home() {
  const [isModalOpen, setModalOpen] = useState(false);
  const [mapCenter, setMapCenter] = useState(initialCenter);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [isAboutModalOpen, setAboutModalOpen] = useState(false);

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedDepartment(null);
  };

  const handleDepartmentClick = (department) => {
    setSelectedDepartment(department);
    setModalOpen(true);
  };

  const handleOpenAboutModal = (e) => {
    e.preventDefault();
    setAboutModalOpen(true);
  };
  const handleCloseAboutModal = () => setAboutModalOpen(false);

  const handleSearch = (query) => {
    const department = departamentos.find(
      (depto) => depto.nombre.toLowerCase() === query.toLowerCase()
    );
    if (department) {
      setMapCenter(fromLonLat([department.lon, department.lat]));
    } else {
      alert("Departamento no encontrado");
    }
  };

  return (
    <>
      <div className="w-screen h-screen relative">
        <nav className="bg-blue-500 text-white p-4">
          <ul className="flex gap-4">
            <li className="hover:bg-blue-600 p-2 rounded">
              <a href="#">Inicio</a>
            </li>
            <li className="hover:bg-blue-600 p-2 rounded">
              <a href="#" onClick={handleOpenAboutModal}>Acerca de</a>
            </li>
            <li className="hover:bg-blue-600 p-2 rounded">
              <a href="#">Contacto</a>
            </li>
          </ul>
        </nav>
        <SearchComponent onSearch={handleSearch} />
        <div className="h-full">
          <Map center={mapCenter} onDepartmentClick={handleDepartmentClick} />
        </div>
        {selectedDepartment && (
          <CustomModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            title={selectedDepartment.nombre}
          >
            <DepartmentInfo department={selectedDepartment} />
          </CustomModal>
        )}
        <CustomModal
          isOpen={isAboutModalOpen}
          onClose={handleCloseAboutModal}
          title="Acerca de IdeasG"
        >
          <div className="p-4">
            <p>
              IdeasG es una empresa orientada a la Investigación y desarrollo
              aplicado en sistemas y Geomatica, que le puedes dar a cerrar para
              seguir revisando el mapa
            </p>
          </div>
        </CustomModal>
      </div>
    </>
  );
}
