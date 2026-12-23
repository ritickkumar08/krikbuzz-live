import express from "express";
import { WebSocketServer } from "ws";   
import { createServer } from "node:http";

const app = express();
const port = process.env.PORT || 4000;
const server = createServer(app);
const wss = new WebSocketServer({ server, path: "/ws" });

app.get("/api/health",(_req,res) => {
    res.json({status:"ok"})
});

wss.on("connection", (socket) => {
    socket.on("error", (err) => console.error("socket error: ",err.message));

    socket.send(JSON.stringify({type:"welcome"}));

    socket.on("message", (data) => {
    socket.send(JSON.stringify({type:"echo", text:data.toString()}))
    })
})


server.listen(port, () =>{
    console.log(`Server is running on port ${port}`)
})