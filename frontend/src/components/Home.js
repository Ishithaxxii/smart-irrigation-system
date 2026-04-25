// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// export default function Home() {
//   const navigate = useNavigate();

//   return (
//     <div style={{ padding:20 }}>
//       <h1>Welcome to Smart Irrigation System</h1>
//       <p>This is your control panel.</p>
//       <button onClick={()=>navigate('/dashboard')}>Go to Dashboard</button>
//     </div>
//   );
// }
// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// export default function Home() {
//   const navigate = useNavigate();

//   return (
//     <div style={{ padding:20 }}>
//       <h1>Welcome to Smart Irrigation System</h1>
//       <p>This is your control panel.</p>
//       <button onClick={()=>navigate('/dashboard')}>Go to Dashboard</button>
//     </div>
//   );
// }

import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f172a',
      padding: 40,
      color: 'white'
    }}>
      <h1>🌿 Smart Irrigation</h1>
      <p style={{ color: '#94a3b8' }}>
        Monitor and control your irrigation system
      </p>

      <div style={{
        marginTop: 30,
        padding: 20,
        background: '#1e293b',
        borderRadius: 10
      }}>
        <h2>Dashboard</h2>
        <p style={{ color: '#94a3b8' }}>
          View live data and control irrigation
        </p>

        <button
          onClick={() => navigate('/dashboard')}
          style={{
            marginTop: 15,
            padding: '10px 20px',
            background: '#3b82f6',
            border: 'none',
            borderRadius: 6,
            color: 'white',
            cursor: 'pointer'
          }}
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
}

export default Home;