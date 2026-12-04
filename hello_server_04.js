//
//  https://dev.to/moprius/desenvolvendo-aplicacoes-web-com-nodejs-do-primeiro-servidor-ao-seu-proprio-roteador-de-urls-4l7a
//
// Servidor http com query string
// Testes:
//           http://localhost:3000?nome=joao&idade=32&nacionalidade=brasileira



"use strict";


let http = require('http');
let url = require('url');


let server = http.createServer( function(request, response ) {

    response.writeHead(200, {"Content-Type": "text/html"});

    response.write("<h1>Dados da query string</h1>");
    let query = url.parse(request.url, true).query;
    for(let key in query){
        response.write("<h2>"+ key +" : "+ query[key] +"</h2>");
    }

    response.end();

});


server.listen( 3000, function() {
    console.log('Servidor HTTP rodando!');
});