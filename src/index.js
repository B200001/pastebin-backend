import express from "express";
import ServerlessHttp from "serverless-http";
import dotenv from "dotenv";
import cors from 'cors';
import healthRouter from "./routes/health.js";
import pastesRouter from "./routes/pastes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(
    cors({
        origin: "*"
    })
)

app.use(express.json());

app.use("/api/healthz", healthRouter);
app.use("/api/pastes", pastesRouter);

// HTML paste view
app.get("/p/:id", async (req, res) => {
  const { id } = req.params;
  const fetch = await import("./routes/pastes.js");
  return fetch.renderPasteHTML(req, res, id);
});

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });
export default ServerlessHttp(app);