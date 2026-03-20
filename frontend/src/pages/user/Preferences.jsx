import { useState } from "react";

export default function Preferences() {
  const [prefs, setPrefs] = useState({
    codeforces: false,
    leetcode: false,
    codechef: false,
  });

  const handleChange = (e) => {
    setPrefs({ ...prefs, [e.target.name]: e.target.checked });
  };

  const handleSave = () => {
    alert("Preferences saved (backend later)");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6">
        Preferences
      </h1>

      <div className="bg-white p-5 rounded shadow w-80">
        <label className="block mb-3">
          <input
            type="checkbox"
            name="codeforces"
            onChange={handleChange}
          />{" "}
          Codeforces
        </label>

        <label className="block mb-3">
          <input
            type="checkbox"
            name="leetcode"
            onChange={handleChange}
          />{" "}
          LeetCode
        </label>

        <label className="block mb-4">
          <input
            type="checkbox"
            name="codechef"
            onChange={handleChange}
          />{" "}
          CodeChef
        </label>

        <button
          onClick={handleSave}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save Preferences
        </button>
      </div>
    </div>
  );
}
