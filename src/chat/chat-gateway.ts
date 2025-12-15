import { MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Server, Socket } from "socket.io";

@WebSocketGateway(3002, {})
export class ChatGateway{
    @WebSocketServer() server: Server;

    handleConnection(client: Socket) {
        console.log("Có User mới tham gia đoạn chat: ", client.id);
        client.broadcast.emit('user-join',{
            message: "Có User mới tham gia đoạn chat: " + client.id
        })
    }

    handleDisconnect(client: Socket) {
        console.log("Có User mới rời đoạn chat: ", client.id);
        this.server.emit('user-left',{
            message: "Có User mới rời đoạn chat: " + client.id
        })
    }

    @SubscribeMessage('chatMessage')
    handleChat(client: Socket, message: any) {
        // console.log(message);
        // console.log(client.handshake);
        // console.log(client.id);
        // client.emit('ServerReply', 'OK');
        this.server.emit('message',client.id+": "+message);
    }
};

// @WebSocketGateway(3002)
// export class ChatGateway {}
// => Nest tự động làm:

// const io = new Server(3002, gatewayOptions);


// 1. @SubscribeMessage() là gì?

// Nó đăng ký event listener cho từng sự kiện Socket.IO.

// Khi bạn viết:

// @SubscribeMessage('chatMessage')
// handleChat(client: Socket, message: any) { ... }


// NestJS ngầm gọi:

// server.on('connection', (client) => {
//     client.on('chatMessage', (message) => handleChat(client, message));
// });



    // onClientConnected(client: Socket) {
    //     console.log('Client connected', client.id);
    // }

    // onClientDisconnected(client: Socket) {
    //     console.log('Client disconnected', client.id);
    // }

    // afterInit() {
    //     this.server.on('connection', (client: Socket) => {
    //         this.onClientConnected(client);

    //         client.on('disconnect', () => {
    //             this.onClientDisconnected(client);
    //         });
    //     });
    // }