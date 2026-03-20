import { useEffect, useState } from "react";
import API from "../../services/api";
import Navbar from "../../components/Navbar";

export default function AllContests() {
  const [contests, setContests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContests = async () => {
      try {
        const res = await API.get("/contests");
        console.log("CONTEST RESPONSE:", res.data);
        setContests(res.data.contests);
      } catch (error) {
        console.error("Error fetching contests:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchContests();
  }, []);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 p-6">
        <h1 className="text-2xl font-bold mb-6">
          Upcoming Contests
        </h1>

        {loading && <p>Loading contests...</p>}

        {!loading && contests.length === 0 && (
          <p>No contests available</p>
        )}

        <div className="space-y-4">
          {contests.map((contest) => (
            <div
              key={contest._id}
              className="bg-white p-4 rounded shadow"
            >
              <h2 className="font-semibold text-lg">
                {contest.name}
              </h2>

              <p className="text-sm text-gray-600">
                Platform: {contest.platform}
              </p>

              <p className="text-sm text-gray-600">
                Start: {new Date(contest.startTime).toLocaleString()}
              </p>

              <a
                href={contest.url}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 text-sm"
              >
                View Contest
              </a>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
