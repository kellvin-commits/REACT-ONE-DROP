import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import HomeService from '../components/HomeService'
import MainService from '../components/MainService'
import Service from '../components/Service'

const Home = () => {
  return (
    <>
       <div className='Home'>
        <Navbar/>
        <Hero/>
        <HomeService/>
        <Service/>
        <MainService/>
    </div>
    </>
 
  )
}

export default Home