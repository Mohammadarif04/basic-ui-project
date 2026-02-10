import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1content = (props) => {
  return (
    <div className='pb-16 pt-6 flex items-center gap-10 py-10 px-10 h-[90vh]  '>
      <LeftContent/>
      <RightContent user={props.user} />
    </div>
  )
}

export default Page1content
