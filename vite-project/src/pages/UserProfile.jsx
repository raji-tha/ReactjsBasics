import {useParams} from 'react-router-dom';
import {useEffect, useState} from 'react';
export default function UserProfile(){
const {userId}=useParams();
const[user,setUser]=useState(null);
useEffect(()=>{
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    .then(res=>res.json())
    .then(data=>setUser(data));
},[userId]);
if(!user) return <div>loading...</div>;
  return (
    <div>
      <h1>{user.name}</h1>
      <p>email:{user.email}</p>
    </div>
  )
}