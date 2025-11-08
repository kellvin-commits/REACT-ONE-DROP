import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { MenuIcon } from 'lucide-react'


const Navbar = () => {

    const Navigate = useNavigate();
    const Location = useLocation();
    const [toggle, setToggle] = useState(true);
    return (
        <>


            <div className={`
    flex items-center max-md:justify-center md:p-3.5  max-md:gap-3.5 justify-between w-full fixed top-0 left-0 z-100 shadow-lg bg-white flex-wrap 
    max-md:top-0 max-md:bottom-0 max-md:flex-col max-md:z-100000 max-md:shadow-lg max-md:overflow-y-hidden transition-[width] ${toggle ? 'max-md:w-0' : 'max-md:w-full'}
'}
    `

            } >
                <MenuIcon onClick={() => setToggle(!toggle)} className='md:hidden max-md:block' style={{
                    position: 'fixed',
                    top: '10px',
                    right: '10px',
                    backgroundColor: '#fff',
                    color: 'red',
                    cursor: 'pointer',
                    fontWeight: '900',
                    zIndex: '1000000'

                }} />


                <div className='flex pt-2.5 mt-1  items-center space-x-1'>
                    <img onClick={() => {Navigate('/'),window.scrollTo(0,0)}} className='w-10 rounded-full   md:w-14 max-md:fixed max-md:top-0 max-md:w-10 max-md:h-10 max-md:rounded-full max-md:left-1.5 cursor-pointer' src={assets.mainLogo} alt="Logo" />
                    <h4 className='text-2xl font-bold text-blue-800'>One Drop Plumbers</h4>

                </div>

                <ul className='flex max-md:mt-0 max-md:flex-col gap-9'>
                    <Link onClick={() => {setToggle(!toggle),window.scrollTo(0,0)}} className='font-medium relative transition-all cursor-pointer' to={'/'}>Home</Link>
                    <Link onClick={() => {setToggle(!toggle),window.scrollTo(0,0)}} className='font-medium  transition-all cursor-pointer' to={'/services'}>Services</Link>
                    <Link onClick={() => {setToggle(!toggle),window.scrollTo(0,0)}} className='font-medium  transition-all cursor-pointer' to={'/gallery'}>Gallery</Link>
                    <Link onClick={() => {setToggle(!toggle),window.scrollTo(0,0)}} className='font-medium  transition-all cursor-pointer' to={'/reviews'}>Reviews</Link>
                      <Link onClick={() => {setToggle(!toggle),window.scrollTo(0,0)}} className='font-medium  transition-all cursor-pointer' to={'/products'}>Products</Link>
                        <Link onClick={() => {setToggle(!toggle),window.scrollTo(0,0)}} className='font-medium  transition-all cursor-pointer' to={'/videos'}>Videos</Link>
                    <Link onClick={() => {setToggle(!toggle),window.scrollTo(0,0)}} className='font-medium  transition-all cursor-pointer' to={'/contact'}>Contact</Link>
                </ul>
                {
                    !Location.pathname.includes('/booking') &&
                    <button onClick={() => Navigate('/booking')} className='bg-indigo-600 py-3 max-md:hidden px-5 rounded-full text-white font-extrabold cursor-pointer hover:bg-indigo-400'>
                        Book Now
                    </button>
                }

            </div>
        </>
    )
}

export default Navbar