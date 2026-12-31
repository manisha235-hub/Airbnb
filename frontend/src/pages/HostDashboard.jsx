import{useState,useEffect} from "react";
import{Link} from "react-router-dom";
import API from "../services/api";
function HostDashboard(){
    const [properties,setProperties]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");
    useEffect(()=>{
        const fetchMyProperties=async()=>{
            try{
                const response=await API.get("/properties/my-properties");
                setProperties(response.data.properties||[]);
            }catch(err){
                console.error(err);
                setError(err.response?.data?.message||"UUnable to load your properties.");
            }finally{
                setLoading(false);
            }
        };
        fetchMyProperties();
    },[]);
    if(loading) return <p>Loading your listings...</p>
    if(error) return <p>{error}</p>
    return(
        <div className="host-dashboard">
            <h1>Your Hosting Dashboard</h1>
            <p>Manage the properties you have listed.</p>
            <h2>Your Listings({properties.length})</h2>
            {properties.length===0?(
                <p>You haven't added any properties yet.</p>
             ):(
                <div className="host-property-grid">
                    {properties.map((property)=>(
                        <div className="host-property-card" key={property._id}>
                           <img src={property.image?.[0]|""} alt={property.title}/>
                           <h3>{property.title}</h3>
                           <p>{property.location}</p>
                           <p>₹{property.pricePerNight}</p>
                           <Link to={`property/${property._id}`}>Edit Property</Link>
                           <button onClick={()=>handleDelete(property._id)}>Delete Property</button>
                        </div>
                    ))}
                </div>  
             )}
        </div>
    );
    const handleDelete=async(propertyId)=>{
        const confirmDelete=windoe.confirm("Are you sure you want to delete this property?");
        if(!confirmDelete) return;
        try{
            await API.delete(`/proeprties/${propertyId}`);
            setProperties((previous)=>
                previous.filter((property)=>proeprty._id!==propertyId)
            );
            alert("Property deleted successfully");
        }catch(error){
            console.error(error);
            alert(error.response?.data?.message||"Unable to delete proeprty.");
        }
    };
}
export default HostDashboard;