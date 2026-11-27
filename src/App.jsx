
import "./App.css";

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

// Pages
import Home from "./pages/Home";
import ExploreEvents from "./pages/ExploreEvents";
import MyEvents from "./pages/MyEvents";
import MyProfile from "./pages/MyProfile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import EventDetails from "./pages/EventDetails";
import EventCard from "./pages/EventCard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageEvents from "./pages/admin/ManageEvents";
import CreateEvent from "./pages/admin/CreateEvent";
import EditEvent from "./pages/admin/EditEvent";
import TicketBooking from "./pages/TicketBooking";
import BookingConfirmation from "./pages/BookingConfirmation";

// Components
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import GuestRoute from "./components/GuestRoute";
import ProtectedRoute from "./components/ProtectedRoute";

// Layout
import RootLayout from "./layout/RootLayout";

// Data
import { events } from "./assets/Eventdetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      // Public routes
      {
        index: true,
        element: <Home />,
      },
      {
        path: "search",
        element: <SearchBar />,
      },
      {
        path: "browse",
        element: <ExploreEvents />,
      },
      {
        path: "categories",
        element: <CategoryFilter />,
      },
      {
        path: "event/:id",
        element: <EventDetails />,
      },
      {
        path: "eventcards",
        element: <EventCard eventIp={events[0]} index={0} />,
      },

      // Guest routes
      {
        element: <GuestRoute />,
        children: [
          {
            path: "login",
            element: <Login />,
          },
          {
            path: "signup",
            element: <Signup />,
          },
        ],
      },

      // Protected user routes
      {
        element: (
          <ProtectedRoute allowedRoles={["user", "admin"]} />
        ),
        children: [
          {
            path: "myevents",
            element: <MyEvents />,
          },
          {
            path: "profile",
            element: <MyProfile />,
          },
          {
            path : "/event/:id/book",
            element : <TicketBooking />
          },
          {
            path : "/booking/:id",
            element : <BookingConfirmation />
          },
        ],
      },

      // Admin-only routes
      {
        path: "admin",
        element: <ProtectedRoute allowedRoles={["admin"]} />,
        children: [
          {
            path: "dashboard",
            element: <AdminDashboard />,
          },
          {
            path: "events",
            element: <ManageEvents />,
          },
          {
            path: "create-event",
            element: <CreateEvent />,
          }, {
            path: "events/:id/edit",
            element: <EditEvent />,
          },
        ],
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
