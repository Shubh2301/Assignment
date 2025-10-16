import { useState } from "react"
import { useNavigate } from "react-router";

const SignIn = () => {  
    
    const[email,setEmail]=useState('');
    const [password,setPassword]=useState('')
     const navigate = useNavigate();



    const hanldeSignin=(e)=>{
        e.preventDefault();

         if (email === 'name@example.com' && password === '1234567') {
      // Store token in sessionStorage
      sessionStorage.setItem('token', 'dummy-token-123');

      // Redirect to dashboard
      navigate('/dashboard');
    } else {
      alert('Invalid credentials');
    }

    }
    return (
        <form className='container' onSubmit={hanldeSignin}>
            <div className="main">
                <div className="inputs">
                    <h1>Welcome Back</h1>
                    <label htmlFor="email">Email:</label>
                    <input type="email" id="email" name="email" autoComplete="off" placeholder='name@example.com' value={email} onChange={(e)=>setEmail(e.target.value)} />
                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" name="password" placeholder="1234567" required value={password} onChange={(e)=>setPassword(e.target.value)} />
                    <label>
                        <input type="checkbox" name="remember" />  Remember me
                    </label>
                    <button type="submit">Sign in</button>
                </div>
                <div className="right-text">
                    <h2>ticktock</h2>
                    <p>Introducing ticktock,our cutting-edge timesheet web application designed to revolutionize how you manage employee work hours.With ticktock,you can effortlessly track and monitor employee attendance and prosuctivity from anywhere,anytime,using any intenet-connected device.</p>
                </div>
            </div>
        </form>
    )
}

export default SignIn