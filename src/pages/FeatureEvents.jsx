import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { events } from '../assets/Eventdetails'

export const FeatureEventCards = (props) => {
  const navigate = useNavigate()
  const isUserLoggedIn = useSelector((state) => state.auth.isUserLoggedIn)

  const handleCardClick = () => {
    navigate(isUserLoggedIn ? `/event/${props.eventIp.id}` : "/login")
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: false,
    });
  };
  return (
    <div className="w-full cursor-pointer overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl" key={props.index} onClick={handleCardClick} role="button" tabIndex="0" onKeyDown={(event) => event.key === "Enter" && handleCardClick()}>
      <div className="flex flex-col">
        <div>
          {/* Banner */}
          <img
            src={props.eventIp.bannerImage}
            alt={props.eventIp.eventIpName}
            className="h-56 w-full object-cover sm:h-64 lg:h-52"
          />
        </div>

        {/* Body */}
        <div className="min-w-0 p-4 sm:p-5 lg:p-6">

          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            {/* Category */}
            <span className="rounded-full bg-purple-100 px-4 py-1 text-sm font-medium text-purple-600">
              {props.eventIp.category}
            </span>

            {/* featured */}
            {(props.eventIp.featured) ? <span className="w-max-7xl rounded-full bg-red-500 px-4 py-1 text-sm font-medium text-white">featured</span> : ""}

          </div>

          {/* Title */}
          <h2 className="mt-4 break-words text-2xl font-bold text-slate-900 sm:text-3xl">
            {props.eventIp.eventName}
          </h2>

          {/* Date */}
          <div className="mt-5 flex items-center gap-3 text-gray-600">
            {/* <FiCalendar className="text-xl" /> */}
            <span>
              {formatDate(props.eventIp.dateTime)} • {formatTime(props.eventIp.dateTime)}
            </span>
          </div>

          {/* Location */}
          <div className="mt-3 flex items-center gap-3 text-gray-600">
            {/* <FiMapPin className="text-xl" /> */}
            <span>{props.eventIp.location}</span>
          </div>

          {/* Price */}
          <div className="mt-3 flex items-center gap-3">
            {/* <FiDollarSign className="text-xl text-gray-600" /> */}

            <span className="font-semibold text-black">
              {props.eventIp.price === 0 ? "Free" : `₹${props.eventIp.price}`}
            </span>
          </div>

          <hr className="my-4 sm:my-6" />

          {/* Interested */}
          <p className="text-gray-500">
            {props.eventIp.interestedPeopleCount.toLocaleString()} people interested
          </p>
        </div>
      </div>
    </div>
  );
}




function FeatureEvents() {
  return (
    <div className='flex flex-col items-center px-4 pb-8 sm:px-6 sm:pb-12 lg:px-8'>
      <h1 className="className='m-5 p-10 text-center text-xl font-semibold sm:text-5xl">Feature Events</h1>
      <div className='grid w-full max-w-7xl grid-cols-1 gap-5 px-4 sm:grid-cols-2 sm:gap-6 sm:px-6 lg:grid-cols-3 lg:px-8'>
        {
          events.map((eventInput, index) => {
            if (eventInput.featured) {
              return <FeatureEventCards eventIp={eventInput} index={index} />
            }
          })
        }
      </div>
    </div>
  )
}

export default FeatureEvents