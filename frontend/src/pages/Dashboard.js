import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

function Dashboard() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome, {user?.name}</p>

      <nav>
        <Link to="/marketplace">Marketplace</Link> |{' '}
        <Link to="/profile">Profile</Link>
      </nav>

      <br />
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;

