import { Server } from 'socket.io'

export default function initializeSocket(httpServer){

    const io = new Server(httpServer) // socket io start hoga

    io.on('connection', (socket)=>{
        console.log('A user connected', socket.id)


        socket.on('elon', (msg)=>{        //frontend -> backend
            console.log('Elon event recieved with message:', msg)
            socket.broadcast.emit('musk')     //backend -> frontend
        })

        socket.on('disconnect', ()=>{
        console.log('A user disconnected', socket.id)
    
    })


})

  

}