import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Users from "./pages/Users"
import Products from "./pages/Products"
import NotFound from "./pages/NotFound"
import SingleUser from "./pages/SingleUser"
import SinglePost from "./pages/SinglePost"
import SingleTodo from "./pages/SingleTodo"



function App() {


  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/todos/:id" element={<SingleTodo/>}/>
        <Route path="/users" element={<Users/>}/>
        <Route path="/users/:id" element={<SingleUser/>}/>
        <Route path="/products" element={<Products/>}/>
        <Route path="/posts/:id" element={<SinglePost/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </>
  )
}

export default App
