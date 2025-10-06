import React from "react";

const DepartmentInfo = ({ department }) => {
  if (!department) {
    return null;
  }

  return (
    <div className="p-4 rounded shadow-md">
      <h2 className="text-[#FF9E00] text-lg font-bold">{department.nombre}</h2>
      <p className="text-[#FF9E00] text-sm">
        Población: {department.poblacion.toLocaleString("es-PE")}
      </p>
      <div className="mt-4">
        <h3 className="text-md font-bold">Elecciones 2021</h3>
        <div>
          <span>{department.elecciones_2021.castillo.emoji} Pedro Castillo: </span>
          <span>{department.elecciones_2021.castillo.porcentaje}%</span>
        </div>
        <div>
          <span>{department.elecciones_2021.fujimori.emoji} Keiko Fujimori: </span>
          <span>{department.elecciones_2021.fujimori.porcentaje}%</span>
        </div>
      </div>
    </div>
  );
};

export default DepartmentInfo;
