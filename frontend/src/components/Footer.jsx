import React from 'react'
import { assets } from '../assets/assets'


const Footer = () => {
  return (
    <div className='md:mx-10'>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
            {/*------Left section------*/}
            <div>
                <img className='mb-5 w-40' src={assets.log} alt="" />
                <p className='w-full md:w-2/3 text-gray-600 leading-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque magnam odit blanditiis ducimus sunt molestias porro. Facilis praesentium distinctio sunt est, molestias, assumenda minima debitis sed labore in neque ducimus?</p>
            </div>

            {/*------Middle section------*/}
            <div>
                <p className='text-xl font-medium mb-5'>COMPANY</p>
                <ul className='flex flex-col gap-2 text-gray-600'>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Contact</li>
                    <li>Privacy policy</li>
                </ul>
            </div>

            {/*------Right section------*/}
            <div>
                <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                <ul className='flex flex-col gap-2 text-gray-600'>
                    <li>+1-121-456-7890</li>
                    <li>sakshiku@gmail.com</li>
                </ul>
            </div>
        </div>
        {/*----Copyright Text*/}
        <div>
            <hr />
            <p className='py-5 text-sm text-center'>Copyright 2026@ Prescripto - All Right Reserved.</p>
        </div>
    </div>
  )
}

export default Footer