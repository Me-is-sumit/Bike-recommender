const BikeResults = ({ bikes, onReset }) => {
  return (
    <div className="min-h-screen bg-white-900 text-white px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">Recommendations 🏍️</h1>

      <div className="space-y-4">
        {bikes.map((b, i) => (
          <div key={i} className="bg-gray-800 rounded-xl p-5">
            <h2 className="text-xl font-bold">{b.name}</h2>
            <p className="text-purple-400 font-semibold mt-1">{b.price}</p>
            <p className="text-sm text-gray-400 mt-1">
              Frame: {b.frame_material}
            </p>
            <p className="text-sm text-gray-400 mt-1">{b.specs}</p>
            <p className="text-xs text-gray-500 mt-3 italic">"{b.review}"</p>
          </div>
        ))}
      </div>

      <button
        onClick={onReset}
        className="mt-8 bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold"
      >
        Search Again
      </button>
    </div>
  );
};

export default BikeResults;
