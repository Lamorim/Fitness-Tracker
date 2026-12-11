import { Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// #region agent log
function debugLog(location, message, data, hypothesisId) {
  fetch('http://127.0.0.1:7819/ingest/033cae60-e515-4319-8335-31f24c3677e8',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'6922db'},body:JSON.stringify({sessionId:'6922db',location,message,data,hypothesisId,timestamp:Date.now()})}).catch(()=>{});
}
window.addEventListener('error', (event) => {
  debugLog('main.jsx:error', 'window error', {message: event.message, filename: event.filename, lineno: event.lineno, colno: event.colno}, 'A');
});
window.addEventListener('unhandledrejection', (event) => {
  const reason = event.reason;
  debugLog('main.jsx:rejection', 'unhandled rejection', {message: reason?.message || String(reason), stack: reason?.stack}, 'A');
});
debugLog('main.jsx:boot', 'main module loaded', {rootExists: Boolean(document.getElementById('root'))}, 'A');
// #endregion

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // #region agent log
    debugLog('main.jsx:boundary', 'react render crash', {message: error?.message, stack: error?.stack, componentStack: info?.componentStack}, 'B');
    // #endregion
  }

  render() {
    if (this.state.error) {
      return <p>Something went wrong: {this.state.error.message}</p>;
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
