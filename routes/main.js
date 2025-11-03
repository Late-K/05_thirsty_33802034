// Create a new router
const express = require("express");
const router = express.Router();

// Define our data
var shopData = {
  shopName: "The Thirsty Student",
  productCategories: ["Beer", "Wine", "Soft Drinks", "Hot Drinks"],
  shopLocation: [
    {
      name: "Lewisham Branch",
      manager: "Cool Guy",
      address: "Lewisham Park Road",
    },
    {
      name: "Eltham Branch",
      manager: "Drink Master",
      address: "Eltham Willow Street",
    },
  ],
};

// Handle the main routes
router.get("/", function (req, res) {
  res.render("index.ejs", shopData);
});

router.get("/about", (req, res) => {
  res.render("about.ejs", shopData);
});

router.get("/search", (req, res) => {
  res.render("search.ejs", shopData);
});

router.get("/search_result", function (req, res) {
  // TODO: search in the database
  res.send(
    "You searched for " + req.query.search_text + " in " + req.query.category
  );
});

router.get("/register", (req, res) => {
  res.render("register.ejs", shopData);
});

router.post("/registered", (req, res) => {
  res.send(
    " Hello " +
      req.body.first +
      " " +
      req.body.last +
      " you are now registered! We will send you an email at " +
      req.body.email
  );
});

router.get("/survey", (req, res) => {
  res.render("survey.ejs", shopData);
});

router.post("/submit_survey", (req, res) => {
  res.send(
    " Thank you " +
      req.body.first +
      " " +
      req.body.last +
      " for filling out the survey!" +
      " survey responses recorded:" +
      " Age=" +
      req.body.age +
      " Drink=" +
      req.body.drink +
      " Student=" +
      req.body.student
  );
});

// Export the router object so index.js can access it
module.exports = router;
