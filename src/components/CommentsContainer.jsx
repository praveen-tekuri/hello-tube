import mockComments from "../utils/mockComments"
import Comments from "./Comments"

const CommentsContainer = () => {
  return (
    <>
        <h3>Comments: </h3>
        <Comments comments ={mockComments}/>
    </>
  )
}

export default CommentsContainer