import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Footer() {
    const isUserLoggedIn = useSelector((state) => state.auth.isUserLoggedIn)

    return (
        <div className="w-full">
            <footer className='bg-slate-900 px-5 py-8 text-white sm:px-8 sm:py-10 lg:px-12'>
                <div className={`mx-auto grid max-w-7xl gap-8 sm:gap-10 ${isUserLoggedIn ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2'}`}>
                    <div>
                        <h1 className='my-2 text-3xl font-bold sm:text-4xl'>Town Pulse</h1>
                        <p className='max-w-xs text-sm leading-6 text-gray-400 sm:text-base'>Discover amazing local events and connect with your community.</p>
                    </div>
                    {isUserLoggedIn && <div>
                        <h3 className='text-lg font-semibold sm:text-xl'>Discover</h3>
                        <ul className='my-3 space-y-2 text-sm text-gray-400 sm:text-base'>
                            <li><Link to='/browse' className='transition hover:text-white'>Browse Events</Link></li>
                            <li><Link to='/browse' className='transition hover:text-white'>Map View</Link></li>
                            <li><Link to='/browse' className='transition hover:text-white'>Categories</Link></li>
                        </ul>
                    </div>}
                    {isUserLoggedIn && <div>
                        <h3 className='text-lg font-semibold sm:text-xl'>Account</h3>
                        <ul className='my-3 space-y-2 text-sm text-gray-400 sm:text-base'>
                            <li><Link to='/profile' className='transition hover:text-white'>My Profile</Link></li>
                            <li><Link to='/myevents' className='transition hover:text-white'>My Tickets</Link></li>
                            <li><Link to='/profile' className='transition hover:text-white'>Settings</Link></li>
                        </ul>
                    </div>}
                    <div>
                        <h3 className='my-2 text-lg font-semibold sm:text-xl'>Connect</h3>
                        <ul className="flex items-center gap-3">
                            <li><svg class="h-5 w-5 text-gray-300 transition hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                <path fill="currentColor" fill-rule="evenodd" d="M3 8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8Zm5-3a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm7.597 2.214a1 1 0 0 1 1-1h.01a1 1 0 1 1 0 2h-.01a1 1 0 0 1-1-1ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-5 3a5 5 0 1 1 10 0 5 5 0 0 1-10 0Z" clip-rule="evenodd" />
                            </svg>
                            </li>
                            <li><svg class="h-5 w-5 text-gray-300 transition hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                <path fill-rule="evenodd" d="M13.135 6H15V3h-1.865a4.147 4.147 0 0 0-4.142 4.142V9H7v3h2v9.938h3V12h2.021l.592-3H12V6.591A.6.6 0 0 1 12.592 6h.543Z" clip-rule="evenodd" />
                            </svg>
                            </li>
                            <li><svg class="h-5 w-5 text-gray-300 transition hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                <path fill-rule="evenodd" d="M22 5.892a8.178 8.178 0 0 1-2.355.635 4.074 4.074 0 0 0 1.8-2.235 8.343 8.343 0 0 1-2.605.981A4.13 4.13 0 0 0 15.85 4a4.068 4.068 0 0 0-4.1 4.038c0 .31.035.618.105.919A11.705 11.705 0 0 1 3.4 4.734a4.006 4.006 0 0 0 1.268 5.392 4.165 4.165 0 0 1-1.859-.5v.05A4.057 4.057 0 0 0 6.1 13.635a4.192 4.192 0 0 1-1.856.07 4.108 4.108 0 0 0 3.831 2.807A8.36 8.36 0 0 1 2 18.184 11.732 11.732 0 0 0 8.291 20 11.502 11.502 0 0 0 19.964 8.5c0-.177 0-.349-.012-.523A8.143 8.143 0 0 0 22 5.892Z" clip-rule="evenodd" />
                            </svg>
                            </li>
                            <li><svg class="h-5 w-5 text-gray-300 transition hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16v-5.5A3.5 3.5 0 0 0 7.5 7m3.5 9H4v-5.5A3.5 3.5 0 0 1 7.5 7m3.5 9v4M7.5 7H14m0 0V4h2.5M14 7v3m-3.5 6H20v-6a3 3 0 0 0-3-3m-2 9v4m-8-6.5h1" />
                            </svg>
                            </li>
                        </ul>
                    </div>
                </div>
                <hr className='my-5' />
                <h5 className='text-center text-gray-300'>&copy; 2026 TownPulse. All rights reserved.</h5>
            </footer>
        </div>
    )
}

export default Footer