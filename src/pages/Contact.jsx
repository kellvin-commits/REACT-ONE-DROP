import { Clock, LocateIcon, MailIcon, PhoneCall } from 'lucide-react'
import React from 'react'

const Contact = () => {
  return (
    <div className='mt-29 max-md:mt-17 min-h-screen w-[88%] mx-auto'>
      <h3 className='text-center text-3xl pt-4 font-semibold'>Contact Us</h3>
      <div className='pt-5 grid max-md:pt-10 grid-cols-2 max-md:grid-cols-1 gap-3 max-md:gap-9'>
      <div className='flex flex-col gap-6'>
        <div className='flex gap-5 items-center'>
          <div className='bg-gray-300 p-6 rounded-full'>
            <LocateIcon className='text-red-300' />
          </div>
          <div className='flex flex-col gap-1.5'>
            <h3 className='text-2xl font-semibold'>Our Location</h3>
            <p>123 Plumbing Avenue</p>
            <span>City Center, ST 12345</span>
          </div>

        </div>
        <div className='flex gap-5 items-center'>
          <div className='bg-gray-300 p-6 rounded-full'>
            <PhoneCall className='text-red-300' />
          </div>
          <div>
            <h3 className='text-2xl font-semibold'>Phone</h3>
            <p>+254 114 895068</p>
            <span>24/7 Emergency Line</span>
          </div>

        </div>
        <div className='flex gap-5 items-center'>
          <div className='bg-gray-300 p-6 rounded-full'>
            <MailIcon className='text-red-300' />
          </div>
          <div>
            <h3 className='text-2xl font-semibold'>Email</h3>
            <p>info@onedropplumbers.com</p>
            <span>support@onedropplumbers.com</span>
          </div>

        </div>
        <div className='flex gap-5 items-center'>
          <div className='bg-gray-300 p-6 rounded-full'>
            <Clock className='text-red-300' />
          </div>
          <div>
            <h3 className='text-2xl font-semibold'>Business Hours</h3>
            <p>Mon-Fri: 7:00 AM - 8:00 PM</p>
            <p>Sat-Sun: 8:00 AM - 6:00 PM</p>
            <span>Emergency: 24/7</span>

          </div>

        </div>


      </div>
      <div>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Incidunt numquam rerum optio vel assumenda sint, praesentium molestias reiciendis ex voluptatibus tenetur aliquam consectetur maiores eius doloremque libero nulla nihil veritatis!
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ducimus quam error distinctio ab dignissimos omnis tenetur labore aut, nulla dolorem laudantium voluptatem illum maxime eligendi sunt soluta officia eaque. Eaque.
      </div>
      </div>
    </div>
  )
}

export default Contact