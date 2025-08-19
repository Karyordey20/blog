import React, {lazy, Suspense} from 'react'
import {Routes, Route} from 'react-router-dom'
import Navbar from "./components/Navbar"
import './index.css';
import './App.css'

// console.log(Router)
// importing the pages using the lazy 
// const Navbar = lazy(() => import("./components/Navbar"))
const Home = lazy(() => import ("./pages/Home"))
const About = lazy(() => import ("./pages/About"))
const Interview = lazy(() => import ("./pages/Interview"))
const Product = lazy(() => import ("./pages/Product"))
const Resources = lazy(() => import ("./pages/Resources"))

// rendering the pages
function App() {
    return(
      <div className = "bg-white-500 h-screen">
      <Suspense fallback = {<div className=' h-screen items-center text-xl bg-green-900'>Loading...</div>}>
      <Navbar/>
         <Routes>
            <Route path = "/" element = {<Home/>}/>
            <Route path = "/about" element = {<About/>}/>
            <Route path = "/interview" element = {<Interview/>}/>
            <Route path = "/product" element = {<Product/>}/>
            <Route path = "/resources" element = {<Resources/>}/>
         </Routes>
      
      </Suspense>
      </div>
    )

}

export default App;
