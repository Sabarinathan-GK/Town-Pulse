import { useEffect, useState } from "react";
import { getEvents } from "../services/eventService";
import EventCard from "./EventCard";
import "../css/EventDiscovery.css";

export function EventDetailsCard({ category, priceCategory, sortOption }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        setError("");

        const params = {
          limit: 50,
          sortBy: sortOption,
        };

        // Category filter
        if (category.toLowerCase() !== "all") {
          params.category = category;
        }

        // Price filter
        if (priceCategory === "Free Only") {
          params.priceCategory = "Free";
        } else if (priceCategory === "Paid Only") {
          params.priceCategory = "Paid";
        }

        const response = await getEvents(params);

        setEvents(response.events || []);
      } catch (error) {
        console.error("Fetch events error:", error);
        setError(
          error.response?.data?.message || "Unable to load events."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [category, priceCategory, sortOption]);

  return (
    <div className="flex items-center justify-center">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 m-10">

        {loading ? (
          <p className="col-span-full text-center text-xl">
            Loading events...
          </p>
        ) : error ? (
          <p className="col-span-full text-center text-red-500">
            {error}
          </p>
        ) : events.length > 0 ? (
          events.map((eventInput) => (
            <EventCard
              key={eventInput._id}
              eventIp={eventInput}
            />
          ))
        ) : (
          <p className="col-span-full text-center text-xl text-gray-500">
            No events found
          </p>
        )}

      </div>
    </div>
  );
}





function ExploreEvents() {
  let categoryOptions = ["All", "Music", "Food & Drink", "Business", "Art", "Film", "Wellness", "Education", "Sports"]
  let priceOptions = ["All Prices", "Paid Only", "Free Only"];
  let sortOptions = ["date", "price", "popularity"];
  const [selectedCategory, setSelectedCategory] = useState(categoryOptions.at(0))
  const handleCategory = (event) => {
    setSelectedCategory(event.target.value)
  }

  const [priceOption, setPriceOption] = useState(priceOptions.at(0))
  const handlePrice = (event) => {
    setPriceOption(event.target.value)
  }

  const [selectedSort, setSelectSort] = useState(sortOptions.at(0))
  const handleSort = (event) => {
    setSelectSort(event.target.value)
  }


  return (
    <div className='flex flex-col item-center jusity-center bg-zinc-200'>
      <div>
        <h1 className='text-5xl my-5 mx-5'>Explore Events</h1>
        <h5 className='text-lg my-5 mx-5'>Find the perfect event for you</h5>
        <div className='event-filters border p-5 my-10 mx-5 rounded bg-neutral-100'>
          <div className="filtermenu flex items-center justify-between">
            <div className="dropdown-menus">
              <select name="category-dropdown" id="category-dropdown" className='border rounded p-1 text-lg mx-2' value={selectedCategory} onChange={handleCategory}>
                {
                  categoryOptions.map((catOption) => {
                    return <option value={catOption}>{catOption}</option>
                  })
                }
              </select>
              <select name="price-category" id="price-category" className='border rounded p-1 text-lg mx-2' value={priceOption} onChange={handlePrice}>
                {
                  priceOptions.map((priOption) => {
                    return <option value={priOption}>{priOption}</option>
                  })
                }
              </select>
              <select name="sort" id="sortingId" className='border rounded p-1 text-lg mx-2' value={selectedSort} onChange={handleSort}>
                {
                  sortOptions.map((sortOption) => {
                    return <option value={sortOption}>{sortOption}</option>
                  })
                }
              </select>
            </div>
            <div className='flex gap-5'>
              <div className="list">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M0 1.5A1.5 1.5 0 0 1 1.5 0h13A1.5 1.5 0 0 1 16 1.5v13a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 14.5zM1.5 1a.5.5 0 0 0-.5.5V5h4V1zM5 6H1v4h4zm1 4h4V6H6zm-1 1H1v3.5a.5.5 0 0 0 .5.5H5zm1 0v4h4v-4zm5 0v4h3.5a.5.5 0 0 0 .5-.5V11zm0-1h4V6h-4zm0-5h4V1.5a.5.5 0 0 0-.5-.5H11zm-1 0V1H6v4z" />
                </svg>
              </div>
              <div className="list">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5" />
                </svg>
              </div>
            </div>
          </div>
          <p className='mt-3 mx-3'>Explore events using the filters below</p>
        </div>
        <EventDetailsCard
          category={selectedCategory}
          priceCategory={priceOption}
          sortOption={selectedSort}
        />
      </div>
    </div>
  )
}

export default ExploreEvents