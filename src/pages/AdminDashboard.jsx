import React, { useState, useEffect } from 'react';
import '../styles/admin.css';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [loginHistory, setLoginHistory] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [failedLogins, setFailedLogins] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const API_BASE_URL = 'https://localhost:8081';

  // Get JWT token from localStorage
  const getToken = () => localStorage.getItem('token');

  // Fetch all data on component mount
  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    setError('');
    
    try {
      const token = getToken();
      const headers = {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      };

      // Fetch users
      const usersRes = await fetch(`${API_BASE_URL}/auth/admin/users`, { headers });
      if (usersRes.ok) {
        setUsers(await usersRes.json());
      }

      // Fetch statistics
      const statsRes = await fetch(`${API_BASE_URL}/auth/admin/statistics`, { headers });
      if (statsRes.ok) {
        setStatistics(await statsRes.json());
      }

      // Fetch login history
      const historyRes = await fetch(`${API_BASE_URL}/auth/admin/login-history`, { headers });
      if (historyRes.ok) {
        const data = await historyRes.json();
        setLoginHistory(data.data || []);
      }

      // Fetch failed logins
      const failedRes = await fetch(`${API_BASE_URL}/auth/admin/failed-logins`, { headers });
      if (failedRes.ok) {
        setFailedLogins(await failedRes.json());
      }
    } catch (err) {
      setError('Failed to fetch admin data: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateUserStatus = async (userId, isActive) => {
    try {
      const token = getToken();
      const response = await fetch(`${API_BASE_URL}/auth/admin/users/${userId}/status`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ isActive: !isActive }),
      });

      if (response.ok) {
        fetchAllData();
        alert('User status updated successfully');
      }
    } catch (err) {
      alert('Failed to update user status: ' + err.message);
    }
  };

  const makeAdmin = async (userId) => {
    try {
      const token = getToken();
      const response = await fetch(`${API_BASE_URL}/auth/admin/users/${userId}/make-admin`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        fetchAllData();
        alert('User promoted to admin');
      }
    } catch (err) {
      alert('Failed to promote user: ' + err.message);
    }
  };

  const removeAdmin = async (userId) => {
    try {
      const token = getToken();
      const response = await fetch(`${API_BASE_URL}/auth/admin/users/${userId}/remove-admin`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        fetchAllData();
        alert('Admin privileges removed');
      }
    } catch (err) {
      alert('Failed to remove admin privileges: ' + err.message);
    }
  };

  const deleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }

    try {
      const token = getToken();
      const response = await fetch(`${API_BASE_URL}/auth/admin/users/${userId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        fetchAllData();
        alert('User deleted successfully');
      }
    } catch (err) {
      alert('Failed to delete user: ' + err.message);
    }
  };

  if (loading) {
    return <div className="admin-container"><p>Loading admin dashboard...</p></div>;
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>🔐 Admin Dashboard</h1>
        <button className="btn-refresh" onClick={fetchAllData}>🔄 Refresh</button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {/* Navigation Tabs */}
      <div className="admin-tabs">
        <button 
          className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          📊 Overview
        </button>
        <button 
          className={`tab-button ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          👥 Users ({users.length})
        </button>
        <button 
          className={`tab-button ${activeTab === 'logins' ? 'active' : ''}`}
          onClick={() => setActiveTab('logins')}
        >
          🔑 Login History ({loginHistory.length})
        </button>
        <button 
          className={`tab-button ${activeTab === 'failed' ? 'active' : ''}`}
          onClick={() => setActiveTab('failed')}
        >
          ⚠️ Failed Logins ({failedLogins.length})
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && statistics && (
        <div className="admin-section">
          <h2>System Statistics</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{statistics.totalUsers}</div>
              <div className="stat-label">Total Users</div>
            </div>
            <div className="stat-card active">
              <div className="stat-number">{statistics.activeUsers}</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="stat-card inactive">
              <div className="stat-number">{statistics.inactiveUsers}</div>
              <div className="stat-label">Inactive Users</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{statistics.lastDayLogins}</div>
              <div className="stat-label">Logins (24h)</div>
            </div>
            <div className="stat-card success">
              <div className="stat-number">{statistics.successfulLogins}</div>
              <div className="stat-label">Successful</div>
            </div>
            <div className="stat-card failed">
              <div className="stat-number">{statistics.failedLogins}</div>
              <div className="stat-label">Failed</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{statistics.averageLoginCount.toFixed(1)}</div>
              <div className="stat-label">Avg Logins/User</div>
            </div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="admin-section">
          <h2>User Management</h2>
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Created</th>
                  <th>Last Login</th>
                  <th>Logins</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.username}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`role-badge ${user.role.toLowerCase()}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td>{user.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'Never'}</td>
                    <td className="text-center">{user.loginCount}</td>
                    <td>
                      <span className={`status-badge ${user.isActive ? 'active' : 'inactive'}`}>
                        {user.isActive ? '✓ Active' : '✗ Inactive'}
                      </span>
                    </td>
                    <td className="actions">
                      <button 
                        className="btn-small btn-warning"
                        onClick={() => updateUserStatus(user.id, user.isActive)}
                        title={user.isActive ? 'Deactivate' : 'Activate'}
                      >
                        {user.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                      {user.role !== 'ADMIN' ? (
                        <button 
                          className="btn-small btn-success"
                          onClick={() => makeAdmin(user.id)}
                          title="Make Admin"
                        >
                          Make Admin
                        </button>
                      ) : (
                        <button 
                          className="btn-small btn-info"
                          onClick={() => removeAdmin(user.id)}
                          title="Remove Admin"
                        >
                          Remove Admin
                        </button>
                      )}
                      <button 
                        className="btn-small btn-danger"
                        onClick={() => deleteUser(user.id)}
                        title="Delete User"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Login History Tab */}
      {activeTab === 'logins' && (
        <div className="admin-section">
          <h2>Login History</h2>
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Username</th>
                  <th>IP Address</th>
                  <th>Status</th>
                  <th>Time</th>
                  <th>User Agent</th>
                </tr>
              </thead>
              <tbody>
                {loginHistory.slice().reverse().map((login, idx) => (
                  <tr key={idx}>
                    <td>{login.username}</td>
                    <td className="monospace">{login.ipAddress || 'Unknown'}</td>
                    <td>
                      <span className={`status-badge ${login.status.toLowerCase()}`}>
                        {login.status}
                      </span>
                    </td>
                    <td>{new Date(login.loginTime).toLocaleString()}</td>
                    <td className="small">{login.userAgent ? login.userAgent.substring(0, 50) + '...' : 'Unknown'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Failed Logins Tab */}
      {activeTab === 'failed' && (
        <div className="admin-section">
          <h2>Failed Login Attempts</h2>
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Username</th>
                  <th>IP Address</th>
                  <th>Reason</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {failedLogins.slice().reverse().map((login, idx) => (
                  <tr key={idx} className="failed-row">
                    <td>{login.username}</td>
                    <td className="monospace">{login.ipAddress || 'Unknown'}</td>
                    <td>{login.reason || 'Invalid credentials'}</td>
                    <td>{new Date(login.loginTime).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
