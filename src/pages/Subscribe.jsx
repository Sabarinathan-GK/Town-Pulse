import React from 'react'
import '../css/EventDiscovery.css'

function Subscribe() {
  return (
    <div className='m-10'>
      <div className='flex flex-col mx-50 p-10 items-center rounded-xl event-discovery'>
        <h1 className="text-5xl my-5">Never Miss Out on Local Events</h1>
        <h1 className="text-lg my-5">Get Personalized recommendations delivered to your inbox</h1>
        <div className="input-group rounded-xl border">
          <input type="mail" id='sub-mail' className='outline-none px-5' placeholder='Enter your email' />
          <button className='bg-neutral-100 text-blue text-bold rounded-xl p-3'>Subscirbe</button>
        </div>
      </div>
    </div>
  )
}

export default Subscribe