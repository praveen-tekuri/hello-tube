
const Chat = ({chatData}) => {
 const {name, message} = chatData
  return (
    <div className="chat">
        <p> {name} {message}</p>
    </div>
  )
}

export default Chat