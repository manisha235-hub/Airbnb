import {useState}from 'react';
import API from '../services/api';
import{useNavigate} from 'react-router-dom';
function Register(){
    const navigate=useNavigate();
    const [formData,setFormData]=useState({
        name:'',
        email:'',
        password:''
    });
    const handleChange=(e)=>{
        const {name,value}=e.target;
        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    };
    const handleSubmit=async(e)=>{
        e.preventDefault();
        const password=formData.password;
        if (password.length < 6){
            alert('Password must contain at least 6 characters.');
            return;
        }
        if (!/[A-Z]/.test(password)){
            alert('Password must contain at least one uppercase letter.');
            return;
        }
        if (!/[0-9]/.test(password)){
            alert('Password must contain at least one number.');
            return;
        }
        try{
            console.log('Registartion data:',formData);
            const response=await API.post('users/register',formData);
            alert(response.data.message||"Registration successful!");
            Navigate('/');
        }catch(error){
            console.error(error);
            alert(error.response?.data?.message||'Registration failed.Please try again');
        }
    };
    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h2>Create Your Airbnb account</h2>
                <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
                />
                <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
                />
                <input
                type="password"
                name="password"
                placeholder="password"
                value={formData.password}
                onChange={handleChange}
                minLength={6}
                required
                />
                <button type="submit">Register</button>
            </form>
        </div>
    );
}
export default Register;