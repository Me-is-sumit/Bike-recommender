import { useState } from "react";
import Bike from "./components/Bike";
import BikeSelector from "./components/BikeSelector";
import BikeResults from "./components/BikeResults";

function App() {
  const [apiKey, setApiKey] = useState("");
  const [showApi, setShowApi] = useState(true);
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [custom, setCustom] = useState("");
  const [budget, setBudget] = useState(50000);
  const [error, setError] = useState("");

  const options = [
    { id: "city", emoji: "🏙️", label: "City" },
    { id: "mountain", emoji: "⛰️", label: "Mountain" },
    { id: "road", emoji: "⚡", label: "Road" },
    { id: "hybrid", emoji: "🏔️", label: "Hybrid" },
    { id: "electric", emoji: "🛵", label: "Electric" },
    { id: "racing", emoji: "🏁", label: "Racing" },
  ];

  const handleApiSubmit = (e) => {
    e.preventDefault();
    if (!apiKey.trim()) return;
    setShowApi(false);
  };

  const fetchBikes = async () => {
    setLoading(true);
    setError("");

    const prompt = `
Suggest 5 motorcycles (not bicycles) available in Nepal for:
- type: ${selected?.label || "any"}
- max budget: Rs. ${budget} (Nepali Rupees)
- user notes: ${custom || "none"}

Only suggest real motorbikes available in Nepal, not bicycles.

Return JSON only, no markdown, no extra text:
[
  {
    "name": "",
    "price": "",
    "frame_material": "",
    "specs": "",
    "review": ""
  }
]
`;

    try {
      const res = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        },
      );

      const data = await res.json();

      if (data.error) {
        setError("API error: " + data.error.message);
        setLoading(false);
        return;
      }

      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setBikes(parsed);
    } catch (err) {
      setError("Something went wrong: " + err.message);
    }

    setLoading(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchBikes();
  };

  if (showApi) {
    return (
      <Bike apiKey={apiKey} setApiKey={setApiKey} onSubmit={handleApiSubmit} />
    );
  }

  if (!bikes.length) {
    return (
      <BikeSelector
        options={options}
        selected={selected}
        setSelected={setSelected}
        custom={custom}
        setCustom={setCustom}
        budget={budget}
        setBudget={setBudget}
        onSubmit={handleSubmit}
        loading={loading}
        error={error}
      />
    );
  }

  return <BikeResults bikes={bikes} onReset={() => setBikes([])} />;
}

export default App;
