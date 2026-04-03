import React, { useEffect, useState } from 'react'
import { Link, useParams } from "react-router-dom"

const SingleUser = () => {

    let { id } = useParams()
    const [user, setUser] = useState(null)

    const getUser = async () => {
        try {
            let res = await fetch(`https://dummyjson.com/users/${id}`)
            let data = await res.json()
            setUser(data)
        } catch (error) {
            console.log(error);
        }
    }
    
    useEffect(() => {
        getUser()
    }, [])



    return (
        <>
            <h1>Страница пользователя - {id}</h1>
            {user && 
                <div className="item">
                    <img src={user.image} alt="" />
                    <h2>UserName: {user.username}</h2>
                    <h2>Age: {user.age}</h2>
                    <h2>City: {user.address.city}</h2>
                    <Link to="/users">Назад</Link>
                </div> 
            }
        </>
    )
}

export default SingleUser