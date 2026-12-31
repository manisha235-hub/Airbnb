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
import EditProperty from './pages/EditProperty';
import HostDashboard from './pages/HostDashboard';
import Reviews from './pages/Reviews';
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
      <Link to="/" className="logo">
       Airbnb
      </Link>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/">All Listings</Link>
        <Link to="/add-property">Add New Listing</Link>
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
  const navigate=useNavigate();
  const {id}=useParams();
  const [property,setProperty]=useState(null);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState('');
  const [currentUser,setCurrentUser]=useState(null);
  useEffect(()=>{
    const fetchProperty=async()=>{
        try{
            const response = await API.get(`/properties/${id}`);
            console.log("Property details:", response.data);
            setProperty(response.data.property);
        }catch(err){
            console.error("Fetch property error:", err);
            setError("Unable to load property details.");
        }finally{
            setLoading(false);
        }
    };
    fetchProperty();
}, [id]);
  useEffect(()=>{
    const fetchCurrentUser=async()=>{
      try{
        const response=await API.get("/users/profile");
        setCurrentUser(response.data.user);
        console.log("Current user:",response.data.user);
      }catch(error){
        console.log("User not logged in");
      }
    };
    if(localStorage.getItem("token")){
      fetchCurrentUser();
    }
  },[]);
  if (loading) return <p>Loading Property details...</p>;
  if (error)   return <p>{error}</p>;
  if (!property) return <p>Property not found.</p>;
  const isOwner=currentUser && property && property.host && (property.host._id || property.host).toString()===currentUser._id.toString();
  const handleDelete=async()=>{
    const confirmDelete=window.confirm("Are you sure you want to delete this property?");
    if(!confirmDelete)return;
    try{
      await API.delete(`/properties/${property._id}`);
      alert("Property deleted successfully");
      navigate("/homes");
    }catch(error){
      console.error("Delete error:",error);
      alert(error.response?.data?.message||"Unable to delete property.");
    }
  };
  return(
    <div className="property-details">
      <h1>{property.title}</h1>
      <p>{property.location}</p>
      <div className="details-gallery">
        {property.images?.map((image,index)=>(
          <img key={index} src={image} alt={`${property.title}${index+1}`}/>
        ))}
      </div>
      <h2>About this property</h2>
      <p>{property.description}</p>
      <h2>Meet Your Host</h2>
      <div className="host-info">
        <h3>{property.host?.name||"Host information unavailable"}</h3>
        <p>Your property is listed by this host.</p>
      </div>
      <h2>Property information</h2>
      <p>Guests:{property.maxGuests}</p>
      <h2>Price</h2>
      <p>₹{property.pricePerNight} per night</p>
      <h2>Where you'll be</h2>
      {property.location?(
        <iframe
          title="Property location map"
          width="100%"
          height="400"
          style={{border:0,borderRadius:'12px'}}
          loading="lazy"
          allowFullScreen
          src={`https://maps.google.com/maps?q=${encodeURIComponent(property.location)}&output=embed`}
          />
      ):(
        <p>Location map is not available.</p>
      )}
      {isOwner &&(
        <div className="owner-actions">
          <button onClick={()=>navigate(`/edit-property/${property._id}`)}>
            Edit Property
          </button>
          <button onClick={handleDelete}>
            Delete Property
          </button>
        </div>
      )}
      <Reviews propertyId={property._id} propertyHostId={property.host?._id||property.host} currentUserId={currentUser?._id} />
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
      <Route path="/edit-property/:id" element={<EditProperty />}/>
      <Route path="/host-dashboard" element={<HostDashboard />}/>
    </Routes>
    </BrowserRouter>
  );
}
export default App