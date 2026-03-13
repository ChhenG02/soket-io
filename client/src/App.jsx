import { use } from "react";
import { useState, useEffect } from "react";
import io from "socket.io-client"

const socket = io.connect("http://localhost:3000")

export default function App() {

  const [msg, setMsg] = useState("");
  const [serverMsg, setServerMsg] = useState("");
  const [room, setRoom] = useState("");

  const sendMessage = () => {
    socket.emit("send_message", {
      message: msg,
      room: room,
    })
  }

  const joinRoom = () => {
    if (room != "") {
      socket.emit("join_room", room)
    }
  }

  useEffect(() => {
    socket.on("receive_message", (data) => {
      setServerMsg(data)
    })
  }, [])

  return (
    <div>
      <input type="text" onChange = {(e) => {setRoom(e.target.value)}} placeholder="Room Code ..." />
      <button onClick={joinRoom}>Join Room</button>
      <input type="text" onChange = {(e) => {setMsg(e.target.value)}}placeholder="Message ..." />
      <button onClick={sendMessage}>Send Message</button>
      <h1>{serverMsg ? serverMsg.message : null}</h1>
    </div>
  )
}