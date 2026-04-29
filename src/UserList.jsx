// Import React hooks for state management and side effects
import { useEffect, useState } from 'react'

// Import axios for making HTTP requests
import axios from 'axios'

// Import React Bootstrap components for UI
import { Alert, Badge, Card, Col, Container, Row, Spinner } from 'react-bootstrap'

// UserList component that fetches and displays a list of users
function UserList() {
  // State for storing the list of users
  const [listOfUser, setListOfUser] = useState([])
  // State for loading indicator
  const [isLoading, setIsLoading] = useState(true)
  // State for error messages
  const [error, setError] = useState('')

  // useEffect to fetch users when component mounts
  useEffect(() => {
    // Async function to fetch users from API
    const getUsers = async () => {
      try {
        // Load the user list once when the component mounts.
        const response = await axios.get('https://jsonplaceholder.typicode.com/users')
        setListOfUser(response.data)
      } catch {
        setError('Unable to load users right now.')
      } finally {
        setIsLoading(false)
      }
    }

    getUsers()
  }, []) // Empty dependency array means run only once on mount

  return (
    // Main section for the user list
    <section className="user-list-section">
      {/* Loading alert shown while fetching data */}
      {isLoading && (
        <Alert className="user-list-status d-flex align-items-center gap-3 mb-0" variant="light">
          <Spinner animation="border" size="sm" variant="primary" />
          <span>Loading users...</span>
        </Alert>
      )}

      {/* Error alert shown if fetch fails */}
      {error && !isLoading && (
        <Alert className="user-list-status mb-0" variant="danger">
          {error}
        </Alert>
      )}

      {/* Main content shown when data is loaded and no error */}
      {!isLoading && !error && (
        <Container fluid className="px-0">
          {/* Status alert showing number of users */}
          <Alert className="user-list-status d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4" variant="light">
            <span>
              Showing <span className="label">{listOfUser.length}</span> users from the API.
            </span>
            <Badge bg="primary" pill>
              Live Data
            </Badge>
          </Alert>

          {/* Grid of user cards */}
          <Row className="g-4">
            {listOfUser.map((user) => (
              <Col key={user.id} md={6} xl={4}>
                <Card className="user-card h-100 border-0">
                  <Card.Body className="d-flex flex-column">
                    {/* User header with name and city badge */}
                    <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
                      <div>
                        <Card.Title as="h2" className="mb-1">
                          {user.name}
                        </Card.Title>
                        <Card.Subtitle className="user-meta">@{user.username}</Card.Subtitle>
                      </div>
                      <Badge bg="light" text="dark" className="user-badge">
                        {user.address.city}
                      </Badge>
                    </div>

                    {/* User details section */}
                    <div className="user-details d-grid gap-2">
                      <p>
                        <span className="label">Email:</span>{' '}
                        <a href={`mailto:${user.email}`}>{user.email}</a>
                      </p>
                      <p>
                        <span className="label">Phone:</span> {user.phone}
                      </p>
                      <p>
                        <span className="label">Website:</span>{' '}
                        <a href={`https://${user.website}`} target="_blank" rel="noreferrer">
                          {user.website}
                        </a>
                      </p>
                      <p>
                        <span className="label">Company:</span> {user.company.name}
                      </p>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      )}
    </section>
  )
}

// Export the component as default
export default UserList