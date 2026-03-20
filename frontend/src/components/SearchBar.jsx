export default function SearchBar({ setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search contests..."
      onChange={(e) => setSearch(e.target.value)}
      className="border p-2 w-full mb-4 rounded"
    />
  );
}