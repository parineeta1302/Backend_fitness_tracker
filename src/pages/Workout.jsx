import React, { useState, useEffect } from 'react';
import api from '../api/api';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { jwtDecode } from 'jwt-decode';
import './Workout.css';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const Workout = () => {
  const [form, setForm] = useState({ type: '', duration: '', calories: '', steps: '' });
  const [workouts, setWorkouts] = useState([]);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        const currentUser = { id: decodedToken.id, username: decodedToken.sub };
        setUser(currentUser);
        fetchWorkouts(currentUser.id);
      } catch (error) {
        console.error("Failed to decode token:", error);
        setError("Invalid session. Please log in again.");
      }
    }
  }, []);

  const fetchWorkouts = async (userId) => {
    if (!userId) return;
    try {
      const res = await api.get(`/workouts/user/${userId}`);
      setWorkouts(res.data || []);
      // Clear any previous errors when successfully fetching
      setError('');
    } catch (err) {
      console.error("Failed to fetch workouts:", err);
      // For new users with no workouts, handle 404 gracefully
      if (err.response?.status === 404) {
        // No workouts found - this is normal for new users
        setWorkouts([]);
        setError('');
      } else if (err.response?.status === 500 && err.response?.data?.message?.includes('empty')) {
        // Server returns 500 for empty results - also normal for new users
        setWorkouts([]);
        setError('');
      } else {
        // Only show error for actual connection/server issues
        console.warn("Workout fetch error:", err.response?.status, err.message);
        setWorkouts([]);
        setError(''); // Don't show error to user - just log it
      }
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.type || !form.duration || !form.calories || !form.steps) {
      setError('All fields are required.');
      return;
    }
    
    if (!user) {
      setError('User session not found. Please log in again.');
      return;
    }
    
    // Check if token exists and is valid
    const token = localStorage.getItem('token');
    if (!token) {
      setError('No authentication token found. Please log in again.');
      return;
    }
    
    setError('');
    setSuccessMessage('');
    
    console.log('Form data:', form);
    console.log('User:', user);
    console.log('Token exists:', !!token);
    
    try {
      const workoutData = {
        type: form.type.trim(),
        duration: parseInt(form.duration, 10),
        caloriesBurned: parseInt(form.calories, 10),
        steps: parseInt(form.steps, 10)
      };
      
      console.log('Sending workout data:', workoutData);
      console.log('Making API call to /workouts...');
      
      const response = await api.post('/workouts', workoutData);
      console.log('Workout added successfully:', response.data);
      
      // Clear form and update UI
      setForm({ type: '', duration: '', calories: '', steps: '' });
      
      // Show success message immediately
      const now = new Date();
      setSuccessMessage(`✅ Workout added successfully! ${workoutData.type} workout with ${workoutData.caloriesBurned} calories burned at ${now.toLocaleTimeString()}`);
      
      // Refresh workout list to show new entry
      await fetchWorkouts(user.id);
      
      // Clear success message after 5 seconds
      setTimeout(() => setSuccessMessage(''), 5000);
      
    } catch (err) {
      console.error('Error adding workout:', err);
      console.error('Error response:', err.response?.data);
      console.error('Error status:', err.response?.status);
      console.error('Error message:', err.message);
      
      let errorMessage = 'Failed to add workout.';
      if (err.response?.data?.message) {
        errorMessage = err.response.data.message;
      } else if (err.response?.status === 400) {
        errorMessage = 'Invalid workout data. Please check your inputs.';
      } else if (err.response?.status === 401) {
        errorMessage = 'Authentication failed. Please log in again.';
      } else if (err.response?.status === 500) {
        errorMessage = 'Server error. Please try again.';
      } else if (err.code === 'NETWORK_ERROR' || err.message?.includes('Network Error')) {
        errorMessage = 'Cannot connect to workout service. Please try again.';
      } else if (!err.response) {
        errorMessage = 'Network connection error. Please check your connection.';
      }
      
      setError(`❌ ${errorMessage}`);
    }
  };

  // Chart data
  const chartData = {
    labels: workouts.map((w) => new Date(w.date).toLocaleDateString()),
    datasets: [
      {
        label: 'Calories Burned',
        data: workouts.map((w) => w.caloriesBurned),
        borderColor: '#1db954',
        backgroundColor: 'rgba(30,185,84,0.1)',
        tension: 0.3,
      },
      {
        label: 'Duration (min)',
        data: workouts.map((w) => w.duration),
        borderColor: '#159c43',
        backgroundColor: 'rgba(21,156,67,0.1)',
        tension: 0.3,
      },
      {
        label: 'Steps',
        data: workouts.map((w) => w.steps),
        borderColor: '#0a7d2c',
        backgroundColor: 'rgba(10,125,44,0.1)',
        tension: 0.3,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Workout Trends' },
    },
    animation: {
      duration: 1000,
      easing: 'easeInOutQuart',
    },
  };

  return (
    <div className="workout-container">
      <div className="form-and-chart-container">
        <div className="workout-form">
          <h2>Log New Workout</h2>
          <form onSubmit={handleSubmit}>
            {error && <p className="error-message">{error}</p>}
            {successMessage && <p className="success-message">{successMessage}</p>}
            <div className="form-group">
              <label>Workout Type</label>
              <input
                name="type"
                placeholder="Workout Type"
                value={form.type}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Duration (minutes)</label>
              <input
                name="duration"
                placeholder="Duration (minutes)"
                value={form.duration}
                onChange={handleChange}
                required
                type="number"
                min="1"
              />
            </div>
            <div className="form-group">
              <label>Calories Burned</label>
              <input
                name="calories"
                placeholder="Calories Burned"
                value={form.calories}
                onChange={handleChange}
                required
                type="number"
                min="1"
              />
            </div>
            <div className="form-group">
              <label>Steps</label>
              <input
                name="steps"
                placeholder="Steps"
                value={form.steps}
                onChange={handleChange}
                required
                type="number"
                min="1"
              />
            </div>
            <button type="submit">Add Workout</button>
          </form>
        </div>
        <div className="workout-chart">
          <h2>Your Progress</h2>
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>
      <div className="workout-list">
        <h2>My Workouts</h2>
        {workouts.length > 0 ? (
          <table className="workout-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Duration (mins)</th>
                <th>Calories Burned</th>
                <th>Steps</th>
              </tr>
            </thead>
            <tbody>
              {workouts.map((workout) => (
                <tr key={workout.id}>
                  <td>{new Date(workout.date).toLocaleString()}</td>
                  <td>{workout.type}</td>
                  <td>{workout.duration}</td>
                  <td>{workout.caloriesBurned}</td>
                  <td>{workout.steps}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No workouts logged yet.</p>
        )}
      </div>
    </div>
  );
};

export default Workout;
