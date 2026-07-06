import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

import "leaflet/dist/leaflet.css";

function Map({ lat, lng }) {
  const position = [lat, lng];

  return (
    <MapContainer
      center={position}
      zoomControl={false}
      zoom={15}
      scrollWheelZoom={false}
      style={{
        height: "300px",
        width: "100%",
        borderRadius: "12px",
      }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />

      <Marker position={position}>
        <Popup>Clinic Location</Popup>
      </Marker>
    </MapContainer>
  );
}

export default Map;
