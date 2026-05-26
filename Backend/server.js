const app = require("./src/app");
const connectDB = require("./src/config/db");

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Backend API: http://localhost:${PORT}`);
    console.log(`Teachers API: http://localhost:${PORT}/teachers?page=1&limit=5`);
    console.log(`Teacher positions API: http://localhost:${PORT}/teacher-positions`);
  });
});
