
const Comment = ({comment}) => {
  const {id, avatar, author, timestamp, text} = comment;
  return (
    <div className="comment">
        <div className="user-details">
            <img src={avatar} alt={id} />
            <span>{author}</span>
            <span>{timestamp}</span>
        </div>
        <div className="comment-text">
            <p>{text}</p>
        </div>
    </div>
  )
}

export default Comment