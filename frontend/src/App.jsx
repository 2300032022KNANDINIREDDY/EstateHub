
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './Dashboard';
import PropertyDetails from './PropertyDetails';
import Login from './Login';
import Register from './Register';
import AddProperty from './AddProperty';
import EditProperty from './EditProperty';
import { getProperties } from './services/propertyService';
import './App.css';
import Enquiries from './Enquiries';
import { Navigate } from 'react-router-dom';


function LogoutButton() {
  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  }

  return (
    <button onClick={handleLogout} className="login-btn">
      Logout
    </button>
  );
}
function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}


function Home() {
  const [search, setSearch] = useState('');
  const [searchLocation, setSearchLocation] = useState('');
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await getProperties({
          search: searchLocation
        });

        setProperties(response.data || []);
      } catch (error) {
        console.error('Error fetching properties:', error);
        setError('Unable to load properties. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, [searchLocation]);

  function handleSearch() {
    setSearchLocation(search.trim());
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">EstateHub</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <a href="#properties">Properties</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div>
          <Link to="/dashboard" className="login-btn">
            Dashboard
          </Link>

          <Link to="/add-property" className="login-btn">
            Add Property
          </Link>

          <Link to="/login" className="login-btn">
            Login
          </Link>
          <LogoutButton />
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Find Your Perfect Place to Call Home</h1>

          <p>
            Explore properties and find a home that matches
            your needs and lifestyle.
          </p>

          <div className="search-box">
            <input
              type="text"
              placeholder="Enter location or property name"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  handleSearch();
                }
              }}
            />

            <button onClick={handleSearch}>
              Search
            </button>
          </div>
        </div>
      </section>

      <section className="properties" id="properties">
        <h2>Explore Properties</h2>
        <p>Find a property that suits your needs.</p>

        {loading && <p>Loading properties...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <div className="property-container">
            {properties.length > 0 ? (
              properties.map((property) => (
                <div className="property-card" key={property._id}>
                  <div className="property-image">
                    <img
                      src={
                        property.imageUrl ||
                        'https://placehold.co/600x400?text=Property'
                      }
                      alt={property.title}
                    />
                  </div>

                  <h3>{property.title}</h3>

                  <p>{property.location}</p>

                  <h3 className="price">
                    ₹{Number(property.price).toLocaleString('en-IN')}
                  </h3>

                  <p>
                    {property.bedrooms} Bedrooms | {property.bathrooms} Bathrooms
                  </p>

                  <Link
                    to={`/property/${property._id}`}
                    className="details-btn"
                  >
                    View Details
                  </Link>
                </div>
              ))
            ) : (
              <p>No properties found.</p>
            )}
          </div>
        )}
      </section>
    </div>
  );
}


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/property/:id" element={<PropertyDetails />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/enquiries"
          element={
            <ProtectedRoute>
              <Enquiries />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-property"
          element={
            <ProtectedRoute>
              <AddProperty />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-property/:id"
          element={
            <ProtectedRoute>
              <EditProperty />
            </ProtectedRoute>
          }
        />

        {/* Unknown Routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
