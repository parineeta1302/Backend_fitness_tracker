import React, { useState, useEffect } from 'react';
import api from '../api/api';
import { Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { jwtDecode } from 'jwt-decode';
import './Diet.css';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend);

const Diet = () => {
  const [form, setForm] = useState({ calories: '', weight: '', protein: '', carbs: '', fat: '' });
  const [diets, setDiets] = useState([]);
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
        fetchDiets(currentUser.id);
      } catch (error) {
        console.error("Failed to decode token:", error);
        setError("Invalid session. Please log in again.");
      }
    }
  }, []);

  const fetchDiets = async (userId) => {
    if (!userId) return;
    try {
      const res = await api.get(`/diets/user/${userId}`);
      setDiets(res.data || []);
      setError('');
    } catch (err) {
      console.error("Failed to fetch diets:", err);
      if (err.response?.status === 404) {
        setDiets([]);
        setError('');
      } else if (err.response?.status === 500 && err.response?.data?.message?.includes('empty')) {
        setDiets([]);
        setError('');
      } else {
        console.warn("Diet fetch error:", err.response?.status, err.message);
        setDiets([]);
        setError('');
      }
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.calories || !form.weight || !form.protein || !form.carbs || !form.fat) {
      setError('All fields are required.');
      return;
    }
    
    if (!user) {
      setError('User session not found. Please log in again.');
      return;
    }
    
    setError('');
    setSuccessMessage('');
    
    try {
      const dietData = {
        calories: parseInt(form.calories, 10),
        weight: parseFloat(form.weight),
        protein: parseInt(form.protein, 10),
        carbs: parseInt(form.carbs, 10),
        fat: parseInt(form.fat, 10),
        mealType: 'General', // Default value
        foodItem: 'Mixed Meal' // Default value
      };
      
      const response = await api.post('/diets', dietData);
      console.log('Diet added successfully:', response.data);
      
      setForm({ calories: '', weight: '', protein: '', carbs: '', fat: '' });
      
      const now = new Date();
      setSuccessMessage(` Diet entry added successfully! ${dietData.calories} calories intake recorded at ${now.toLocaleTimeString()}`);
      
      await fetchDiets(user.id);
      
      setTimeout(() => setSuccessMessage(''), 5000);
      
    } catch (err) {
      console.error('Error adding diet:', err);
      
      let errorMessage = 'Failed to add diet entry.';
      if (err.response?.data?.message) {
        errorMessage = err.response.data.message;
      } else if (err.response?.status === 400) {
        errorMessage = 'Invalid diet data. Please check your inputs.';
      } else if (err.response?.status === 401) {
        errorMessage = 'Authentication failed. Please log in again.';
      } else if (err.response?.status === 500) {
        errorMessage = 'Server error. Please try again.';
      } else if (!err.response) {
        errorMessage = 'Network connection error. Please check your connection.';
      }
      
      setError(` ${errorMessage}`);
    }
  };

  const lineData = {
    labels: diets.map((d) => new Date(d.date).toLocaleDateString()),
    datasets: [
      {
        label: 'Calories Intake',
        data: diets.map((d) => d.calories),
        borderColor: '#1db954',
        backgroundColor: 'rgba(30,185,84,0.1)',
        tension: 0.3,
      },
      {
        label: 'Weight',
        data: diets.map((d) => d.weight),
        borderColor: '#159c43',
        backgroundColor: 'rgba(21,156,67,0.1)',
        tension: 0.3,
      }
    ]
  };

  const doughnutData = diets.length > 0 ? {
    labels: ['Protein', 'Carbs', 'Fat'],
    datasets: [
      {
        data: [diets[diets.length-1].protein, diets[diets.length-1].carbs, diets[diets.length-1].fat],
        backgroundColor: ['#1db954', '#159c43', '#0a7d2c'],
        borderWidth: 1,
      }
    ]
  } : {
    labels: ['Protein', 'Carbs', 'Fat'],
    datasets: [{ data: [0,0,0], backgroundColor: ['#1db954', '#159c43', '#0a7d2c'], borderWidth: 1 }]
  };

  const lineOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Diet Trends' },
    },
    animation: {
      duration: 1000,
      easing: 'easeInOutQuart',
    },
  };

  return (
    <div className="diet-container">
      <h2>Track Diet</h2>
      <form onSubmit={handleSubmit} className="diet-form">
        {error && <p className="error-message">{error}</p>}
        {successMessage && <p className="success-message">{successMessage}</p>}
        <input name="calories" placeholder="Calories Intake" value={form.calories} onChange={handleChange} required type="number" min="1" />
        <input name="weight" placeholder="Weight (kg)" value={form.weight} onChange={handleChange} required type="number" min="1" />
        <input name="protein" placeholder="Protein (g)" value={form.protein} onChange={handleChange} required type="number" min="0" />
        <input name="carbs" placeholder="Carbs (g)" value={form.carbs} onChange={handleChange} required type="number" min="0" />
        <input name="fat" placeholder="Fat (g)" value={form.fat} onChange={handleChange} required type="number" min="0" />
        <button type="submit">Add Diet Entry</button>
      </form>
      <div className="diet-graphs">
        <div className="diet-graph">
          <Line data={lineData} options={lineOptions} />
        </div>
        <div className="diet-graph">
          <Doughnut data={doughnutData} options={{ plugins: { legend: { position: 'bottom' } } }} />
        </div>
      </div>
      <div className="diet-list">
        <h3>Previous Diet Entries</h3>
        {diets.length > 0 ? (
        <table className="diet-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Calories</th>
              <th>Weight (kg)</th>
              <th>Protein (g)</th>
              <th>Carbs (g)</th>
              <th>Fat (g)</th>
            </tr>
          </thead>
          <tbody>
            {diets.map((diet) => (
              <tr key={diet.id}>
                <td>{new Date(diet.date).toLocaleString()}</td>
                <td>{diet.calories}</td>
                <td>{diet.weight}</td>
                <td>{diet.protein}</td>
                <td>{diet.carbs}</td>
                <td>{diet.fat}</td>
              </tr>
            ))}
          </tbody>
        </table>
        ) : (
          <p>No diet entries logged yet.</p>
        )}
      </div>
    </div>
  );
};

export default Diet;
