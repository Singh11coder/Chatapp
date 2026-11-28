import http from "http";
import {Server} from "socket.io";
import { connectDB } from "./database/mongodb";
import initSocket from "./socket/socket.js";

const app = createApp(app);

const server = http.createServer(app);
const io = new Server(server,{
    cors:{
       origin:env.CORS_ORIGIN.split(",").map((origin) => origin.trim()),
       methods:["GET","POST"]
    }
})

app.set("io", io);
initSocket(io);

function startServer(){
   connectDB.then(() => {
     server.listen(env.PORT,()=>{
       console.log(`Server is running on ${env.PORT}`);
     })
   })
   .catch((error) => {
     logger.error({ error:err }, "error while running server")
   })
}