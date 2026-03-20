export default function ContestCard({ contest, onSave }) {
  const startTime = new Date(contest.startTime);

  return (
    <div className="bg-white shadow-lg p-4 rounded-xl mb-4">
      <h2 className="text-lg font-bold">{contest.name}</h2>

      <p className="text-gray-500">{contest.platform}</p>

      <p className="text-sm">
        {startTime.toLocaleString()}
      </p>

      <button
        onClick={() => onSave(contest)}
        className="mt-2 bg-blue-500 text-white px-3 py-1 rounded"
      >
        Save
      </button>
    </div>
  );
}