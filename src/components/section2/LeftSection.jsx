import React from 'react'
import CardSection from './CardSection'

const LeftSection = () => {
 const statsCards = [
  {
    value: "26.7%",
    description: "Expected annual growth of e-com market size",
    bgColor: "bg-blue-500",
    textColor: "text-white",
  },
  {
    value: "25%",
    description: "E-com share of the organized retail in 2020",
    bgColor: "bg-lime-400",
    textColor: "text-black",
  },
];

console.log(statsCards);

  return (
    
    
    <div className=' w-1/2 h-full px-10 py-16 '>
        <div className='justify-between'>
            <h2 className='text-black font-bold text-4xl mb-5 leading-[1.3]'>E-com market is expected <br />to exceed <span className='bg-green-300 px-2'> $300B</span> in 2027.</h2>
            <p className='text-gray-500 font-semibold text-2xl mb-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum non maiores error expedita consectetur, repudiandae magni atque vitae voluptas quibusdam.</p>
            <div className='flex items-center justify-between gap-10'>
                { statsCards.map((item)=>{
                        return <CardSection value={item.value} description={item.description} bg={item.bgColor} color={item.textColor} />
                })}
            </div>
        </div>

        
    </div>
  )
}

export default LeftSection