// import { Link, useNavigate } from "react-router-dom";
// import { useContext } from "react";
// import { AuthContext } from "../context/AuthContext";

// export default function Navbar() {
//   const { logout } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/");
//   };

//   return (
//     <nav className="bg-gray-800 text-white px-6 py-3 flex justify-between">
//       <h1 className="font-bold text-lg">Contest Notifier</h1>

//       <div className="space-x-4">
//         <Link to="/dashboard" className="hover:underline">
//           Dashboard
//         </Link>
//         <Link to="/contests" className="hover:underline">
//           Contests
//         </Link>
//         <Link to="/preferences" className="hover:underline">
//           Preferences
//         </Link>
//         <Link to="/profile" className="hover:underline">
//           Profile
//         </Link>

//         <button
//           onClick={handleLogout}
//           className="bg-red-500 px-3 py-1 rounded"
//         >
//           Logout
//         </button>
//       </div>
//     </nav>
//   );
// }
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="bg-black text-white p-4 flex justify-between">
      <h1 className="font-bold text-lg">Contest Notifier</h1>
      <div className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
      </div>
    </div>
  );
}