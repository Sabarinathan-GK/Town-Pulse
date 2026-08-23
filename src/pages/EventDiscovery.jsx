import React from 'react'
import { Link } from 'react-router-dom'
import '../css/EventDiscovery.css'

function EventDiscovery() {
    return (
        <div className="event-discovery">
            <div className='container-fluid flex w-full max-w-7xl flex-col px-5 py-12 text-white sm:px-8 sm:py-20 lg:px-12'>
                <h5 className='font-semibold'>Smart Event Discovery</h5>
                <h1 className='text-5xl sm:text-7xl lg:text-8xl'>Discover Events That <br />Matter to You</h1>
                <h3 className='max-w-3xl text-base sm:text-lg'>Find local experiences, connect with your community, and make <br />memories</h3>
                <div className='my-3 flex flex-col gap-3 p-0 sm:flex-row sm:gap-5 sm:p-4'>
                    <div className="location flex items-center gap-4 bg-transparent outline-solid rounded px-5 py-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-geo-alt" viewBox="0 0 16 16">
                            <path d="M12.166 8.94c-.524 1.062-1.234 2.12-1.96 3.07A32 32 0 0 1 8 14.58a32 32 0 0 1-2.206-2.57c-.726-.95-1.436-2.008-1.96-3.07C3.304 7.867 3 6.862 3 6a5 5 0 0 1 10 0c0 .862-.305 1.867-.834 2.94M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10" />
                            <path d="M8 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4m0 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
                        </svg>
                        <div className='flex flex-col'>
                            <p>Location</p>
                            <h5 className='text-bold'>Chennai, TN</h5>
                        </div>
                    </div>
                    <div className='flex items-center p-5 rounded text-semibold bg-gray-100  text-blue-500'>
                        <Link to='/browse'>Explore Events</Link>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default EventDiscovery