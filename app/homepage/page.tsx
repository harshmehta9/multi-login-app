"use client"
import axios from "axios"
import { auth } from "@/auth/auth";


import { useEffect, useState } from "react"
interface ISession{
  name: string,
  email:string,
  image: string
}

function Login() {
  const [loading, setLoading] = useState(false);
  const [session, setSession] = useState<ISession>();

  useEffect(() => {
    const getData = async() => {
      setLoading(true);
      const sessionData = await axios.get("api/user");
      console.log(sessionData.data.user);
      setSession(sessionData.data.user);
      setLoading(false);
    } 
    getData();
  }, [])
  
  
  return (
    <div className=''>
      <h1>This are your details</h1>
      {!loading && <h1>Your Name: {session?.name}</h1>}
      {!loading && <h1>Your Email: {session?.email}</h1>}
    </div>
  )
}

export default Login