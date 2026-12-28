import {useState,useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
import API from '../services/api';
import './AddProperty.css';
function AddProperty(){
    const navigate=useNavigate();
    useEffect(()=>{
      const token=localStorage.getItem('token');
      if(!token){
        alert('Please register or login to add a property');
        navigate('/login');
      }
    }, [navigate]);
      const [formData, setFormData] = useState({
          title: '',
          description: '',
          location: '',
          pricePerNight: '',
          maxGuests: '',
          propertyType: ''
      });
  const [images,setImages]=useState([]);
  const handleChange=(e)=>{
    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    });
  };  
const handleSubmit=async (e)=>{
  e.preventDefault();
  try{
    const token=localStorage.getItem('token');
    if (images.length===0) {
      alert('Please select at least one image.');
      return;
    }
    const imageData=new FormData();
    images.forEach((image)=>{
      imageData.append('images',image);
    });
    console.log("Selected images:",images);
    console.log("FormData images:",imageData.getAll('images'));
    const uploadResponse=await API.post('/upload', imageData, {
      headers:{
        Authorization:`Bearer ${token}`
      }
    });
    const propertyData={
      ...formData,
      pricePerNight:Number(formData.pricePerNight),
      maxGuests:Number(formData.maxGuests),
      images:uploadResponse.data.images
    };
    await API.post('/properties', propertyData,{
      headers:{
        Authorization:`Bearer ${token}`
      }
    });
    alert('Property added successfully!');
    navigate('/');
  } catch(error){
    console.error('Property upload error:',error);
    alert(error.response?.data?.message||'Unable to add property.');
  }
};
  return(
    <div className="add-property-page">
      <h1>Add Your Property</h1>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Property title"
          onChange={handleChange} required/>
        <textarea name="description" placeholder="Description"
          onChange={handleChange} required/>
        <input name="location" placeholder="Location"
          onChange={handleChange} required/>
        <input name="pricePerNight" type="number"
          placeholder="Price per night" onChange={handleChange} required />
        <input name="maxGuests" type="number"
          placeholder="Maximum guests" onChange={handleChange} required />
        <select
          name="propertyType"
          value={formData.propertyType}
          onChange={handleChange}
          required
        >
        <option value="">Select property type</option>
        <option value="Villa">Villa</option>
        <option value="Apartment">Apartment</option>
        <option value="House">House</option>
        <option value="Cottage">Cottage</option>
        <option value="Guesthouse">Guesthouse</option>
        <option value="Farm stay">Farm stay</option> 
        <option value="Hotel">Hotel</option>
        </select>
        <input
        type="file"
        accept="image/*"
        multiple
        onChange={(e)=>{
        const selectedImages=Array.from(e.target.files);
       if (selectedImages.length>5){
         alert('You can select a maximum of 5 images.');
         e.target.value = '';
         setImages([]);
         return;
       }
       setImages(selectedImages);
       }}
       />
       <div className="image-preview-grid">
       {images.map((image, index)=>(
          <div className="image-preview" key={index}>
          <img
             src={URL.createObjectURL(image)}
             alt={`Property ${index+1}`}
          />
          <p>Photo {index+1}</p>
          </div>
       ))}
       </div>
        <button type="submit">Upload Property</button>
      </form>
    </div>
  );
}
export default AddProperty;