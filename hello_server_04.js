//
//  https://dev.to/moprius/desenvolvendo-aplicacoes-web-com-nodejs-do-primeiro-servidor-ao-seu-proprio-roteador-de-urls-4l7a
//
// Servidor http com query string
// Testes:
//           http://localhost:3000?nome=joao&idade=30



"use strict";


let http = require('http');
let url = require('url');


let server = http.createServer( function(request, response ) {

    response.writeHead(200, {"Content-Type": "text/html"});

    response.write("<h1>Dados da query string</h1>");
    let result = url.parse(request.url, true);
    for(let key in result.query){
        response.write("<h2>"+ key +" : "+ result.query[key] +"</h2>");
    }

    response.end();
    
});


server.listen( 3000, function() {
    console.log('Servidor http.');
});