import { Component } from 'react'
import { Button, Form } from 'react-bootstrap'

const key =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2NmY2NWFhMzc5YzQ1ZjAwMTU2OWI0YjQiLCJpYXQiOjE3NzAzMDk4NjAsImV4cCI6MTc3MTUxOTQ2MH0.HXP6Bjy4Re_rs41HgkXhHohF75Ic62O9P3TjUlTylIc'

class AddComment extends Component {
  state = {
    review: {
      comment: '',
      rate: 1,
      elementId: this.props.id,
    },
  }

  render() {
    return (
      <Form
        onSubmit={(e) => {
          e.preventDefault()
          fetch('https://striveschool-api.herokuapp.com/api/comments/', {
            method: 'POST',
            body: JSON.stringify(this.state.review),
            headers: {
              'Content-Type': 'application/json',
              //   Authorization: 'Bearer ' + key,
            },
          })
            .then((res) => {
              if (res.ok) {
                alert('recensione aggiunta!')
              } else {
                switch (res.status) {
                  case 401:
                    throw new Error('Errore di autenticazione')
                  case 403:
                    throw new Error('Non autorizzato')
                  case 404:
                    throw new Error('Non trovato')
                  default:
                    throw new Error('errore in aggiunta recensione')
                }
              }
            })
            .catch((err) => {
              console.log(err)
            })
        }}
      >
        <Form.Group className="mb-3">
          <Form.Label>Commento</Form.Label>
          <Form.Control
            type="text"
            value={this.state.review.comment}
            onChange={(e) => {
              this.setState({
                review: {
                  ...this.state.review,
                  comment: e.target.value,
                },
              })
            }}
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Voto</Form.Label>
          <Form.Control
            type="number"
            max={5}
            value={this.state.review.rate}
            onChange={(e) => {
              this.setState({
                review: {
                  ...this.state.review,
                  rate: e.target.value,
                },
              })
            }}
          />
        </Form.Group>
        <Button variant="primary" type="submit">
          Submit
        </Button>
      </Form>
    )
  }
}

export default AddComment
