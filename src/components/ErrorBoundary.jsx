import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.error('Shopora ErrorBoundary caught:', error)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="empty-state large" style={{ minHeight: '100vh' }}>
          <div className="empty-icon">!</div>
          <h1>Something went wrong</h1>
          <p>We hit an unexpected issue rendering this page. Please refresh to try again.</p>
          <button
            type="button"
            className="button primary"
            onClick={() => {
              this.setState({ hasError: false })
              window.location.href = '/'
            }}
          >
            Back to homepage
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
