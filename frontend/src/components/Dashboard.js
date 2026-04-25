import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';

function Dashboard() {
  const [latest, setLatest] = useState(null);
  const [history, setHistory] = useState([]);
  const [pump, setPump] = useState("OFF");

  const API = "http://127.0.0.1:5000";

  const fetchData = async () => {
    try {
      const l = await axios.get(`${API}/api/latest`);
      const h = await axios.get(`${API}/api/history`);
      const p = await axios.get(`${API}/api/pump`);

      setLatest(l.data);
      setHistory(h.data.reverse());
      setPump(p.data.status);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!latest) return <div style={{padding:30}}>Loading...</div>;

  const card = (title, value, accent) => (
    <div style={{
      flex:1,
      padding:20,
      borderRadius:16,
      background:'#1e293b',
      color:'white',
      borderLeft:`6px solid ${accent}`,
      boxShadow:'0 8px 25px rgba(0,0,0,0.4)'
    }}>
      <h4 style={{color:'#94a3b8'}}>{title}</h4>
      <p style={{fontSize:28,fontWeight:'bold'}}>{value}</p>
    </div>
  );

  const chartData = {
    labels: history.map(h => new Date(h.timestamp).toLocaleTimeString()),
    datasets: [
      { label: 'Soil Moisture', data: history.map(h => h.soil_moisture) },
      { label: 'Temperature', data: history.map(h => h.temperature) },
      { label: 'Humidity', data: history.map(h => h.humidity) }
    ]
  };

  return (
    <div style={{
      background:'#0f172a',
      minHeight:'100vh',
      padding:30,
      fontFamily:'sans-serif'
    }}>

      {/* HEADER */}
      <h1 style={{color:'white',marginBottom:25}}>
        🌿 Smart Irrigation Dashboard
      </h1>

      {/* CARDS */}
      <div style={{display:'flex',gap:20}}>
        {card("Soil Moisture", latest.soil_moisture.toFixed(2), latest.soil_moisture < 40 ? '#ef4444' : '#22c55e')}
        {card("Temperature", latest.temperature.toFixed(2)+"°C", '#3b82f6')}
        {card("Humidity", latest.humidity.toFixed(2)+"%", '#a855f7')}
      </div>

      {/* PUMP STATUS */}
      <div style={{
        marginTop:30,
        padding:20,
        background:'#1e293b',
        borderRadius:12,
        color:'white'
      }}>
        <h3>Pump Status</h3>
        <p style={{
          fontSize:22,
          color: pump === 'ON' ? '#22c55e' : '#ef4444'
        }}>
          {pump}
        </p>

        <button 
          onClick={async () => {
            const newState = pump === "ON" ? "OFF" : "ON";
            await axios.post(`${API}/api/pump`, { status: newState });
            setPump(newState);
          }}
          style={{
            marginTop:10,
            padding:'10px 20px',
            background:'#3b82f6',
            border:'none',
            borderRadius:8,
            color:'white',
            cursor:'pointer'
          }}
        >
          Toggle Pump
        </button>
      </div>

      {/* ALERT */}
      {latest.soil_moisture < 40 && (
        <div style={{
          marginTop:20,
          padding:15,
          background:'#7f1d1d',
          borderLeft:'5px solid #ef4444',
          borderRadius:8,
          color:'#fecaca'
        }}>
          ⚠️ Irrigation triggered due to low soil moisture
        </div>
      )}

      {/* CHART */}
      <div style={{
        marginTop:30,
        background:'#1e293b',
        padding:20,
        borderRadius:16
      }}>
        <Line data={chartData} />
      </div>

    </div>
  );
}

export default Dashboard;