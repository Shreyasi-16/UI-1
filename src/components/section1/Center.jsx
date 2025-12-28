import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Center = (props) => {
  return (
    <div className='flex items-center justify-between gap-10 px-10 py-6 h-[80vh] mt-20'>
      <LeftContent/>
      <RightContent users={props.users}/>
    </div>
  )
}

export default Center