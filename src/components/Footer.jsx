import { Facebook, FacebookIcon, Instagram, Twitter } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div className='bg-indigo-600 w-full min-h-5/6 mt-10'>
      <div className='grid grid-cols-4  lg:grid-cols-4 max-md:grid-cols-1  max-md:gap-4 max-md:pl-3.5 py-23 gap-2.5 text-white'>
        <div className='flex flex-col px-5'>
          <h3 className='font-semibold text-2xl mb-2'>About One Drop Plumbers</h3>
          <p className='text-sm'>Your trusted plumbing partner for over 15 years. We provide reliable, professional plumbing services with a commitment to quality and customer satisfaction.</p>

        </div>
        <div>
          <h3 className='font-semibold text-2xl mb-2'>Quick Links</h3>
          <div className='flex flex-col'>
            <Link className='mb-1.5'>Home</Link>
            <Link className='mb-1.5'>Services</Link>
            <Link className='mb-1.5'>Gallery</Link>
            <Link className='mb-1.5'>Reviews</Link>
            <Link className='mb-1.5'>Book Now</Link>

          </div>

        </div>
        <div>
          <h3 className='font-semibold text-2xl mb-2'>Our Services</h3>
          <div>
            <p className='mb-1.5'>Pipe Repair</p>
            <p className='mb-1.5'>Drain Cleaning</p>
            <p className='mb-1.5'>Water Heater Installation</p>
            <p className='mb-1.5'>Emergency Plumbing</p>
            <p className='mb-1.5'>Leak Detection</p>
            <p className='mb-1.5'>Leak Detection</p>
            <p className='mb-1.5'>Leak Detection</p>
          </div>

        </div>
        <div>
          <h3 className='font-semibold text-2xl mb-2'>Connect With Us</h3>
          <div className='flex flex-col gap-2.5'>
            <span className='flex gap-1.5'>
              <Facebook />
              <a href="">Facebook</a>
            </span>
            <span className='flex gap-1.5'>
              <Twitter />
              <a href="">Twitter</a>

            </span>

            <span className='flex gap-1.5'>
              <Instagram />
              <a href="">Instagram</a>

            </span>

          </div>
          <div className='mt-2.5'>
            <h3 className='font-semibold text-2xl mb-2'>Emergency Line:</h3>
            <a href="tel:+254114895068">0114895068</a>
          </div>

        </div>

      </div>
      <hr className='w-full border border-gray-400' />
      <div className='pt-4 text-center'>
        <h3 className='text-white font-semibold'>&copy; 2025 One Drop Plumbers. All rights reserved. | Licensed & Insured | Privacy Policy | Terms of Service</h3>

      </div>



    </div>
  )
}

export default Footer