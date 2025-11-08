import React, { useState } from 'react'
import  {toast} from 'react-toastify'

const MainBooking = () => {
    const[name,setName]=useState("");
    const[phone,setPhone]=useState("");
    const [email,setEmail]=useState("");
    const [address,setAdress]=useState("");
    const [service,setService]=useState("");
    const [date,setDate]=useState("");
    const [time,setTime]=useState("");
    const [details,setDetails]=useState("");

    function handleFormSubmit(e){
        e.preventDefault();
        toast.success(`Thank you ${name},for booking our service,please follow up on your email for more information,,we will follow up soon`)
        setName("");
        setPhone("");
        setEmail("");
        setAdress("");
        setService("")
        setTime("");
        setDate("")
        setDetails("")


    }
    return (
        <div className=' pt-30 max-md:pt-15 w-full min-h-screen bg-gray-200'>
            <h3 className='max-md:text-2xl
            text-center text-[#333] text-5xl font-semibold'>Book Your Service</h3>
            <div className='flex flex-col py-5 px-7 max-md:w-89   gap-1.5 mt-5 shadow-lg rounded-lg pt-4 bg-white max-w-3xl m-auto'>
                <form onSubmit={handleFormSubmit} className='flex  w-full flex-col max-md:gap-8 gap-5'>
                    <div className='flex max-md:flex-col gap-3.5 max-md:gap-5  justify-between'>
                        <div>
                            <label className='text-indigo-400 font-bold text-1xl pr-2' htmlFor="name">Full Name *</label>
                            <input onChange={(e)=>{setName(e.target.value)}} type="text" value={name} className='w-full outline-none py-2 rounded-lg px-5 border border-gray-400 text-sm font-semibold focus:border-indigo-400' id='name' placeholder='Enter your full name' name='name' required />
                        </div>

                        <div>
                            <label className='text-indigo-400 font-bold text-1xl pr-2' htmlFor="phone">Phone Number *</label>
                            <input onChange={(e)=>{setPhone(e.target.value)}} type="tel" value={phone}  className='w-full outline-none py-2 rounded-lg px-5 border border-gray-400 text-sm font-semibold focus:border-indigo-400' id='phone' placeholder='(123) 456-789' name='phone' required />
                        </div>
                    </div>

                    <div>
                        <label className='text-indigo-400 font-bold text-1xl pr-2' htmlFor="email">Email Address *</label>
                        <input onChange={(e)=>{setEmail(e.target.value)}} type="email" value={email}  className='w-full outline-none py-2 rounded-lg px-5 border border-gray-400 text-sm font-semibold focus:border-indigo-400' id='email' placeholder='your.email@exaple.com' name='email' required />
                    </div>
                    <div>
                        <label className='text-indigo-400 font-bold text-1xl pr-2' htmlFor="address">Service Address *</label>
                        <input onChange={(e)=>{setAdress(e.target.value)}} type="text" value={address}  className='w-full outline-none py-2 rounded-lg px-5 border border-gray-400 text-sm font-semibold focus:border-indigo-400' placeholder='123 Main Street,City,State ZIP' />
                    </div>
                    <div>
                        <label className='text-indigo-400 font-bold text-1xl pr-2' htmlFor="service">Select Service *</label>
                        <select onChange={(e)=>{setService(e.target.value)}} value={service}  className='w-full outline-none py-2 rounded-lg px-5 border border-gray-400 text-sm font-semibold focus:border-indigo-400' name="service" id="sevice">
                            <option value="">Choose a service</option>
                            <option value="pipe repair">pipe repair</option>
                            <option value="Drain Cleaning">Drain Cleaning</option>
                            <option value="Water Heater Installation">Water Heater Installation</option>
                            <option value="Fixture Installation">Fixture Installation</option>
                            <option value="Leak Detection">Leak Detection</option>
                            <option value="Other">Other</option>

                        </select>

                    </div>
                    <div>
                        <div className='flex max-md:flex-col max-md:gap-3.5 justify-between'>
                            <div>
                                   <label className='text-indigo-400 font-bold text-1xl pr-2'  htmlFor="date">Preferred Date *</label>
                            <input onChange={(e)=>{setDate(e.target.value)}} type="date" value={date}  className='w-full outline-none py-2 rounded-lg px-5 border border-gray-400 text-sm font-semibold focus:border-indigo-400' id='date' placeholder='mm/dd/yy' name='date' required />

                            </div>

                         

                                <div>
                            <label className='text-indigo-400 font-bold text-1xl pr-2' htmlFor="time">Preferred Time *</label>
                            <input onChange={(e)=>{setTime(e.target.value)}} type="time"  value={time} className='w-full outline-none py-2 rounded-lg px-5 border border-gray-400 text-sm font-semibold focus:border-indigo-400' id='time' placeholder='--:--:---' name='time' required />


                        </div>

                        </div>
                    
                    </div>
                    <div>
                        <label className='text-indigo-400 font-bold text-1xl pr-2' htmlFor="details">Additional Details</label>
                        <textarea onChange={(e)=>{setDetails(e.target.value)}}  value={details}  className='w-full outline-none py-2 rounded-lg px-5 border border-gray-400 text-sm font-semibold focus:border-indigo-400' name="details" id="details" placeholder='Please describe your addditional plumbing issue or any special requirement' rows={5}></textarea>
                    </div>
                    <button type='submit' className='bg-linear-to-l from-blue-400 to-purple-500 py-3.5 text-white font-semibold rounded-full cursor-pointer max-md:py-2 max-md:text-small max-md:px-1.5 group-hover:bg-indigo-400 text-2xl'>Submit Booking Request</button>

                </form>
            </div>
        </div>

    )
}


export default MainBooking