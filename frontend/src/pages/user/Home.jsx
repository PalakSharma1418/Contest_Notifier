import { useEffect, useState } from "react";
import { getContests, saveContest } from "../../services/api";
import ContestCard from "../../components/ContestCard";
import SearchBar from "../../components/SearchBar";

export default function Home() {
  const [contests, setContests] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getContests().then((res) => {
      setContests(res.data);
    });
  }, []);

  const handleSave = async (contest) => {
    await saveContest(contest);
    alert("Saved!");
  };

  const filtered = contests.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4">
      <SearchBar setSearch={setSearch} />

      {filtered.map((c) => (
        <ContestCard
          key={c.id}
          contest={c}
          onSave={handleSave}
        />
      ))}
    </div>
  );
}