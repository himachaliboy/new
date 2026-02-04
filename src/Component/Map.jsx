import { GoogleMap,LoadScript,Marker } from "@react-google-maps/api";

const containerStyle={
    width: "100%",
    height:"400",
};
const center = {
  lat: 28.6139, // replace with your lat
  lng: 77.2090, // replace with your lng
};

const MapComponent = () => {
  return (
    <div className="max-w-4xl mx-auto my-10">
      <h2 className="text-2xl font-bold mb-4 text-center">📍 Our Location</h2>
      <LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
        <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={12}>
          <Marker position={center} />
        </GoogleMap>
      </LoadScript>
    </div>
  );
};

export default MapComponent;