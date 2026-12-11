
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from './services/api';

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleRegister(event) {
    event.preventDefault();

    try {
      setLoading(true);
      setMessage('');

      const response = await API.post('/auth/register', {
        name,
        email,
        password
      });

      setMessage(response.data.message || 'Registration successful!');

      setName('');
      setEmail('');
      setPassword('');

      setTimeout(() => navigate('/login'), 1200);

    } catch (error) {
      console.error(error);

      setMessage(
        error.response?.data?.message ||
        'Registration failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <h1>Create Account</h1>
        <p>Join EstateHub today</p>

        <form onSubmit={handleRegister}>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            minLength={6}
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>

        {message && <p>{message}</p>}

        <p className="register-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>

        <Link to="/" className="back-home">Back to Home</Link>
      </div>
    </div>
  );
}

export default Register;
