import React, { useContext } from 'react';
import { CartContext } from './context/CartContext';

function CartPage() {
  const { cartItems } = useContext(CartContext);

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Your Cart</h2>
      {cartItems.length === 0 ? (
        <p className="text-center">No items in the cart.</p>
      ) : (
        <div className="row">
          {cartItems.map(vehicle => (
            <div className="col-md-3 mb-4" key={vehicle.id}>
              <div className="card shadow-sm">
                <img src={vehicle.image} className="card-img-top" alt={vehicle.brand} />
                <div className="card-body text-center">
                  <h5 className="card-title">{vehicle.brand}</h5>
                  <p className="card-text">Price: {vehicle.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CartPage;
