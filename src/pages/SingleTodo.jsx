import React, { useEffect, useState } from 'react'
import { Link, useParams } from "react-router-dom"


const SingleTodo = () => {
    let { id } = useParams()
    const [todo, setTodos] = useState(null)

    const getTodos = async () => {
        try {
            let res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
            let data = await res.json()
            setTodos(data)
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getTodos()
    }, [])



    return (
        <>
            <h1>Todo- {id}</h1>
            {todo &&
                <div className="item">
                    <h2>{todo.id}</h2>
                    <h2>Title: {todo.title}</h2>
                    <Link to="/">Назад</Link>
                </div>
            }
        </>
    )
}

export default SingleTodo