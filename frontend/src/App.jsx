import './App.css';
import {useState} from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate
} from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
function HomePage(){
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn,setIsLoggedIn]=useState(Boolean(localStorage.getItem('token')));
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setMenuOpen(false);
    navigate('/');
  };
  return(
    <div className="homepage">
      <header className="navbar">
        <h2 className="logo">Airbnb</h2>
        <div className="nav-categories">
          <div className="nav-item active">
            <span>🌍</span>
            <p>All</p>
          </div>
          <div className="nav-item">
            <span>🏡</span>
            <p>Homes</p>
          </div>
          <div className="nav-item">
            <span>🎈</span>
            <p>Experiences</p>
          </div>
          <div className="nav-item">
            <span>🔔</span>
            <p>Services</p>
          </div>
        </div>
          <div className="nav-right">
            <span>Become a host</span>
            <div className="menu-wrapper">
              <button className="menu-button" onClick={()=>setMenuOpen(!menuOpen)}>
                ☰
              </button>
               {menuOpen &&(
                <div className="dropdown-menu">
                  {!isLoggedIn?(
                    <>
                    <Link to="/register"onClick={()=>setMenuOpen(false)}>
                    Register
                    </Link>
                    <Link to="/login"onClick={()=>setMenuOpen(false)}>
                    Login
                    </Link>
                    </>
                  ):(
                    <button onClick={handleLogout}>
                      Logout
                    </button>
                  )}
                  </div>
               )}
        </div>
      </div>
      </header>
    
      <main>
        <section className="search-section">
          <div className="search-bar">
            <div className="search-option">
              <strong>Where</strong>
              <span>Search destinations</span>
            </div>
            <div className="search-option">
              <strong>When</strong>
              <span>Add dates</span>
            </div>
            <div className="search-option">
              <strong>Who</strong>
              <span>Add guests</span>
            </div>
            <button className="search-button">🔍</button>
          </div>
          </section>
      </main>
    </div>
  );
}
function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/login" element={<Login />} />
    </Routes>
    </BrowserRouter>
  );
}
export default App