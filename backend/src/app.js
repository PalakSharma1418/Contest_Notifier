import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import userRoute from "./routes/userRoutes.js";
import contestRoutes from "./routes/contestRoutes.js";
import externalContestRoutes from "./routes/externalContestRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Contest Notifier API is running");
});

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoute);
app.use("/api/admin", adminRoutes);
app.use("/api/contests", contestRoutes);

app.use("/api/external-contests", externalContestRoutes);
export default app;
