import express from "express";
import cors from "cors";

import { clerkMiddleware } from "@clerk/express";

import { ENV } from "./config/env";

const app = express();

app.use(clerkMiddleware());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: ENV.FRONEND_URL, credentials: true }));

app.get("/", (req, res) => {
  res.json({ message: "Hello sir how are you!" });
});

app.listen(ENV.PORT, () =>
  console.log(`Server is running on http://localhost:${ENV.PORT}`),
);
