const BikeSelector = ({
  options,
  selected,
  setSelected,
  custom,
  setCustom,
  budget,
  setBudget,
  onSubmit,
  loading,
  error,
}) => {
  return (
    <div className="min-h-screen bg-white-900 text-white flex flex-col items-center justify-center px-6">
      <h1 className="text-3xl font-bold mb-8">Find Your Bike 🏍️</h1>

      <div className="grid grid-cols-2 gap-4 mb-6 w-full max-w-md">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => setSelected(option)}
            className={`p-4 rounded-xl text-lg font-bold ${
              selected?.id === option.id ? "bg-purple-600" : "bg-gray-800"
            }`}
          >
            <div className="text-3xl">{option.emoji}</div>
            <div>{option.label}</div>
          </button>
        ))}
      </div>

      <div className="w-full max-w-md mb-6">
        <p className="mb-2 text-gray-300">Max Budget: Rs. {budget}</p>
        <input
          type="range"
          min={10000}
          max={500000}
          step={5000}
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          className="w-full accent-purple-600"
        />
        <div className="flex justify-between text-sm text-gray-500 mt-1">
          <span>Rs. 10,000</span>
          <span>Rs. 5,00,000</span>
        </div>
      </div>

      <form onSubmit={onSubmit} className="w-full max-w-md">
        <input
          type="text"
          placeholder="Any extra preferences? (optional)"
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
          className="w-full bg-gray-800 text-white p-3 rounded-lg mb-4"
        />
        <button
          type="submit"
          className="w-full bg-purple-600 text-white p-3 rounded-lg font-semibold"
        >
          {loading ? "Loading..." : "Get Bike Recommendations 🏍️"}
        </button>

        {error && (
          <p className="text-red-400 text-sm mt-4 text-center">{error}</p>
        )}
      </form>
    </div>
  );
};

export default BikeSelector;
