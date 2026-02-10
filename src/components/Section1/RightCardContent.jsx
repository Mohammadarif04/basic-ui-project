import React from 'react'

const RightCardContent = (props) => {

    console.log(props.color);

  return (
    <div className='absolute top-0 left-0 h-full w-full p-6 flex flex-col justify-between'>
        <h2 className='bg-white rounded-full h-12 w-12 flex items-center justify-center text-2xl font-semibold'>{props.id + 1} </h2>
        <div>
          <p className='text-xl mb-10 text-gray-100 font-semibold'>Lorem ipsum dolor sit amet conesctetur adipisicing elitii Deserunt quam corrui enim aspernatur repellendus usa. </p>
          <div className='flex justify-between'>
              <button style={{backgroundColor:props.color}} className=' text-white rounded-full py-2 px-6 font-semibold text-lg'>{props.tag}</button>
              <button className=' text-white rounded-full py-2 px-4 font-semibold text-lg'><i className="ri-arrow-right-long-fill"></i></button>
          </div>
        </div>
      </div>
  )
}

export default RightCardContent
