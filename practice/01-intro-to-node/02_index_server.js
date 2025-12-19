const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
    const pathName = req.url;

    if (pathName === '/' || pathName ===  '/overview'){
        res.end('This is the Overview page');;
    } else if (pathName === '/product') {
        res.end('This is the Product Page')
    } else {
        res.writeHead(404, {
            'Content-type': 'text/html',
            'my-own-header': 'hello-world'
        })
        res.end('<h1>Page Not Found</h1>')
    }
    console.log(req.url);
    // res.end('Hello World');
});

server.listen(8011, '127.0.0.1', () => {
    console.log('Listening to requests on port 8011');
});
