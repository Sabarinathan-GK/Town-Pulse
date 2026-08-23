import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { events } from '../assets/Eventdetails';



const ThisWeekEventCard = (props) => {
  {
    const navigate = useNavigate();
    const isUserLoggedIn = useSelector((state) => state.auth.isUserLoggedIn);

    const handleCardClick = () => {
      navigate(isUserLoggedIn ? `/event/${props.event.id}` : "/login");
    };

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
        {/* Banner */}
        <img
          src={props.event.bannerImage}
          alt={props.event.eventIpName}
          className="h-56 w-full object-cover sm:h-64 lg:h-52"
        />

        {/* Body */}
        <div className="p-4 sm:p-6">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            {/* Category */}
            <span className="rounded-full bg-purple-100 px-4 py-1 text-sm font-medium text-purple-600">
              {props.event.category}
            </span>

            {/* featured */}
            {(props.event.featured) ? <span className="w-max-7xl rounded-full bg-red-500 px-4 py-1 text-sm font-medium text-white">featured</span> : ""}
          </div>

          {/* Title */}
          <h2 className="mt-4 break-words text-2xl font-bold text-slate-900 sm:text-3xl">
            {props.event.eventName}
          </h2>

          {/* Date */}
          <div className="mt-4 flex items-start gap-3 text-gray-600 sm:mt-5">
            {/* <FiCalendar className="text-xl" /> */}
            <span className="break-words">
              {formatDate(props.event.dateTime)} • {formatTime(props.event.dateTime)}
            </span>
          </div>

          {/* Location */}
          <div className="mt-3 flex items-start gap-3 text-gray-600">
            {/* <FiMapPin className="text-xl" /> */}
            <span className="break-words">{props.event.location}</span>
          </div>

          {/* Price */}
          <div className="mt-3 flex items-center gap-3">
            {/* <FiDollarSign className="text-xl text-gray-600" /> */}

            <span className="font-semibold text-black">
              {props.event.price === 0 ? "Free" : `₹${props.event.price}`}
            </span>
          </div>

          <hr className="my-4 sm:my-6" />

          {/* Interested */}
          <p className="text-gray-500">
            {props.event.interestedPeopleCount.toLocaleString()} people interested
          </p>
        </div>
      </div>
    );
  };
}

const getThisWeekEvents = (events) => {
  const today = new Date();

  // Get Monday of the current week
  const day = today.getDay(); // Sunday = 0, Monday = 1
  const diff = day === 0 ? -6 : 1 - day;

  const monday = new Date(today);
  monday.setDate(today.getDate() + diff);
  monday.setHours(0, 0, 0, 0);

  // Get Sunday of the current week
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  sunday.setHours(23, 59, 59, 999);

  return events.filter((event) => {
    const eventDate = new Date(event.dateTime);

    return eventDate >= monday && eventDate <= sunday;
  });
};



function ThisWeekend() {

  const thisWeekEvents = getThisWeekEvents(events);
  return (
    <>
      <div className="flex flex-col items-center">
        <h1 className='m-5 p-5 text-center text-xl font-semibold sm:text-5xl'>This Week Events</h1>
        <div className="grid w-full max-w-7xl grid-cols-1 gap-5 px-4 sm:grid-cols-2 sm:gap-6 sm:px-6 lg:grid-cols-3 lg:px-8">
          {thisWeekEvents.map((event) => (
            <ThisWeekEventCard
              event={event}
              key={event.id}
            />
          ))}
        </div>
      </div>
    </>
  )
}

export default ThisWeekend