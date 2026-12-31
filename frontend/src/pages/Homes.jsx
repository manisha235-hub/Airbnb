import {useEffect,useState} from 'react';
import {useNavigate} from 'react-router-dom';
import API from '../services/api';
function Homes(){
    const [properties,setProperties]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState('');
    const navigate=useNavigate();
    useEffect(()=>{
        const fetchProperties=async()=>{
            try{
                const response=await API.get('/properties');
                console.log('Backend response:', response.data);
                setProperties(response.data.properties);
            }catch(error){
                console.error('Error fetching properties:',error);
                setError('Unable to load properties.Please try again.');
            }finally{
                setLoading(false);
            }
        };
        fetchProperties();
    },[]);
    const openPropertyDetails=(propertyId)=>{
        navigate(`/property/${propertyId}`);
    }
    return(
        <div className="homes-page">
            <h1>Explore stays around the world</h1>
            <p>FInd your next favourite place to stay</p>
            {loading && <p>LOading homes....</p>}
            {error && <p>{error}</p>}
            {!loading && !error && properties.length===0 && (<p>No properties available yet</p>)}
            <div className="property-grid">
  {properties.map((property) => (
    <div className="property-card" key={property._id} onClick={()=>openPropertyDetails(property._id)} style={{cursor:'pointer'}}>
      {property.images?.length > 0 ? (
        <img src={property.images[0]} alt={property.title} />
      ) : (
        <div>No image available</div>
      )}

      <h3>{property.title}</h3>
      <p>{property.location}</p>
      <p>₹{property.pricePerNight} per night</p>
    </div>
  ))}
</div>
        </div>
    );
}
export default Homes;