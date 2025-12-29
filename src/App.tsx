import { BrowserRouter as Router } from 'react-router-dom'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground">
        <h1 className="text-4xl font-bold text-center py-20">
          Welcome to Your Portfolio
        </h1>
        <p className="text-center text-muted">
          Built with React 19, TypeScript, Vite 7, and Tailwind CSS v4
        </p>
      </div>
    </Router>
  )
}

export default App