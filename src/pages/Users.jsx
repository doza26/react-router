import React, { useEffect, useState } from 'react'
import Loader from "../components/Loader"
import { Link } from "react-router-dom"

const Users = () => {
  
  const [users, setUsers] = useState(null)
  
  const getUsers = async () => {
    try {
      let res = await fetch('https://dummyjson.com/users')
      let data = await res.json()
      setUsers(data.users)
    } catch (error) {
      console.log(error);
    }
  }
  
  useEffect(() => {
    getUsers()
  }, [])
  
  return (
    <>
        <h1>Users</h1>
        <div className="container">
          {users ? 
            <div className="box">
              {users.map((user) => (
                <Link to={`/users/${user.id}`} className="item" key={user.id}>
                    <img src={user.image} alt="" />
                    <h2>{user.firstName} - {user.lastName}</h2>
                    <h2>Age: {user.age}</h2>
                </Link>
              ))}
            </div>
            : <Loader/>
          }
        </div>
    </>
  )
}

export default Users