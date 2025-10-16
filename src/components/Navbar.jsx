import React from 'react'
import image1 from "../assets/react.svg"


const Navbar = () => {
    return (
        <div className="flex justify-start items-center gap-150 bg-gray-100 px-6 py-3 shadow">
            <img
                src={image1}
                alt="React Logo"
                className="w-10 h-10 object-contain mr-3"
            />
            <h1 className="text-6xl font-bold text-blue-600">
                React Tutorials
            </h1>
        </div>



    )
}

export default Navbar
