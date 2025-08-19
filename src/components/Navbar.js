import React, {useState}from "react"
import { Menu, X } from "lucide-react"
// import { useState } from "react"
import {Link} from "react-router-dom"

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    return(
        <nav className = 
        "  flex bg-slate-500 -ml-0 flex-col w-full py-3 items-left  md:items-center lg:flex-row rounded-b-3xl"
        >
            <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 rounded-md focus:outline-none">
                 {isOpen ? <X size={28}/>: <Menu size={28}/>}
            </button>
            <ul className =
             "hidden fixed z-30 bg-slate-300 bg-wheat-500 w-full h-[80px] items-center text-center lg:gap-5 lg:flex top-0 mb-10 rigth-0 lg:px-5 lg:pr-7">
                <li className = 
                "flex flex-col gap-8 w-full  align-bottom justify-end font-semibold text-left px-8 lg:flex-row lg:w-full"
                >
                    <Link to = "/" className = 'focus:outline-none text-sm md:text-md lg:text-xl lg:hover:text-white  lg:underline'>Home</Link>
                    <Link to = "/product" className="lg:text-xl  lg:hover:text-white">Product</Link>
                    <Link to = "/interview" className="lg:text-xl lg:hover:text-white" >Interview</Link>
                    <Link to = "/resources" className="lg:text-xl  lg:hover:text-white" >Resources</Link>
                    <Link to = "/about" className=" lg:text-xl lg:hover:text-white">About</Link>
                </li>
                <button className ="lg:flex w-[150px] h-8 bg-blue-200 text-blue-700 text-[1rem] px-3 py- 2 items-center justify-left ml-5 rounded-xl font-bold hover:text-white">
                    Get started
                </button>
            </ul>

            {/* mobile and tblet screen */}
            {isOpen && (
                    
                <ul className =
                "lg:hidden bg-slate-500 left-0 top-14 right-0 w-fll text-center gap-2 flex flex-col md:items-center md:justify-center">
                    
                    <li className = 
                    "flex flex-col gap-3 w-full align-bottom justify-end font-semibold text-left px-8 md:text-center lg:flex-row lg:w-full lg:gap-5"
                >
                    <Link to = "/" className = 'text-sm md:text-md lg:text-xl lg:hover:text-white lg:p-5 lg:underline'>Home</Link>
                    <Link to = "/product" className="text-sm md:text-md lg:text-xl lg:p-5 lg:hover:text-white">Product</Link>
                    <Link to = "/interview" className="text-sm md:text-md lg:text-xl lg:p-5 lg:hover:text-white" >Interview</Link>
                    <Link to = "/resources" className="text-sm md:text-md lg:text-xl lg:p-5 lg:hover:text-white" >Resources</Link>
                    <Link to = "/about" className=" text-sm md:text-md lg:p-5 lg:text-xl lg:hover:text-white">About</Link>
                </li>
                 <button className ="
                    w-[120px] h-8 bg-blue-200 text-blue-700 text-[1rem] px-3 py- 2 flex items-center justify-left md:justify-center ml-5 rounded-xl font-bold hover:text-white
                    
                    ">
                        Get started
                </button>
            </ul>
           
            )}
        </nav>
    )
}
export default Navbar