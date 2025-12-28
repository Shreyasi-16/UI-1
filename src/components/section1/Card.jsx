import React from 'react'
import { MoveRight } from 'lucide-react';
const Card = (props) => {
  return (
    <div className='shrink-0 h-full w-70 overflow-hidden relative rounded-4xl'>
      <img  className='h-full w-full object-cover' src={props.img} alt="" />
      <div className='absolute top-0 left-0 h-full w-full p-6 font-medium flex flex-col justify-between'>
        <h2 className='bg-white h-10 w-10 rounded-full flex justify-center items-center'>{props.num}</h2>
        <p className='text-xl leading-[1.5] text-gray-200 mt-25'>{props.intro}</p>
        <div className='flex justify-between'>
          <button className='bg-blue-900 px-6 py-2 rounded-3xl text-white'>{props.tag}</button>
          <button className='bg-blue-900 px-2 py-2 rounded-full'><MoveRight color='white' strokeWidth={2.5} /></button>
        </div>
      </div>
    </div>

    
  )
}

export default Card