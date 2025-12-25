import React from 'react'
import { Link } from 'react-router-dom'

const navbar = () => {
  return (
    <div className='bg-green-300 flex justify-between px-20 py-5'>
        <h1 className='text-2xl font-extrabold cursor-pointer'>Dipu Adhikari</h1>
        <div className='flex gap-20'>
            <Link className='text-xl font-bold  hover:underline  p-1 px-5' to='/'>Home</Link>
            <Link className='text-xl font-bold  hover:underline  p-1 px-5' to='/contact'>Contact</Link>
            <Link className='text-xl font-bold  hover:underline  p-1 px-5' to='/aboutus'>About US</Link>
        </div>
    </div>
  )
}

export default navbar