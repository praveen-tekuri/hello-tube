import React from 'react'
import Comment from './Comment'

const Comments = ({comments}) => {
  return comments.map((comment, index) => (
    <React.Fragment key={index}>
        <div className="comments">
            <Comment comment ={comment}/>
        </div>
        {/* Recursion */}
        <div className="replies">
            <Comments comments={comment.replies}/>
        </div>
    </React.Fragment>
  ))
}

export default Comments