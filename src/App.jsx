// Import the UserList component to display users
import UserList from './UserList'

// Import custom CSS for the App component
import './App.css'

// Main App component that renders the application
function App() {
  return (
    // Main container for the app
    <main className="app-shell">
      {/* Hero section with title and description */}
      <section className="hero-section">
        <span className="eyebrow">JSONPlaceholder + Axios</span>
        <h1>User Directory</h1>
        <p>
          Fetching and displaying a list of users with <code>useEffect</code>,{' '}
          <code>useState</code>, and <code>axios</code>.
        </p>
      </section>

      {/* Render the UserList component */}
      <UserList />
    </main>
  )
}

export default App