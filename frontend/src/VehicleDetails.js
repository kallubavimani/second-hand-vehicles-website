import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function VehicleDetail() {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/vehicles/${id}/`)
      .then(response => response.json())
      .then(data => setVehicle(data))
      .catch(err => console.log(err));
  }, [id]);

  if (!vehicle) {
    return <p className="text-center mt-5">Loading...</p>;
  }

  return (
    <div className="container mt-5">
      <button className="btn btn-secondary mb-3" onClick={() => navigate(-1)}>⬅ Back</button>
      <div className="card mx-auto shadow" style={{ maxWidth: '600px' }}>
        <img src={vehicle.image} className="card-img-top" alt="Vehicle" />
        <div className="card-body">
          <h3 className="card-title">{vehicle.vehicle_type} - {vehicle.make} {vehicle.model}</h3>
          <p className="card-text">Year: {vehicle.year}</p>
          <p className="card-text">Price: ₹{vehicle.price}</p>
          <p className="card-text">Condition: {vehicle.condition}</p>
        </div>
      </div>
    </div>
  );
}

export default VehicleDetail;
