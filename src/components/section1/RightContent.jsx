import React from 'react'
import Card from './Card'

const RightContent = (props) => {
    
    
  return (
    <div id='right' className='h-full overflow-x-auto flex flex-nowrap gap-8 w-2/3  '>
        { props.users.map((item , index)=>{
            return <Card key={index} img={item.img} intro={item.intro} tag={item.tag} num={item.id}/>
        })}
    </div>
  )
}

export default RightContent