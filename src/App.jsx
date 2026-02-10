import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {

  const user = [
    {
      img:"https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro:"",
      color:"royalblue",
      tag:"Satisfied"
    },
    {
      img:"https://plus.unsplash.com/premium_photo-1661688373293-7ef36d72add3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDk3fHx8ZW58MHx8fHx8",
      intro:"",
      color:"crimson",
      tag:"Underserved"
    },
    {
      img:"https://plus.unsplash.com/premium_photo-1661638103027-50798bc8f6ce?q=80&w=2126&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro:"",
      color:"lightgreen",
      tag:"Underbanked"
    },
    {
      img:"https://images.unsplash.com/photo-1600791575280-1f7ca48b9a57?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D",
      intro:"",
      color:"pink",
      tag:"Undercear"
    },
    {
      img:"https://images.unsplash.com/photo-1638482856830-16b0e15fcf2c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro:"",
      color:"orangered",
      tag:"Coding"
    },
  ]


  return (
    <div>
      <Section1 user={user} />
      <Section2 />
    </div>
  )
}

export default App
