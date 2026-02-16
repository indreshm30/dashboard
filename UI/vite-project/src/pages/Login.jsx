import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router';
const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    let manager_id=null;
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        try{
          manager_id=Number(username);
          const response = await fetch('http://localhost:8081/api/managers/login',{
            method:'POST',
            headers:{
              'Content-Type':'application/json'
            },
            body:JSON.stringify({username:manager_id,password:password})
          })
          if(!response.ok){
            throw new Error('Invalid credentials');
          }
          const data = await response.json();
          if(data)
          navigate("/dashboard/"+manager_id);
        }
        catch(e){
          console.error(e);
        }
       
    };
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-to-r from-indigo-500 via-purple-500 to-pink-500">
      <form className="bg-white p-8 rounded shadow-lg w-96" onSubmit={handleSubmit}>
      <h2 className='text-2xl text-center mb-6'>Login</h2>
      <div className="mb-4">
        <input type="text" id="username" placeholder="Username" value={username} onChange={(e)=>setUsername(e.target.value)} className="w-full px-4 py-2 border rounded-lg" required></input>
        </div>
         <div className="mb-4">
        <input type="password" id="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full px-4 py-2 border rounded-lg" required></input>
      </div>
      <div>
        <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition duration-300 cursor-pointer">Login</button>
      </div>
      </form>
    </div>
     
  )
}

export default Login

