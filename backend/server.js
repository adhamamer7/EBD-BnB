import express from "express";
import { connectDB } from "./db.js";
import listingRoutes from "./routers/ListingRouters.js";

const app = express();

app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to ebd bnb");
});

app.use("/api/listings", listingRoutes);

await connectDB();

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
