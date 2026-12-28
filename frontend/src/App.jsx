import './App.css';
import {useState,useEffect} from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams
} from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Homes from './pages/Homes';
import API from './services/api';
import AddProperty from './pages/AddProperty';
function HomePage(){
  const [isLoggedIn,setIsLoggedIn]=useState(Boolean(localStorage.getItem('token'))
);
const [menuOpen,setMenuOpen]=useState(false);
const navigate=useNavigate();
const handleLogout=()=>{
  localStorage.removeItem('token');
  setIsLoggedIn(false);
  setMenuOpen(false);
  navigate('/');
};
return(
  <div className="homepage">
    <header className="navbar">
      <Link tp="/" className="logo">
       Airbnb
      </Link>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/">All Listings</Link>
        <Link to="add-property">Add New Listing</Link>
      </nav>
      <div className="nav-right">
        {isLoggedIn?(
          <>
          <Link to="/register">Signup</Link>
          <Link to="/login">Login</Link>
          </>
        ):(
          <div className="menu-wrapper">
            <button className="menu-buttton" onClick={()=>setMenuOpen(!menuOpen)}>
             ☰
            </button>
            {menuOpen && (
              <div className="dropdown-menu">
              <button onClick={handleLogout}>
                Logout
              </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
    <main className="homePage-content">
      <Homes />
    </main>
  </div>
);
}
function PropertyDetails(){
  const {id}=useParams();
  const [property,setProperty]=useState(null);
  const [loading,setLoading]=useState(true);
  const [error,setErrror]=useState('');
  useEffect(()=>{
    const fetchProperty=async()=>{
      try{
        const propertyId=id;
        console.log("Property Id:",propertyId);
        const response=await API.get("/properties/"+propertyId);
        console.log("Full response:",response.data);
        console.log("Property object response:",response.data.property);
        console.log("Property title:",response.data.property.title);
        setProperty(response.data.property);
      }catch(err){
        console.error(err);
        setErrror('Unable to load property details.');
      }finally{
        setLoading(false);
      }
    };
    fetchProperty();
  },[id]);
  if (loading) return <p>Loading Property details...</p>;
  if (error)   return <p>{error}</p>;
  if (!property) return <p>Property not found.</p>;
  return(
    <div className="property-details">
      <h1>{property.title}</h1>
      <p>{property.location}</p>
      <div className="details-gallery">
        {property.images?.map((image,index)=>(
          <img
           key={index}
           src={image}
           alt={`${property.title} ${index+1}`}
          />
        ))}
      </div>
      <h2>About this property</h2>
      <p>{property.description}</p>
      <h3>Property information</h3>
      <p>Guests:{property.maxGuests}</p>
      <h2>Price</h2>
      <p>₹{property.pricePerNight} per night</p>
      <h2>Where you'll be</h2>
      {property.coordinates?.latitude && property.coordinates?.longitude ? (
      <iframe
      title="Property location map"
      width="100%"
      height="400"
      style={{ border: 0, borderRadius: '12px' }}
      loading="lazy"
      allowFullScreen
      src={`https://www.google.com/maps?q=${property.coordinates.latitude},${property.coordinates.longitude}&output=embed`}
      />
    ) : (
      <p>Location map is not available.</p>
)}
    </div>
  );
}
function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/login" element={<Login/>} />
      <Route path="/homes" element={<Homes/>} />
      <Route path="/property/:id" element={<PropertyDetails/>} />
      <Route path="/add-property" element={<AddProperty />} />
    </Routes>
    </BrowserRouter>
  );
}
export default App