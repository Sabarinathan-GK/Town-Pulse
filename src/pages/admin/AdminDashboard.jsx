
import { useEffect, useState } from "react";
import { getDashboardStats } from "../../services/eventService";
import { useNavigate } from "react-router-dom";



const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalEvents: 0,
        upcomingEvents: 0,
        freeEvents: 0,
        paidEvents: 0,
    });

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboardStats = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getDashboardStats();

                setStats(
                    response.stats || {
                        totalEvents: 0,
                        upcomingEvents: 0,
                        freeEvents: 0,
                        paidEvents: 0,
                    }
                );
            } catch (error) {
                console.error("Dashboard stats error:", error);

                setError(
                    error.response?.data?.message ||
                    "Unable to load dashboard statistics."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardStats();
    }, []);

    const statCards = [
        { title: "Total Events", value: stats.totalEvents },
        { title: "Upcoming Events", value: stats.upcomingEvents },
        { title: "Free Events", value: stats.freeEvents },
        { title: "Paid Events", value: stats.paidEvents },
    ];

    return (
        <div className="min-h-screen bg-gray-50 p-6 sm:p-8">
            <div className="mx-auto max-w-7xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Admin Dashboard
                    </h1>
                    <p className="mt-2 text-gray-500">
                        Welcome to TownPulse administration. Manage your events from here.
                    </p>
                </div>

                {error && (
                    <p className="mb-5 rounded-lg bg-red-50 p-4 text-red-600">
                        {error}
                    </p>
                )}

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {statCards.map((card) => (
                        <div
                            key={card.title}
                            className="rounded-xl bg-white p-6 shadow-sm"
                        >
                            <p className="text-sm text-gray-500">{card.title}</p>
                            <h2 className="mt-3 text-3xl font-bold text-gray-800">
                                {loading ? "..." : card.value}
                            </h2>
                        </div>
                    ))}
                </div>

                <div className="mt-10 rounded-xl bg-white p-6 shadow-sm">
                    <h2 className="mb-5 text-xl font-semibold text-gray-800">
                        Quick Actions
                    </h2>

                    <div className="flex flex-wrap gap-4">
                        <button
                            onClick={() => navigate("/admin/create-event")}
                            className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
                        >
                            + Create Event
                        </button>

                        <button
                            onClick={() => navigate("/admin/events")}
                            className="rounded-lg bg-gray-800 px-5 py-3 font-medium text-white hover:bg-gray-900"
                        >
                            Manage Events
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
