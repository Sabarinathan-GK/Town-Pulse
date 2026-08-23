import { events } from "../assets/Eventdetails";
import EventCard from "../pages/EventCard";

function CategoryFilter() {
  const categoryOrder = [
    "Music",
    "Food & Drink",
    "Business",
    "Art",
    "Film",
    "Wellness",
    "Education",
    "Sports",
  ];

  return (
    <div className="w-full space-y-10">
      {categoryOrder.map((category) => {
        const categoryEvents = events.filter((event) => event.category === category);

        if (categoryEvents.length === 0) {
          return null;
        }

        return (
          <section key={category}>
            <h2 className="mb-4 px-4 text-2xl font-bold text-gray-900 sm:px-6 sm:text-3xl">
              {category}
            </h2>
            <div className="grid grid-cols-1 gap-5 px-4 sm:grid-cols-2 sm:gap-6 sm:px-6 lg:grid-cols-3">
              {categoryEvents.map((event) => (
                <EventCard key={event.id} eventIp={event} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  )
}

export default CategoryFilter