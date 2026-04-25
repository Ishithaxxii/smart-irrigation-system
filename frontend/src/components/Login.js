// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// export default function Login() {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const navigate = useNavigate();

//   const handleLogin = () => {
//     if (username === 'admin' && password === 'admin') {
//       navigate('/home');
//     } else {
//       alert('Invalid credentials');
//     }
//   };

//   return (
//     <div style={{ display:'flex', height:'100vh', justifyContent:'center', alignItems:'center' }}>
//       <div style={{ padding:30, border:'1px solid #ccc', borderRadius:10 }}>
//         <h2>Login</h2>
//         <input placeholder="Username" onChange={(e)=>setUsername(e.target.value)} /><br/><br/>
//         <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} /><br/><br/>
//         <button onClick={handleLogin}>Login</button>
//       </div>
//     </div>
//   );
// }

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username === 'admin' && password === 'admin') {
      navigate('/home');
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f172a',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{
        width: 350,
        padding: 30,
        borderRadius: 12,
        background: '#1e293b',
        color: 'white'
      }}>
        <h2 style={{ marginBottom: 20 }}>🌿 Smart Irrigation</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            width: '100%',
            padding: 10,
            marginBottom: 15,
            borderRadius: 6,
            border: 'none'
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: '100%',
            padding: 10,
            marginBottom: 20,
            borderRadius: 6,
            border: 'none'
          }}
        />

        <button
          onClick={handleLogin}
          style={{
            width: '100%',
            padding: 10,
            background: '#3b82f6',
            border: 'none',
            borderRadius: 6,
            color: 'white',
            cursor: 'pointer'
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;
