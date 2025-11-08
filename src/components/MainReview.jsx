import React, { useContext } from 'react'
import { ReviewData } from '../assets/assets'
import { Star } from 'lucide-react'
import GlobalContext, { GalleryContext } from '../assets/context/Context'

const MainReview = () => {
    const{name,apiUrl}=useContext(GalleryContext);
    console.log(name)
    console.log(apiUrl);

  return (
    <div className='pt-30 bg-gray-400 w-full min-h-full'>
        <h3 className='text-3xl w-full font-semibold text-center text-white mb-7'>What Our Clients Say</h3>
        <div className='grid gap-2 max-md:grid-cols-2 max-sm:grid-cols-1 grid-cols-3 w-full'>
            {
                ReviewData.map(review=>
                    <div className='bg-amber-100 relative rounded-lg   shadow-lg mb-6 flex flex-col gap-3.5   py-5 px-7 ' key={review.id}>
                        <h3 className='text-left font-semibold '>{review.name}</h3>
                        <p className='text-sm'>{review.review}</p>
                        <img  className='w-4 h-4 rounded-full absolute left-1.5' src={review.image} alt="" />
                        <span className='flex gap-1.5 items-center'>
                            
                            <Star className='fill-yellow-400 rounded-full text-black '/>
                            <Star className=' fill-yellow-400 rounded-full text-yellow '/>
                            <Star className='fill-yellow-400 rounded-full text-yellow '/>
                            <Star/>
                            <Star/>
                            
                        </span>

                    </div>
                    

                )
            }

        </div>
        <div className='w-full max-md:pt-10 min-h-[60vh] flex flex-col items-center gap-2'>
            <h3 className='text-2xl font-extrabold text-white'>Leave A Comment</h3>
            <div className='bg-white p-5 shadow-lg rounded-lg max-md:w-99 max-sm:w-full max-md:mb-14 w-2xl mx-auto'>
                <form className=' flex flex-col gap-2' action="">
                    <div className='flex justify-between'>
                        <label className='font-semibold text-sm' htmlFor="name">Full Name:</label>
                        <input className='w-full py-4 rounded-lg px-6 text-sm font-extralight outline-none border border-gray-200' type="text" id='name' placeholder='Full Name' required name='name' />
                    </div>
                    <div className='flex flex-col justify-between'>
                        <label className='font-semibold text-sm' htmlFor="comment">Comment:</label>
                        <textarea required className='w-full py-4 rounded-lg px-6 text-sm font-extralight outline-none border border-gray-200' name="comment" id="comment" rows={5}></textarea>
                    </div>
                    <button className='bg-indigo-500 transition hover:bg-indigo-400 mt-3 py-2 rounded-lg cursor-pointer tex-sm text-white font-semibold' type='submit'>Add Comment</button>
                </form>
            </div>
        </div>
    </div>
  )
}

export default MainReview