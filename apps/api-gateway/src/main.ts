// api Gateway service to route all the incoming request

import express from "express";
import cors from "cors";
import proxy from "express-http-proxy";
import morgan from "morgan";
import rateLimit, { ipKeyGenerator } from "express-rate-limit";
import { SwaggerUiOptions } from "swagger-ui-express";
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

app.use(morgan("dev")); // logs incoming requests

app.use(
  express.json({
    limit: "100mb", // handle large payloads (file uploads / AI data)
  }),
);

app.use(
  express.urlencoded({
    limit: "100mb",
    extended: true, // allows nested objects in form data
  }),
);

app.use(cookieParser()); // parse cookies from request

app.set("trust proxy", 1); // required when behind reverse proxy (for correct IP)

// apply rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min window
  max: (req: any) => (req.user ? 1000 : 100), // higher limit for authenticated users
  message: { error: "Too many requests, please try again later!" },
  standardHeaders: true, // return rate limit info in headers
  legacyHeaders: true,
  keyGenerator: (req) =>
    ipKeyGenerator(req.ip || req.socket.remoteAddress || ""), // identify client by IP
});

app.use(limiter); // apply globally

app.use("/", proxy("http://localhost:6001")); // forward all requests to auth-service

app.get("/gateway-healty", (req, res) => {
  res.send({ message: "Welcome to api-gateway!" });
});

const port = process.env.PORT || 8080;
const server = app.listen(port, () => {
  console.log(`Listening at http://localhost:${port}/api`);
});
server.on("error", console.error); // handle server errors
