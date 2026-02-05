import { ListGroup } from 'react-bootstrap'

const CommentsList = function (props) {
  return (
    <ListGroup>
      {props.arrayOfReviews.map((review) => {
        return (
          <ListGroup.Item key={review._id}>{review.comment}</ListGroup.Item>
        )
      })}
    </ListGroup>
  )
}

export default CommentsList
