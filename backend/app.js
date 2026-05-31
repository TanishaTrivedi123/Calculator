const express = require("express");
const cors = require("cors");
const app = express();
const dotenv = require("dotenv");
dotenv.config();
const connectDB = require("./db");
connectDB();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Jai shree krishn");
});

app.use(express.json());
app.use(cors());

const SignupRoute = require("./Routes/userRoute")
app.use("/api", SignupRoute)

app.listen(PORT, () => {
    console.log(`App is listening to port ${PORT}`);
});