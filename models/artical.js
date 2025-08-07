// folddr [model] file [artical.js]
const mongoose = require("mongoose");

// We get Schema so we can make data shapes
const Schema = mongoose.Schema;

// Define the shape of an article

const articalSchema = new Schema({
  title: String,
  body: String,
  numberOfLike: Number,
});

// Make a model called "Artical" using the schema

const artical = mongoose.model("Artical", articalSchema);
module.exports = artical;
