import { Link, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from './context/CartContext';

function NavigationBar() {
  const location = useLocation();
  const { cartItems, bookedItems } = useContext(CartContext);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link to="/" className="navbar-brand">VehicleShop</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link to="/" className={`nav-link ${location.pathname === "/" ? "active" : ""}`}>Home</Link>
            
            </li>
            <li className="nav-item">
              <Link to="/contact" className={`nav-link ${location.pathname === "/contact" ? "active" : ""}`}>Contact</Link>
            </li>
            <li className="nav-item">
              <Link to="/login" className={`nav-link ${location.pathname === "/login" ? "active" : ""}`}>Login</Link>
            </li>
            <li className="nav-item">
              <Link to="/register" className={`nav-link ${location.pathname === "/register" ? "active" : ""}`}>Register</Link>
            </li>
            <li className="nav-item">
              <Link to="/cart" className={`nav-link ${location.pathname === "/cart" ? "active" : ""}`}>
                Cart <span className="badge bg-primary">{cartItems.length}</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/booked" className={`nav-link ${location.pathname === "/booked" ? "active" : ""}`}>
                Booked <span className="badge bg-success">{bookedItems.length}</span>
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default NavigationBar;
