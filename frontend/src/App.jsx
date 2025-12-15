import { useState, useEffect } from 'react'
import './App.css'
import { cookieService } from './services/cookieService'

// Визначити API URL залежно від середовища
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

function App() {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Cookie state
  const [cookieInfo, setCookieInfo] = useState(null);
  const [customCookieValue, setCustomCookieValue] = useState('');
  const [cookieError, setCookieError] = useState(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/messages`, {
        credentials: 'include' // Важливо для cookies
      });
      if (!response.ok) throw new Error('Failed to fetch messages');
      const data = await response.json();
      setMessages(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      const response = await fetch(`${API_URL}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // Важливо для cookies
        body: JSON.stringify({ text: newMessage }),
      });
      if (!response.ok) throw new Error('Failed to add message');
      const data = await response.json();
      setMessages([...messages, data]);
      setNewMessage('');
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteMessage = async (id) => {
    try {
      const response = await fetch(`${API_URL}/messages/${id}`, {
        method: 'DELETE',
        credentials: 'include' // Важливо для cookies
      });
      if (!response.ok) throw new Error('Failed to delete message');
      setMessages(messages.filter(msg => msg.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  // Cookie management functions
  const handleSetDemoCookie = async () => {
    try {
      setCookieError(null);
      const result = await cookieService.demo();
      setCookieInfo(result);
    } catch (err) {
      setCookieError(err.message);
    }
  };

  const handleGetCookie = async () => {
    try {
      setCookieError(null);
      const result = await cookieService.getCookie();
      setCookieInfo(result);
    } catch (err) {
      setCookieError(err.message);
    }
  };

  const handleDeleteCookie = async () => {
    try {
      setCookieError(null);
      const result = await cookieService.deleteCookie();
      setCookieInfo(result);
    } catch (err) {
      setCookieError(err.message);
    }
  };

  const handleSetCustomCookie = async (e) => {
    e.preventDefault();
    if (!customCookieValue.trim()) return;

    try {
      setCookieError(null);
      const result = await cookieService.setCookie(customCookieValue);
      setCookieInfo(result);
      setCustomCookieValue('');
    } catch (err) {
      setCookieError(err.message);
    }
  };

  return (
    <div className="app">
      <h1>Cookie Demo - Message Board</h1>
      <p className="subtitle">Spring Boot + React Application</p>

      {error && <div className="error">Error: {error}</div>}

      {/* Cookie Demo Section */}
      <div className="cookie-section">
        <h2>🍪 HTTP-only Cookie Demo</h2>

        {cookieError && <div className="error">Cookie Error: {cookieError}</div>}

        {cookieInfo && (
          <div className={`cookie-info ${cookieInfo.cookieValue ? 'active' : 'inactive'}`}>
            <div className="cookie-detail">
              <strong>Cookie Name:</strong> {cookieInfo.cookieName}
            </div>
            <div className="cookie-detail">
              <strong>Value:</strong> {cookieInfo.cookieValue || 'Not set'}
            </div>
            <div className="cookie-detail">
              <strong>Status:</strong> {cookieInfo.cookieValue ? '✅ Active' : '❌ Inactive'}
            </div>
            <div className="cookie-detail">
              <strong>HttpOnly:</strong> {cookieInfo.httpOnly ? '✅' : '❌'}
            </div>
            <div className="cookie-detail">
              <strong>Secure:</strong> {cookieInfo.secure ? '✅' : '❌'}
            </div>
            <div className="cookie-message">{cookieInfo.message}</div>
          </div>
        )}

        <div className="cookie-buttons">
          <button onClick={handleSetDemoCookie} className="cookie-button demo">
            Set Demo Cookie
          </button>
          <button onClick={handleGetCookie} className="cookie-button get">
            Get Cookie
          </button>
          <button onClick={handleDeleteCookie} className="cookie-button delete">
            Delete Cookie
          </button>
        </div>

        <form onSubmit={handleSetCustomCookie} className="cookie-custom-form">
          <input
            type="text"
            value={customCookieValue}
            onChange={(e) => setCustomCookieValue(e.target.value)}
            placeholder="Enter custom cookie value..."
            className="cookie-input"
          />
          <button type="submit" className="cookie-button custom">
            Set Custom Value
          </button>
        </form>

        <div className="cookie-note">
          💡 <strong>Note:</strong> This cookie is HTTP-only and cannot be accessed via JavaScript (document.cookie).
          Check DevTools → Application → Cookies to see it!
        </div>
      </div>

      <form onSubmit={addMessage} className="message-form">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Enter your message..."
          className="message-input"
        />
        <button type="submit" className="add-button">Add Message</button>
      </form>

      {loading ? (
        <p>Loading messages...</p>
      ) : (
        <div className="messages-list">
          {messages.length === 0 ? (
            <p>No messages yet. Add one above!</p>
          ) : (
            messages.map((message) => (
              <div key={message.id} className="message-item">
                <span className="message-text">{message.text}</span>
                <button
                  onClick={() => deleteMessage(message.id)}
                  className="delete-button"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}

export default App
