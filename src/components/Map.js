import React, { useEffect, useRef } from "react";
import { Map as OlMap, View, Overlay } from "ol";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import { fromLonLat } from "ol/proj";
import { departamentos } from "../data/departamentos";

const Map = ({ center, onDepartmentClick }) => {
  const mapRef = useRef();
  const mapInstance = useRef(null);

  useEffect(() => {
    if (mapInstance.current) return; // Evita reinicializar el mapa

    mapInstance.current = new OlMap({
      target: mapRef.current,
      layers: [
        new TileLayer({
          source: new OSM(),
        }),
      ],
      view: new View({
        center: fromLonLat([-75.0152, -9.189967]), // Coordenadas de Perú
        zoom: 5.5,
      }),
    });

    departamentos.forEach((depto) => {
      const overlayDiv = document.createElement("div");
      overlayDiv.className = "department-overlay";
      overlayDiv.innerHTML = `<span>${depto.nombre}</span><br/><span>Pob: ${depto.poblacion.toLocaleString(
        "es-PE"
      )}</span>`;
      overlayDiv.addEventListener('click', () => onDepartmentClick(depto));
      
      const overlay = new Overlay({
        position: fromLonLat([depto.lon, depto.lat]),
        element: overlayDiv,
        positioning: "center-center",
        stopEvent: false,
      });
      mapInstance.current.addOverlay(overlay);
    });

    return () => {
      if (mapInstance.current) {
        mapInstance.current.setTarget(null);
        mapInstance.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (mapInstance.current && center) {
      mapInstance.current.getView().animate({
        center: center,
        zoom: 8, // Zoom in to the department
        duration: 1000 // Animation duration in ms
      });
    }
  }, [center]);

  return <div id="map" ref={mapRef} style={{ width: "100%", height: "100vh" }}></div>;
};

export default Map;
