import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for missing marker icons
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const BongabongCoords = [12.7504, 121.4770];

export default function MapComponent({ centers, userLocation }) {
  return (
    <MapContainer center={BongabongCoords} zoom={13} style={{ height: '400px', width: '100%', borderRadius: '8px' }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      
      {centers.map(center => (
        <Marker key={center.id} position={[center.latitude, center.longitude]}>
          <Popup>
            <div className="font-bold">{center.name}</div>
            <div>Brgy: {center.barangay}</div>
            <div>Cap: {center.capacity} pax</div>
          </Popup>
        </Marker>
      ))}

      {userLocation && (
        <Marker position={userLocation}>
          <Popup>You are Here</Popup>
        </Marker>
      )}
    </MapContainer>
  );
}