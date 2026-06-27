import React from 'react'
import logo from '../assets/download.png'

export default function Header() {
  return (
    <div>
        <ul className='flex justify-center gap-4 p-4'>
            <li> 
                <img src={logo} alt="profile" className=' h-8 rounded-full' />
           
            </li>
            <li className=' '>
              My Location
            </li>
            <li>
              <input value = "search for products" className='border-2 border-gray-300 rounded-md px-4 py-2 w-98' />
            </li>
            <li>
              <button className='bg-green-500 text-white px-4 py-2 rounded-md '>Search</button>
            </li>
            <li>
              <button className='bg-green-500 text-white px-4 py-2 rounded-md  '>Cart</button>
            </li>


        </ul>



    </div>
  )
}
