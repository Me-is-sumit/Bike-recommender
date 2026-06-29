const Bike = ({ apiKey, setApiKey, onSubmit }) => {
  return (
    <div className="min-h-screen bg-white-900 text-white flex items-center justify-center">
      <div className="max-w-md w-full px-6">
        <h1 className="text-3xl font-bold text-center mb-2">
          🏍️ Bike Recommender
        </h1>
        <p className="text-center text-gray-400 mb-6">
          Enter your Gemini API key to get started
        </p>

        <form onSubmit={onSubmit}>
          <input
            type="text"
            placeholder="Enter your API key"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="w-full bg-white-800 text-white p-3 rounded-lg mb-3"
          />
          <button
            type="submit"
            className="w-full bg-purple-600 text-white p-3 rounded-lg font-semibold"
          >
            Get Started
          </button>
        </form>
      </div>
    </div>
  );
};

export default Bike;
