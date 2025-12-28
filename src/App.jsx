import React from 'react'
import './index.css'
import Section1 from './components/section1/section1'
import Section2 from './components/section2/section2'
import Header from './components/section1/header'
export const App = () => {
  const users = [
    {
      id:1,
      img : "https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D" ,
      intro :"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Minima, eveniet quo ipsa laboriosam magnam sequi? ",
      tag :"Satisfied"
    },
    {
      id:2,
      img : "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D" ,
      intro :"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Minima, eveniet quo ipsa laboriosam magnam sequi? ",
      tag :"Underserved"
    },
    {
      id:3,
      img : "https://media.istockphoto.com/id/1500828257/photo/portrait-of-young-confident-indian-teenager-boy-wearing-suit-holding-laptop-in-hand-looking.webp?a=1&b=1&s=612x612&w=0&k=20&c=wxHC4HGaq8ayWA194YoZ2FXOSF5uZmLCiscAmByPNfw=" ,
      intro :"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Minima, eveniet quo ipsa laboriosam magnam sequi? ",
      tag :"Underbanked"
    },
    {
      id:4,
      img : "https://media.istockphoto.com/id/183357600/photo/male-business-professional.jpg?s=612x612&w=0&k=20&c=H1Dr1PqqB90LuuB4o7-rB_a1Fm8NApNSdQcvWujBgPI=" ,
      intro :"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Minima, eveniet quo ipsa laboriosam magnam sequi? ",
      tag :"Underbanked"
    },
    {
      id:5,
      img : "https://images.unsplash.com/photo-1614786269829-d24616faf56d?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" ,
      intro :"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Minima, eveniet quo ipsa laboriosam magnam sequi? ",
      tag :"Underbanked"
    }
  ]
  return (
    <div>
    <Header />
     <Section1 users={users}/>
     <Section2 /> 
    </div>
  )
}

export default App