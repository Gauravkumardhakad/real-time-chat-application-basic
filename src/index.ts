import { WebSocketServer, WebSocket } from "ws";

const wss=new WebSocketServer({port:8080});

interface User{
    socket:WebSocket,
    room:string
}

let userCount=1;
let allSockets:User[]=[]    // to store all sockets and room id of that socket

wss.on("connection",(socket)=>{
    
    socket.on("message",(message)=>{
        // message will be a string -> we need to convert string to an object
        //@ts-ignore
        const parsedMessage=JSON.parse(message);

        if(parsedMessage.type=="join"){
            console.log("user joined room "+parsedMessage.payload.roomId);    

            allSockets.push({
                socket:socket,
                room:parsedMessage.payload.roomId
            })
        }
        
        if(parsedMessage.type=="chat"){
            //@ts-ignore
            const currentUserRoom=allSockets.find((x)=> x.socket==socket).room;
            
            // now we will send the message of current user to all the members of the user's room
            for(let i=0;i<allSockets.length;i++){
                if(allSockets[i]?.room==currentUserRoom){
                    console.log("message send to "+allSockets[i]?.room);
                    allSockets[i]?.socket.send(parsedMessage.payload.message);
                }
            }
        }
    })

})