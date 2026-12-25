import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import API from '../services/api';
function Login(){
    const navigate=useNavigate();
    const [formData,setFormData]=useState({
        email:'',
        password:'',
    });
    const handleChange=(e)=>{
        const {name,value}=e.target;
        setFormData((previousData)=>({
            ...previousData,
            [name]:value,
        }));
    };
    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            const response=await API.post('/users/login',formData);
            localStorage.setItem('token',response.data.token);
            alert('Login successfil!');
            navigate('/');
        }catch(error){
            alert(error.response?.data?.message||'Login failed.Please check your credentials');
        }
    };
    return(
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h2>Welcome back to Airbnb</h2>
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
                placeholder="Passwords"
                value={formData.password}
                onChange={handleChange}
                required
                />
                <button type="submit">Login</button>
            </form>
        </div>
    );
}
export default Login;