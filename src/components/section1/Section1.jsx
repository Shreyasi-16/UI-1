import React from 'react'
import Header from './header'
import Center from './Center'
const Section1 = (props) => {
  return (
    <div className=' h-screen w-full'>
        
        <Center users={props.users}/>
    </div>
  )
}

export default Section1