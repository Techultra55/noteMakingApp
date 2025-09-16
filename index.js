
import express from 'express';
import bodyParser from 'body-parser';
import ejs from 'ejs';
import methodOverride from 'method-override';   

const app = express();
const port = 5000;

// Set up EJS as the templating engine
app.set("view engine", "ejs");

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(methodOverride("_method")); // For PUT and DELETE methods in forms

// In-memory array to store blog posts
let posts = [];

// Home route - displays all posts
app.get("/", (req, res) => {
  res.render("home", { posts: posts });
});

// Route to compose page
app.get("/compose", (req, res) => {
  res.render("compose");
});

// Handle post submission
app.post("/compose", (req, res) => {
  const post = {
    id: Date.now().toString(), // Using timestamp as a unique ID
    title: req.body.title,
    content: req.body.content,
    date: new Date().toLocaleDateString()
  };
  
  posts.push(post);
  res.redirect("/");
});

// Route to view a specific post
app.get("/posts/:postId", (req, res) => {
  const requestedPostId = req.params.postId;
  const post = posts.find(post => post.id === requestedPostId);
  
  if (post) {
    res.render("post", { post: post });
  } else {
    res.redirect("/");
  }
});

// Route to edit a post
app.get("/posts/:postId/edit", (req, res) => {
  const requestedPostId = req.params.postId;
  const post = posts.find(post => post.id === requestedPostId);
  
  if (post) {
    res.render("edit", { post: post });
  } else {
    res.redirect("/");
  }
});

// Handle post updates
app.put("/posts/:postId", (req, res) => {
  const requestedPostId = req.params.postId;
  const postIndex = posts.findIndex(post => post.id === requestedPostId);
  
  if (postIndex !== -1) {
    posts[postIndex].title = req.body.title;
    posts[postIndex].content = req.body.content;
  }
  
  res.redirect("/");
});

// Handle post deletion
app.delete("/posts/:postId", (req, res) => {
  const requestedPostId = req.params.postId;
  posts = posts.filter(post => post.id !== requestedPostId);
  
  res.redirect("/");
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
