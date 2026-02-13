const http = require('http');
const fs = require('fs');
const path = require('path');
const colors = require('colors');

const planetas = [
  { nome: "Mercúrio", tipo: "Rochoso" },
  { nome: "Vênus", tipo: "Rochoso" },
  { nome: "Marte", tipo: "Rochoso" }
];

const missoes = [
  { nome: "Apollo 11", ano: 1969 },
  { nome: "Voyager 1", ano: 1977 },
  { nome: "Curiosity Rover", ano: 2011 }
];

const server = http.createServer((req, res) => {

  // HOME
  if (req.url === "/") {
    const html = fs.readFileSync(path.join(__dirname, "index.html"));
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(html);
  }

  // CSS 404
  else if (req.url === "/404.css") {
    const css = fs.readFileSync(path.join(__dirname, "404.css"));
    res.writeHead(200, { "Content-Type": "text/css" });
    res.end(css);
  }

  // API PLANETAS
  else if (req.url === "/api/planetas") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(planetas));
  }

  // API MISSOES
  else if (req.url === "/api/missoes") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(missoes));
  }

  // 404
  else {
    const html = fs.readFileSync(path.join(__dirname, "404.html"));
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end(html);
  }

});

server.listen(3000, () => {
  console.log("🚀 Servidor rodando na porta 3000".green);
});
