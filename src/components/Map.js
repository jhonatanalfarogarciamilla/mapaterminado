import React, { useEffect } from "react";
import { Map as OlMap, View } from "ol";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import { fromLonLat } from "ol/proj";

const Map = () => {
  useEffect(() => {
    const map = new OlMap({
      target: "map",
      layers: [
        new TileLayer({
          source: new OSM(),
        }),
      ],
      view: new View({
        center: fromLonLat([-75.0152, -9.189967]), // Coordenadas aproximadas de Perú
        zoom: 6, // Zoom para enfocar en Perú
      }),
    });

    return () => map.setTarget(null);
  }, []);

  return <div id="map" style={{ width: "100%", height: "100vh" }}></div>; // Altura ajustada a la mitad de la pantalla
};

export default Map;
