import { useEffect, useState, useContext } from "react";
import API from "../../services/api";
import Navbar from "../../components/Navbar";
import { AuthContext } from "../../context/AuthContext";

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [contests, setContests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContests = async () => {
      try {
        const res = await API.get("/contests");
        setContests(res.data.contests);
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchContests();
  }, []);

  // 🔥 Next upcoming contest
  const nextContest = contests.length > 0 ? contests[0] : null;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 p-6">
        <h1 className="text-3xl font-bold mb-2">
          Welcome, {user?.name} 👋
        </h1>

        <p className="text-gray-600 mb-6">
          Stay updated with upcoming coding contests
        </p>

        {loading && <p>Loading contests...</p>}

        {!loading && (
          <>
            {/* Total Count Card */}
            <div className="bg-white p-5 rounded shadow mb-6">
              <h2 className="text-xl font-semibold">
                Total Upcoming Contests
              </h2>
              <p className="text-3xl font-bold text-blue-600 mt-2">
                {contests.length}
              </p>
            </div>

            {/* Next Contest Highlight */}
            {nextContest && (
              <div className="bg-white p-5 rounded shadow">
                <h2 className="text-xl font-semibold mb-3">
                  Next Upcoming Contest
                </h2>

                <h3 className="text-lg font-bold">
                  {nextContest.name}
                </h3>

                <p className="text-gray-600">
                  Platform: {nextContest.platform}
                </p>

                <p className="text-gray-600">
                  Start:{" "}
                  {new Date(
                    nextContest.startTime
                  ).toLocaleString()}
                </p>

                <a
                  href={nextContest.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 mt-2 inline-block"
                >
                  View Contest →
                </a>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
// import { useEffect, useState } from "react";
// import { getSavedContests } from "../../services/api";
// export default function Dashboard() {
//   const [contests, setContests] = useState([]);

//   useEffect(() => {
//     getSavedContests().then((res) => {
//       setContests(res.data);
//     });
//   }, []);

//   return (
//     <div className="p-4">
//       <h1 className="text-xl font-bold mb-4">
//         Saved Contests
//       </h1>

//       {contests.map((c) => (
//         <div key={c.id} className="bg-gray-100 p-3 mb-2 rounded">
//           {c.name}
//         </div>
//       ))}
//     </div>
//   );
// }