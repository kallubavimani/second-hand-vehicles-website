import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function Listings() {
  const [vehicles, setVehicles] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get('category');

    if (category) {
      filterVehicles(category);
    } else {
      fetchAllVehicles();
    }
  }, [location.search]);

  // Fetch all vehicles
  function fetchAllVehicles() {
    fetch('http://192.168.1.65:8000/api/vehicles/')
      .then(res => res.json())
      .then(data => setVehicles(data))
      .catch(err => console.log(err));
  }

  // Filter by vehicle type
  function filterVehicles(type) {
    fetch(`http://192.168.1.65:8000/api/vehicles/?search=${type}`)
      .then(res => res.json())
      .then(data => setVehicles(data))
      .catch(err => console.log(err));
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Available Vehicles</h2>

      {/* Filter Buttons */}
      <div className="mb-4 text-center">
        <button className="btn btn-primary me-2" onClick={() => filterVehicles('Car')}>Cars</button>
        <button className="btn btn-primary me-2" onClick={() => filterVehicles('Bike')}>Bikes</button>
        <button className="btn btn-primary me-2" onClick={() => filterVehicles('Lorry')}>Lorries</button>
        <button className="btn btn-secondary" onClick={fetchAllVehicles}>Show All</button>
      </div>

      {/* Vehicle Cards */}
      <div className="row">
        {vehicles.map(vehicle => (
          <div key={vehicle.id} className="col-md-4 mb-4">
            <div
              className="card h-100 shadow-sm vehicle-card"
              onClick={() => navigate(`/vehicles/${vehicle.id}`)}
              style={{ cursor: 'pointer' }}
            >
              <img
                src={vehicle.image || 'https://via.placeholder.com/300x200?text=No+Image'}
                className="card-img-top"
                alt="Vehicle"
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-body">
                <h5 className="card-title">{vehicle.vehicle_type} - {vehicle.make} {vehicle.model}</h5>
                <p className="card-text">Year: {vehicle.year}</p>
                <p className="card-text">Price: ₹{vehicle.price}</p>
                <p className="card-text">Condition: {vehicle.condition}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Listings;
