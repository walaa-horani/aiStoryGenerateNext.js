// Example usage in a React component
import React, { useState } from "react";

function StorySuggestions() {
  const [storyType, setStoryType] = useState("");
  const [ageGroup, setAgeGroup] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSuggest = async () => {
    setLoading(true);
    setSuggestions([]);
    try {
      const res = await fetch("/api/suggest-stories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ storyType, ageGroup }),
      });
      const data = await res.json();
      setSuggestions(data.suggestions || []);
    } catch (err) {
      setSuggestions([]);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl mb-4 text-[#c9749d]">Get Story Suggestions</h2>
      <div className="flex gap-2 mb-4">
        <select
          value={storyType}
          onChange={e => setStoryType(e.target.value)}
          className="border rounded px-2 py-1"
        >
          <option value="">Select Type</option>
          <option value="Educational">Educational</option>
          <option value="Bed Story">Bed Story</option>
          <option value="Story Book">Story Book</option>
          <option value="History">History</option>
        </select>
        <select
          value={ageGroup}
          onChange={e => setAgeGroup(e.target.value)}
          className="border rounded px-2 py-1"
        >
          <option value="">Select Age Group</option>
          <option value="0-2 Years">0-2 Years</option>
          <option value="3-5 Years">3-5 Years</option>
          <option value="6-8 Years">6-8 Years</option>
        </select>
        <button
          onClick={handleSuggest}
          disabled={!storyType || !ageGroup || loading}
          className="bg-[#c9749d] text-white px-4 py-1 rounded"
        >
          {loading ? "Loading..." : "Suggest"}
        </button>
      </div>
      <ul className="space-y-4">
        {suggestions.map((s, idx) => (
          <li key={idx} className="border rounded p-3 bg-white shadow">
            <strong className="text-lg">{s.title}</strong>
            <p className="text-gray-700">{s.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StorySuggestions;