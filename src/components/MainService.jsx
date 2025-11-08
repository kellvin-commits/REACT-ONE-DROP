import React from 'react'

const MainService = () => {
  return (
    <div>
        <div className='mt-18 w-full h-auto'>
            <h1 className='text-2xl font-semibold text-center'>Subscribe To Our NewsLetter</h1>
            <div className='flex justify-around gap-2 mt-8'>

            
            
            <div>
                <form className='flex justify-around gap-2 mt-5' action="">
                    <input className='outline-none border w-full border-gray-400 py-3 px-9 text-sm font-extralight rounded-lg ' type="email" id='email' placeholder='Enter You Email' required />

                       <button type='submit' className='bg-indigo-500 text-white font-semibold text-sm py-3 px-9 rounded-lg cursor-pointer transition hover:bg-indigo-400'>Subscribe</button>

                </form>
            </div>
      
        </div>   
        </div>
    </div>
  )
}

export default MainService