import React from 'react'
import RightSection from './RightSection'
import LeftSection from './LeftSection'
import Footer from './Footer'


const Section2 = () => {
  return (
    <div>
      <div className='flex items-center justify-between gap-10 h-screen w-full  px-6 py-10'>
      <LeftSection/>
      <RightSection/>
    </div>
    <Footer />
    </div>
  )
}

export default Section2