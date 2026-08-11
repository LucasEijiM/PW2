const http = require('http');
const fs = require('fs').promises
const server = http.createServer(async(req,res) =>{
    if (req.url === '/' && req.method === 'GET'){
        res.end(JSON.stringify({mensagem: 'home'}))
    } else if (req.url === '/sobre' && req.method === 'GET') {
        res.writeHead(200, {"content-type": "applications/json"})
        res.end(JSON.stringify({mensagem: 'Meu nome e Lucas Eiji, tenho 16 anos e sou indio'}))
    } else if(req.url === '/status' && req.method === 'GET') {
        res.writeHead(200, {"content-type": "applications/json"})
        res.end(JSON.stringify({mensagem: "Aberto"}))
    }
    else{
        res.statusCode=404;
        res.end('Rota nao encontrada')
    }
})

server.listen(3000, () => {
    console.log('rodando em http://localhost:3000')
})