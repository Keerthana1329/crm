const express = require ("express");
require("dotenv").config();
const dbConnection = require("./config/dbconnection.config");
const app = express();
const authroutes = require("./routes/auth.routes");
const customerRoutes = require("./routes/customer.routes");
const caseRoutes = require("./routes/case.routes");

app.use(express.json());
app.use("/auth",authroutes);
app.use("/customer",customerRoutes);
app.use("/case",caseRoutes);

dbConnection();
app.listen(process.env.port,() => {
    console.log(`Server is running on port ${process.env.port}`);
});