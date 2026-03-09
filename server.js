const express = require("express");
const app = express();
const authRoutes = require("./routes/authRoutes.js");
const adminRoutes = require("./routes/adminRoutes.js");
const superAdminRoutes = require("./routes/superAdminRoutes.js");

app.use(express.json());


app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/superadmin", superAdminRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "School Management API Running"
  });
});

const PORT = 4000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});