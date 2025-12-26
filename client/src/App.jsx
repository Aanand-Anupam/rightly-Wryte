import { useEffect, useState } from 'react'
import axios from "axios"

import './App.css'
import api from './utils/api';
import JoinRoom from './components/Join-Create-Room.jsx';
import { Link } from 'react-router';

function App() {
  const [loading, setLoading] = useState(true);
  const [auth_status, setAuth_status] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      try {
        const response = await api.get('/authStatus');
        if (response.data.authorized) {
          setAuth_status(true);
        }
      } catch (error) {
        if (error.response) {
          setAuth_status(false);
        } else {
          console.log("Server is unreachable", error);
        }
      }
      setLoading(false);
    }
    checkAuth();
  }, [auth_status, setAuth_status, loading, setLoading])

  return (
    <>
      {
        loading ?
          <Load />
          : auth_status ?
            <JoinRoom />
            : <Welcome />
      }
    </>
  )
}

function Load() {
  return (
    <>
      <div style={{ width: "100%", height: "100%", display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "#ffffff" }}>
        <span style={{ color: "#847577", fontSize: "56px" }}>Loading....</span>
      </div>
    </>
  )
}

function Welcome() {
  return (
    <>
      <div style={{ width: "100%", display: "flex", justifyContent: "center", marginTop: "2rem", textAlign: "center", height: "3rem", fontSize: "32px" }}>
        Welcome to rightly-Wryte
      </div>
      <div className="container"
        style={{ margin: "auto", fontSize: "2.5rem", marginBlockStart: "4rem", width: "50%", boxShadow: "5px 5px 20px 5px #847577", overflow: "hidden", borderRadius: "0.5rem", backgroundColor: "#ece2d0" }}>
        <Link to={'/login'} className='activeLink' style={{ textDecoration: "none", color: "#000000", display: "block", margin: "auto", padding: "1rem 0", textAlign: "center", marginBlockStart: "4rem", width: "80%", borderRadius: "0.5rem", backgroundColor: "#cebebe" }}>

          Login

        </Link>
        <Link to={'/register'} className='activeLink' style={{ textDecoration: "none", color: "#000000", display: "block", textAlign: "center", padding: "1rem 0", margin: "auto", marginBlockStart: "4rem", marginBlockEnd: "5rem", width: "80%", borderRadius: "0.5rem", backgroundColor: "#cebebe" }}>
          Register

        </Link>
      </div>

    </>
  )
}

export default App;
