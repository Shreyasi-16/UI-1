import React from 'react'

const CardSection = (props) => {
  return (
    <div className={`relative ${props.bg}  ${props.color} w-70 h-60 rounded-4xl px-6 py-10 flex flex-col`}>
        <div className="absolute -top-2 -right-2 flex h-20 w-20 items-center justify-center rounded-full bg-white text-black  text-5xl">
    ↗
  </div>
        <h3 className='mt-10  font-bold text-4xl'>{props.value}</h3>
        <p className=' font-semibold text-xl mt-4'>{props.description} </p>
    </div>
  )
}

export default CardSection