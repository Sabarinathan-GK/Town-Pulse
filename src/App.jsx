import './App.css'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ExploreEvents from './pages/ExploreEvents'
import SearchBar from './components/SearchBar'
import RecommendationPanel from './components/RecommendationPanel'
import MyEvents from './pages/User-details/MyEvents'
import RootLayout from './layout/RootLayout'
import MyProfile from './pages/User-details/MyProfile'
import Login from './pages/Login'
import Signup from './pages/Signup'
import EventCard from './pages/EventCard'
import { events } from './assets/Eventdetails'
import EventDetails from './pages/EventDetails'
import EventCardDetail from './components/EventCardDetail'
import { store } from './store/app'
import CategoryFilter from './components/CategoryFilter'

export const router = createBrowserRouter([
  {
    path : "/",
    element : <RootLayout />,
    children : [
      {
        path : "/",
        element : <Home />,
        index : true
      },
      {
        path : "/search",
        element : <SearchBar />
      },
      {
        path : "/browse",
        element : <ExploreEvents />
      },
      {
        path : "/myevents",
        element : <MyEvents />
      },
      {
        path : "/profile",
        element : <MyProfile />
      },
      {
        path : "/login",
        element : <Login />
      },{
        path : "/signup",
        element : <Signup />
      },
      {
        path : "/event/:id",
        element : <EventDetails />
      },
      {
        path : "/eventcards",
        element : <EventCard eventIp={events[0]} index={0} />
      },
      {
        path : "/categories",
        element : <CategoryFilter />
      }
      
    ]
  }
])



function App() {
  

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
