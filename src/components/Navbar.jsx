
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../store/authSlice";
import { getEvents } from "../services/eventService";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [events, setEvents] = useState([]);

  // Redux authentication state
  const { user, isUserLoggedIn } = useSelector(
    (state) => state.auth
  );

  const isAdmin = user?.role === "admin";

  // Fetch events from MongoDB
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await getEvents();
        setEvents(response.events || []);
      } catch (error) {
        console.error("Navbar event search error:", error);
      }
    };

    fetchEvents();
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    setSearchTerm("");
  };

  const handleLogout = () => {
    dispatch(logout());
    closeMenu();
    navigate("/login");
  };

  const showSearch =
    isUserLoggedIn && location.pathname === "/";

  // Search MongoDB events
  const filteredEvents = useMemo(() => {
    const searchValue = searchTerm.trim().toLowerCase();

    if (!searchValue) return [];

    return events
      .filter((event) =>
        [
          event.eventName,
          event.category,
          event.location,
        ].some((value) =>
          value?.toLowerCase().includes(searchValue)
        )
      )
      .slice(0, 6);
  }, [searchTerm, events]);

  const handleEventSelect = (eventId) => {
    closeMenu();
    navigate(`/event/${eventId}`);
  };

  return (
    <nav className="relative flex items-center justify-between bg-light p-3 sm:p-4 lg:flex-row lg:justify-around">

      {/* Logo */}
      <Link to="/" onClick={closeMenu}>
        <div className="flex items-center gap-3 sm:gap-5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="50"
            height="50"
            fill="currentColor"
            className="bi bi-backpack3"
            viewBox="0 0 16 16"
          >
            <path d="M4.04 7.43a4 4 0 0 1 7.92 0 .5.5 0 1 1-.99.14 3 3 0 0 0-5.94 0 .5.5 0 1 1-.99-.14M4 9.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-7a.5.5 0 0 1-.5-.5zm1 .5v3h6v-3h-1v.5a.5.5 0 0 1-1 0V10z" />
            <path d="M6 2.341V2a2 2 0 1 1 4 0v.341c.465.165.904.385 1.308.653l.416-1.247a1 1 0 0 1 1.748-.284l.77 1.027a1 1 0 0 1 .15.917l-.803 2.407C13.854 6.49 14 7.229 14 8v5.5a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 2 13.5V8c0-.771.146-1.509.41-2.186l-.802-2.407a1 1 0 0 1 .15-.917l.77-1.027a1 1 0 0 1 1.748.284l.416 1.247A6 6 0 0 1 6 2.34ZM7 2v.083a6 6 0 0 1 2 0V2a1 1 0 1 0-2 0m5.941 2.595.502-1.505-.77-1.027-.532 1.595q.447.427.8.937M3.86 3.658l-.532-1.595-.77 1.027.502 1.505q.352-.51.8-.937M8 3a5 5 0 0 0-5 5v5.5A1.5 1.5 0 0 0 4.5 15h7a1.5 1.5 0 0 0 1.5-1.5V8a5 5 0 0 0-5-5" />
          </svg>

          <h1 className="text-3xl font-bold sm:text-4xl">
            TownPulse
          </h1>
        </div>
      </Link>

      {/* Mobile menu button */}
      <button
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
        className="rounded-lg p-2 text-2xl hover:bg-gray-200 lg:hidden"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Mobile overlay */}
      {menuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMenu}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Navigation panel */}
      <div
        className={`${
          menuOpen ? "translate-x-0" : "translate-x-full"
        } fixed inset-y-0 right-0 z-50 w-[min(86vw,22rem)] overflow-y-auto bg-white p-6 shadow-2xl transition-transform duration-300 lg:static lg:z-auto lg:block lg:w-auto lg:translate-x-0 lg:overflow-visible lg:bg-transparent lg:p-0 lg:shadow-none`}
      >
        <div className="mb-6 flex items-center justify-between lg:hidden">
          <span className="text-lg font-semibold text-gray-800">
            Menu
          </span>

          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMenu}
            className="rounded-lg p-2 text-xl hover:bg-gray-100"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-base sm:gap-5 sm:text-xl lg:justify-end">

          {isUserLoggedIn ? (
            <div className="flex w-full flex-col items-stretch gap-5 sm:flex-row sm:items-center sm:justify-end lg:gap-10">

              {/* Search */}
              {showSearch && (
                <div className="relative min-w-0 flex-1 lg:w-[clamp(20rem,30vw,32rem)] lg:flex-none">

                  <div className="input-group flex min-w-0 items-center gap-3 rounded-full bg-taupe-300 px-4 py-3 sm:px-6 lg:px-10">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                    >
                      <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
                    </svg>

                    <input
                      type="search"
                      value={searchTerm}
                      onChange={(event) => setSearchTerm(event.target.value)}
                      className="form-control w-full min-w-0 bg-transparent outline-none"
                      placeholder="Search events..."
                      aria-label="Search events"
                    />
                  </div>

                  {searchTerm.trim() && (
                    <div className="absolute left-0 right-0 top-full z-[60] mt-2 overflow-hidden rounded-xl border border-gray-200 bg-white text-sm text-gray-800 shadow-xl">

                      {filteredEvents.length > 0 ? (
                        filteredEvents.map((event) => (
                          <button
                            type="button"
                            key={event._id}
                            onClick={() => handleEventSelect(event._id)}
                            className="block w-full border-b border-gray-100 px-4 py-3 text-left last:border-0 hover:bg-gray-50"
                          >
                            <span className="block font-semibold">
                              {event.eventName}
                            </span>

                            <span className="mt-1 block text-xs text-gray-500">
                              {event.category} · {event.location}
                            </span>
                          </button>
                        ))
                      ) : (
                        <p className="px-4 py-4 text-gray-500">
                          No events found
                        </p>
                      )}

                    </div>
                  )}
                </div>
              )}

              {/* Navigation links */}
              <ul className="flex w-full flex-col items-stretch gap-1 text-base sm:flex-row sm:items-center sm:gap-5 sm:text-xl">

                <li>
                  <Link
                    to="/browse"
                    onClick={closeMenu}
                    className="block rounded-lg px-3 py-2 hover:bg-gray-100"
                  >
                    Browse
                  </Link>
                </li>

                <li>
                  <Link
                    to="/MyEvents"
                    onClick={closeMenu}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-gray-100"
                  >
                    <span>♡</span>
                    Saved
                  </Link>
                </li>

                {isAdmin && (
                  <li>
                    <Link
                      to="/admin/dashboard"
                      onClick={closeMenu}
                      className="block rounded-lg px-3 py-2 font-semibold text-indigo-700 hover:bg-gray-100"
                    >
                      Admin Dashboard
                    </Link>
                  </li>
                )}

                <li>
                  <Link
                    to="/profile"
                    onClick={closeMenu}
                    className="block rounded-lg px-3 py-2 hover:bg-gray-100"
                  >
                    Profile
                  </Link>
                </li>

                <li>
                  <button
                    onClick={handleLogout}
                    className="w-full rounded-lg px-3 py-2 text-left hover:bg-gray-100 sm:w-auto sm:text-center"
                  >
                    Logout
                  </button>
                </li>

              </ul>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/browse"
                onClick={closeMenu}
                className="rounded-lg px-3 py-2 hover:bg-gray-100"
              >
                Browse
              </Link>

              <Link
                to="/login"
                onClick={closeMenu}
                className="rounded-lg px-3 py-2 hover:bg-gray-100"
              >
                Login
              </Link>
            </div>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
