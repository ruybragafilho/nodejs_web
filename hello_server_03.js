//
//  https://dev.to/moprius/desenvolvendo-aplicacoes-web-com-nodejs-do-primeiro-servidor-ao-seu-proprio-roteador-de-urls-4l7a
//
// Servidor http com mais de uma rota
// Testes:
//           http://localhost:3000
//           http://localhost:3000/bemvindo
//           http://localhost:3000/blabla


"use strict";


let http = require('http');


let server = http.createServer( function(request, response) {

    response.writeHead(200, {"Content-Type": "text/html"});

    switch( request.url ) {

        case "/":          response.write( "<h1>Pagina principal</h1>" );
                           break;

        case "/bemvindo":  response.write( "<h1>Bem-vindo :)</h1>" );
                           break;
                           
        default:           response.write( "<h1>Pagina nao encontrada :(</h1>" );                          

    }

    response.end();

});


server.listen( 3000, function() {
    console.log('Servidor HTTP rodando!');
});