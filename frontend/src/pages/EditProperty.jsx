import {useState,useEffect} from 'react';
import {useParams,useNavigate} from 'react-router-dom';
import API from '../services/api';
function EditProperty(){
    const {id}=useParams();
    const navigate=useNavigate();
    const [formData,setFormData]=useState({
        title:'',
        description:'',
        location:'',
        pricePerNight:'',
        maxGuests:'',
        propertyType:'',
        images:''
    });
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState('');
    useEffect(()=>{
        const fetchProperty=async()=>{
            try{
                const response=await API.get(`/properties/${id}`);
                const property=response.data.property;
                setFormData({
                    title:property.title||'',
                    description:property.description||'',
                    location:property.location||'',
                    pricePerNight:property.pricePerNight||'',
                    maxGuests:property.maxGuests||'',
                    propertyType:property.propertyType||'',
                    images:(property.images||[]).join('\n')
                });
            }catch(err){
                console.error(err);
                setError('Unable to load property.');
            }finally{
                setLoading(false);
            }
        };
        fetchProperty();
    },[id]);
    const handleChange=(e)=>{
        const {name,value}=e.target;
        setFormData((previousdata)=>({
            ...previousdata,
            [name]:value
        }));
    };
    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            const updatedData={
                ...formData,
                pricePerNight:Number(formData.pricePerNight),
                maxGuests:Number(formData.maxGuests),
                images:formData.images
                .split('\n')
                .map((image)=>image.trim())
                .filter((image)=>image!=='')
            };
            await API.put(`/properties/${id}`, updatedData);
            alert('Property updated successfully');
            navigate(`/property/${id}`);
        }catch(err){
            console.error('Update error:',err);
            alert(err.response?.data?.message||'Unable to update property.');
        }
    };
    if(loading) return<p>Loading property...</p>
    if(error) return <p>{error}</p>
    return(
        <div className="edit-property-page">
            <h1>Edit Your Property</h1>
            <form onSubmit={handleSubmit} className="edit-property-form">
                <label>Property Title</label>
                <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                />
                <label>Description</label>
                <input
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                />
                <label>Location</label>
                <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                />
                <label>Price per night</label>
                <input
                type="number"
                name="pricePerNight"
                value={formData.pricePerNight}
                onChange={handleChange}
                min="1"
                required
                />
                <label>Maximum Guests</label>
                <input
                type="number"
                name="maxGuests"
                value={formData.maxGuests}
                onChange={handleChange}
                min="1"
                required
                />
                <label>Property Type</label>
                <input
                name="propertyType"
                value={formData.propertyType}
                onChange={handleChange}
                required
                />
                <label>Image URLs (one URL per line)</label>
                <textarea
                    name="images"
                    value={formData.images}
                    onChange={handleChange}
                    rows="5"
                />
                <button type="submit">Save Changes</button>
                <button type="button" onClick={()=>navigate(`/property/${id}`)}>Cancel</button>
            </form>
        </div>
    );
}
export default EditProperty;