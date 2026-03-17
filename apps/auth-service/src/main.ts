import express from "express";
import cors from "cors";
import { errorMiddleware } from "@repo/error-handler";

import cookieParser from "cookie-parser";

const app = express();

// cors setup to pass specific endpoints only
app.use(
  cors({
    origin: ["http://localhost:3000"], // allow  request from this url only
    allowedHeaders: ["Authorization", "Content-Type"], // restrict headers
    credentials: true, // allow cookies / auth headers
  }),
);

app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send({ message: "Hello from auth service" });
});

app.use(errorMiddleware);

const port = process.env.PORT || 6001;
const server = app.listen(port, () => {
  console.log(`Auth service is running at http://localhost:${port}/api`);
});

//global error middleware
server.on("error", (err) => {
  console.log(`server error : ${err}`);
});
