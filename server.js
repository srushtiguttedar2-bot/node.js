const http = require("http");

const server = http.createServer((req, res) => {
    console.log(req.url);
    if (req.url === "/") {
        res.end("hello world");
    }
    else if (req.url === "/contact") {
        res.end(" contact page");
    }
    else if (req.url === "/about") {
        res.end("about page");
    }
    else {
        res.end("page not found");
    }
 }
);

server.listen(3001, () => {
    console.log("Server is running on port 3000");
});