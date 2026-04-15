import React from 'react'
import { assets } from '../assets/assetss'

const Footer = () => {
  return (
    <div className='md:mx-10'>
       <div className='flex flex-col sm:grid sm:grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-'>
      {/* ///...... left section .....//  */}
        <div>
        <img  className='mb-5 w-40'  src={assets.vita360} alt="" />
        <p className='w-full md:w-2/3 text-gray-600 leading-6'>Delivering excellence in healthcare management through smart technology, 
            secure systems, and patient-focused services for a better medical experience.</p>
        </div>  


      {/* ///...... center section .....// */}
      <div>
        <p className='text-xl font-medium mb-3'>COMPANY</p>
        <ul className='flex flex-col gap-2 text-gray-600'>
        <li>Home</li>
        <li>About us</li>
        <li>Contact us</li>
        <li>Privacy Policy</li>
        </ul>
        </div>  

      {/* ///...... right section .....// */}
      <div>
        <p className='text-xl font-medium mb-3'>GET IN TOUCH</p>
        <ul className='flex flex-col gap-2 text-gray-600 '>
        <li>Email: info@vita360.com</li>
        <li>Phone: +1 (123) 456-7890</li>
        <li>Address: 123 Healthcare Ave, Medical City</li>
        </ul>
        </div>  
      </div>


      {/* .......copyright Text */}
      <div>
        <hr/>
        <p className='py-5 text-sm text-center'>&copy; 2024@ Vita360 - All Rights Reserved.</p>
      </div>
    </div>
  )
}

export default Footer

