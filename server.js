const http = require('http');
const express = require('express');

const path =require('path');
const app = express();
const { Server } = require("socket.io");
const server = http.createServer(app);


const io= new Server(server); // it is use to handle the socket connection and communication between the server and clients

io.on("connection",(socket)=>{
    console.log("a new user connected");
});


app.use(express.static(path.resolve("./public")));


app.get("/",(req,res)=>{
    res.sendFile(path.resolve("./public/index.html"));
})

server.listen(3000, () => {
    console.log('Server is running on port 3000');
});


