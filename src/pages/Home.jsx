import React, { useEffect, useState } from 'react'
import Loader from "../components/Loader"
import { Link } from "react-router-dom"

const Home = () => {
  const [todos, setTodos] = useState(null)
  const getTodos = async () => {
    try {
      let res = await fetch('https://jsonplaceholder.typicode.com/todos')
      let data = await res.json()
      setTodos(data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getTodos()
  }, [])

  return (
    <>
      <h1>Todos</h1>
      <div className="container">
        {todos
          ?
          <div className="box">
            {todos.map((todo) => (
              <Link to={`/todos/${todo.id}`} className="item" key={todo.id}>
                <h2>id:{todo.id}</h2>
                <h2>Title: {todo.title} </h2>
              </Link>
            ))}
          </div>
          : <Loader />
        }

      </div>


    </>
  )
}

export default Home