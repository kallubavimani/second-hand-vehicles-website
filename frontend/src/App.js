import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavigationBar from './NavigationBar';
import Listings from './Listings';
import VehicleDetails from './VehicleDetails';
import HomePage from './HomePage';
import CartPage from './CartPage';
import BookedPage from './BookedPage';
import About from './About';
import Learn from './Learn';
import Login from './Login';
import Register from './Register';
import Contact from './Contact';


import './App.css';
import './Form.css';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <NavigationBar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/booked" element={<BookedPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/listings" element={<Listings />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/vehicles/:id" element={<VehicleDetails />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
