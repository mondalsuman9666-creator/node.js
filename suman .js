const http= require ('http');
const server = http.createSarver(( req, res) =>{
  res.writeHead(200,{'content-Type': 'text/plain'});
  res.end('Hello from Node.js on Google Cloud!\n');
  const PORT = process.env.PORT|| 8080;
  server.listen(PORT,() => {
    console.log(`Server listening on port $ {PORT}`);
  });
