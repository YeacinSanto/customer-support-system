import React from 'react';

const Cart = ({ cart }) => {
  return (
    <div>
      <h3 className="text-xl font-bold mb-3">Cart</h3>

      {cart.length === 0 ? (
        <p className="text-gray-400">No tickets selected yet.</p>
      ) : (
        cart.map((issue) => (
          <div key={issue.id} className="border p-3 mb-2 rounded">
            <h2 className="font-semibold">{issue.title}</h2>
            <p className="text-sm">{issue.description}</p>
            <small>{issue.priority}</small>
          </div>
        ))
      )}
    </div>
  );
};

export default Cart;