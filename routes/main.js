// Create a new router
const express = require("express");
const router = express.Router();

// Define our data
var shopData = {
  shopName: "The Thirsty Student",
  productCategories: ["Beer", "Wine", "Soft Drinks", "Hot Drinks"],
  shopLocation: [
    {
      name: "Lewisham",
      manager: "Cool Guy",
      address: "Lewisham Park Road",
    },
    {
      name: "Eltham",
      manager: "Drink Master",
      address: "Eltham Willow Street",
    },
    {
      name: "Central",
      manager: "Sensei Beverage",
      address: "Main Road Alley",
    },
  ],
};

// Handle the main routes
router.get("/", function (req, res) {
  res.render("pages/index.ejs", shopData);
});

router.get("/about", (req, res) => {
  res.render("pages/about.ejs", shopData);
});

router.get("/search", (req, res) => {
  res.render("pages/search.ejs", shopData);
});

router.get("/search_result", function (req, res) {
  // TODO: search in the database
  res.send(
    "You searched for " + req.query.search_text + " in " + req.query.category
  );
});

router.get("/register", (req, res) => {
  res.render("pages/register.ejs", shopData);
});

//post route to handle registration submission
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
  res.render("pages/survey.ejs", shopData);
});

//post route to handle survey submission
router.post("/submit_survey", (req, res) => {
  res.render("pages/submit_survey.ejs", {
    ...shopData,
    first: req.body.first,
    last: req.body.last,
    age: req.body.age,
    drink: req.body.drink,
    student: req.body.student ? "Yes" : "No",
  });
});

// Export the router object so index.js can access it
module.exports = router;
