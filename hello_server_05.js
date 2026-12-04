//
//  https://dev.to/moprius/desenvolvendo-aplicacoes-web-com-nodejs-do-primeiro-servidor-ao-seu-proprio-roteador-de-urls-4l7a
//
// Servidor http e html separados
// Testes:
//           http://localhost:3000



"use strict";


let http = require('http');
let fs = require('fs');


let server = http.createServer( function(request, response) {

    // A constante __dirname retorna o diretório raiz da aplicação.
    fs.readFile(__dirname + '/index.html', function(err, html) {

        response.writeHeader(200, {'Content-Type': 'text/html'});
        response.write(html);
        response.end();
        
    });

});


server.listen( 3000, function() {
    console.log('Servidor HTTP rodando!');
});