//
//  https://dev.to/moprius/desenvolvendo-aplicacoes-web-com-nodejs-do-primeiro-servidor-ao-seu-proprio-roteador-de-urls-4l7a
//
// Servidor http simples
// Testes:
//           http://localhost:3000


"use strict";


let http = require('http');


let server = http.createServer( function(request, response) {

    response.writeHead(200, {"Content-Type": "text/html"});
    response.write("<h1>Hello World!</h1>");
    response.end();

});


server.listen( 3000, function() {
    console.log('Servidor Hello World rodando!');
});