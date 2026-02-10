import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  console.log(props.user);
  
  return (
    <div id='right' className='h-full w-2/3 p-5 flex flex-nowrap gap-10 overflow-x-auto '>
      {props.user.map(function(elem,idx){
        return <RightCard key={idx} id={idx} color={elem.color} img={elem.img} tag={elem.tag} />
      })}
    </div>
  )
}

export default RightContent
