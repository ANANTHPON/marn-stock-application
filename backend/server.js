const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const app = express();
var corsOptions = {
  origin: "http://localhost:4200",
};
app.use(cors(corsOptions));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const db = require("../backend/models");

// Check connection
db.sequelize
  .authenticate()
  .then(() => {
    console.log("Connection has been established successfully.");
  })
  .catch((err) => {
    console.error("Unable to connect to the database:", err);
  });
  
if (db.roleExits(1)) {
  //Don't drop database
  db.sequelize.sync();
} else {
  //Drop and re-sync db.
  db.sequelize.sync({ force: true }).then(() => {
    db.seedRoles();
  });
}
require("../backend/routes/auth.routes")(app);
require("../backend/routes/user.routes")(app);
require("../backend/routes/item.routes")(app);

const PORT = process.env.PORT || 7001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use.`);
  } else {
    console.error(`Server error:`, err);
  }
});

