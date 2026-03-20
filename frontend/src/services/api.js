import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// har request ke saath token attach hoga
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:5000/api",
// });

// export const getContests = () => API.get("/contests");

// export const saveContest = (contest) =>
//   API.post("/contests/save", contest);

// export const getSavedContests = () =>
//   API.get("/contests/saved");