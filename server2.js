const http = require('http');
const fs = require('fs').promises
const server = http.createServer(async(req,res) =>{
    if (req.url === '/' && req.method === 'GET'){
        res.end(JSON.stringify({mensagem: 'home'}))
    } else if(req.url.startsWith === '/alunos' && req.method === 'GET'){
        try{
            const data = await fs.readFile('data.json', 'utf-8')
            res.end(data)
        } catch(erro){
            res.end('rota nao encontrada')
        }
    }
    else{
        res.statusCode=404;
        res.end('Rota nao encontrada')
    }
})

server.listen(3000, () => {
    console.log('rodando em http://localhost:3000')
})