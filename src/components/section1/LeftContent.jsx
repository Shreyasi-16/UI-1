import React from 'react'
import { MoveUpRight } from 'lucide-react';
const LeftContent = () => {
  return (
    <div className='h-full w-1/3 flex flex-col justify-between px-10 py-4'>
        <div >
            <h3 className='text-4xl font-bold mb-2 leading-[1.2]'><span>Prospective</span> <br /><span className='text-gray-500'>customer </span><br /> <span>Segmentation</span></h3>
            <p className='text-2xl  py-6 font-medium my-2 text-gray-400'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat temporibus dolore unde rem quibusdam? Voluptate nisi corrupti pariatur adipisci nesciunt.</p>
        </div>

        <div className='mb-10 ' ><MoveUpRight size={40} strokeWidth={2.75} /></div>
    </div>
  )
}

export default LeftContent