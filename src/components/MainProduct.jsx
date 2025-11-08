import React from 'react'
import { ServiceData } from '../assets/assets'
import { ArrowBigRight } from 'lucide-react'

const MainProduct = () => {
    return (
        <div className='bg-gray-300 pt-5 mt-35 min-h-screen w-[99] m-auto max-md:mt-16  '>
            <h3 className='font-semibold text-center text-3xl max-md:text-2xl'>Order Your Product Now</h3>
            <div className=' grid mt-5 grid-cols-3 max-sm:grid-cols-1  max-md:grid-cols-2 lg:grid-cols-4 gap-2 p- '>
                {
                    ServiceData.map(data =>
                        <div className=' group relative p-3.5 bg-white shadow-lg  rounded-xl' key={data.id}>
                            <img className='w-full h-80 object-contain transition hover:scale-105 rounded-lg shadow-lg' src={data.image} alt={data.name} />
                            <p className='mt-3 font-semibold mb-2 '>{data.name}</p>
                            <span className='font-extrabold text-right'>Ksh {data.price.toFixed(2)}</span>
                            <a onClick={(e)=>{window.open(`https://wa.me://+254114895068//text="Hey one drop,can I get  ${data.image}, ${data.name}  with the price ksh${data.price}"`),e.preventDefault()}} className=' mt-3 flex gap-1.5 bg-green-400 text-center py-2 px-5 cursor-pointer rounded-lg font-semibold text-sm transition hover:bg-green-300' href="">Order Via Whatsapp <ArrowBigRight className='text-white' /> </a>


                        </div>


                    )
                }


            </div>
        </div>
    )
}

export default MainProduct