const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    return res.end("Welcome to my Home page !!");
  }
  if (req.url === "/about") {
    return res.end("This is the About Section !!");
  }
  if (req.url === "/contact") {
    return res.end("Here is how we can get in touch !!");
  }
  res.end(`
        <h1>OOPS!!</h1>
    <p>Page Not found !!</p>
    <a href="/">Back to Home</a>`);
});

server.listen(5000);
