import Comment from './Comment'

const Comments = ({comments}) => {
  return comments.map((comment, index) => (
    <>
        <div className="comments">
            <Comment key={index} comment ={comment}/>
        </div>
        {/* Recursion */}
        <div className="replies">
            <Comments comments={comment.replies}/>
        </div>
    </>
  ))
}

export default Comments