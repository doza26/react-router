import React, { useEffect, useState } from 'react'
import Loader from "../components/Loader"
import { Link } from "react-router-dom"
const Products = () => {
  const [posts, setPosts] = useState(null)

  const getPosts = async () => {
    try {
      let res = await fetch('https://jsonplaceholder.typicode.com/posts')
      let data = await res.json()
      setPosts(data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getPosts()
  }, [])

  return (
    <>
      <h1>Posts</h1>
      <div className="container">
        {posts
          ?
          <div className="box">
            {posts.map((post) => (
              <Link to={`/posts/${post.id}`} className="item" key={post.id}>
                <h2>Title: {post.title} </h2>
                <h2>{post.body}</h2>
              </Link>
            ))}
          </div>
          : <Loader />
        }

      </div>


    </>
  )
}

export default Products