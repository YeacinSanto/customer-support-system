import React from 'react';

const ClickCard = ({
  cart,
  setCart,
  inProgress,
  setInProgress,
  resolved,
  setResolved
}) => {

  const handleComplete = (id) => {

    const remainingIssues = cart.filter(issue => issue.id !== id);

    setCart(remainingIssues);
    setInProgress(inProgress - 1);
    setResolved(resolved + 1);
  };

  return (
    <div className="bg-gray-100 p-4 rounded-xl">

      <h2 className="text-xl font-bold mb-4">Selected Issues</h2>

      {cart.length === 0 ? (
        <p className="text-gray-400">No issues selected</p>
      ) : (
        cart.map(issue => (

          <div
            key={issue.id}
            className="bg-white p-3 mb-3 rounded shadow"
          >

            <h3 className="font-semibold text-lg">{issue.title}</h3>

            <button
              onClick={() => handleComplete(issue.id)}
              className="mt-2 btn btn-success text-white"
            >
              Complete
            </button>

          </div>

        ))
      )}

    </div>
  );
};

export default ClickCard;