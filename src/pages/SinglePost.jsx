import React, { useEffect, useState } from 'react'
import { Link, useParams } from "react-router-dom"

const SinglePost = () => {
    
        let { id } = useParams()
        const [post, setPost] = useState(null)
    
        const getPost = async () => {
            try {
                let res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
                let data = await res.json()
                setPost(data)
            } catch (error) {
                console.log(error);
            }
        }
        
        useEffect(() => {
            getPost()
        }, [])
  return (
    <>

                <h1>Post - {id}</h1>
                {post && 
                    <div className="item">
                        <h2>Title: {post.title}</h2>
                        <h2>{post.body}</h2>
                        <Link to="/products">Назад</Link>
                    </div> 
                }
    </>
  )
}

export default SinglePost