import '../css/EventDiscovery.css'

function Subscribe() {
  return (
    <div className='mx-4 my-8 sm:mx-6 sm:my-12 lg:mx-8'>
      <div className='mx-auto flex max-w-7xl flex-col items-center rounded-2xl p-5 text-white event-discovery sm:p-8 lg:p-12'>
        <h1 className="my-3 text-center text-3xl font-semibold leading-tight sm:my-4 sm:text-5xl">Never Miss Out on Local Events</h1>
        <p className="my-3 text-center text-base text-white/85 sm:my-4 sm:text-lg">Get personalized recommendations delivered to your inbox</p>
        <div className="input-group flex w-full max-w-2xl flex-col gap-2 rounded-xl border border-white/30 bg-white/10 p-2 sm:flex-row sm:gap-0 sm:p-1">
          <input type="email" id='sub-mail' className='min-w-0 flex-1 rounded-lg px-4 py-3 text-gray-900 outline-none sm:px-5' placeholder='Enter your email' />
          <button type="button" className='rounded-lg bg-white px-5 py-3 font-semibold text-indigo-700 transition hover:bg-indigo-50 sm:ml-2'>Subscribe</button>
        </div>
      </div>
    </div>
  )
}

export default Subscribe