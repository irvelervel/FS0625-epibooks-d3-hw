import { Component } from 'react'
import CommentsList from './CommentsList'
import AddComment from './AddComment'

const commentsURL = 'https://striveschool-api.herokuapp.com/api/comments/'

const key =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2NmY2NWFhMzc5YzQ1ZjAwMTU2OWI0YjQiLCJpYXQiOjE3NzAzMDk4NjAsImV4cCI6MTc3MTUxOTQ2MH0.HXP6Bjy4Re_rs41HgkXhHohF75Ic62O9P3TjUlTylIc'

class CommentArea extends Component {
  state = {
    comments: [],
  }

  getComments = () => {
    fetch(commentsURL + this.props.id, {
      headers: {
        Authorization: 'Bearer ' + key,
      },
    })
      .then((res) => {
        if (res.ok) {
          return res.json()
        } else {
          throw new Error('Errore nel recupero recensioni')
        }
      })
      .then((arrayOfComments) => {
        this.setState({
          comments: arrayOfComments,
        })
      })
      .catch((err) => {
        console.log(err)
      })
  }

  componentDidMount() {
    this.getComments()
  }

  render() {
    return (
      <div>
        <h4>Recensioni</h4>
        <CommentsList arrayOfReviews={this.state.comments} />
        <AddComment id={this.props.id} />
      </div>
    )
  }
}

export default CommentArea
