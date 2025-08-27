import React from 'react'
import { Link, NavLink } from 'react-router-dom';
const Common = () => {
  return (
    <div className=''>
      <p className='text-5xl font-bold text-center'>Todo List</p>
      <div className='flex gap-[13rem] mt-15'>
        <div><NavLink to="/" className={({ isActive }) =>isActive? 'text-2xl font-medium text-red-500': 'text-2xl font-medium text-gray-600'}>All</NavLink></div>
        <div><NavLink to="/Active" className={({ isActive }) =>isActive? 'text-2xl font-medium text-green-500': 'text-2xl font-medium text-gray-600'}>Active</NavLink></div>
        <div><NavLink to="/Complete" className={({ isActive }) =>isActive? 'text-2xl font-medium text-red-500': 'text-2xl font-medium text-gray-600'}>Completed</NavLink></div>
      </div>
      <hr className="border-t border-gray-400 my-3" />
    </div>
  )
}

export default Common