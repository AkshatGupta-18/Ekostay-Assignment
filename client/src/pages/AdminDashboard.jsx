
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:5000/api/admin";

const filterInputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-amber-700";

const initialFilters = {
  guests: "all",
  checkIn: "",
  checkOut: "",
  status: "all",
};

function AdminDashboard() {
  const navigate = useNavigate();

  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(initialFilters);
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [draftStatuses, setDraftStatuses] = useState({});

  // FETCH ALL ENQUIRIES
  const fetchEnquiries = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/enquiries`, {
        method: "GET",
        credentials: "include",
      });

      const result = await response.json();

      if (response.status === 401 || response.status === 403) {
        navigate("/admin/login", { replace: true });
        return;
      }

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to fetch enquiries.");
      }

      setEnquiries(result.data || []);

      const statuses = {};
      (result.data || []).forEach((item) => {
        statuses[item._id] = item.status || "Pending";
      });

      setDraftStatuses(statuses);
    } catch (err) {
      setError(err.message || "Unable to load enquiries.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  // UPDATE STATUS
  const handleStatusChange = (id, status) => {
    setDraftStatuses((prev) => ({
      ...prev,
      [id]: status,
    }));
  };

  const updateEnquiry = async (id) => {
    setUpdatingId(id);
    setError("");

    try {
      const response = await fetch(`${API_URL}/enquiries/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          status: draftStatuses[id],
        }),
      });

      const result = await response.json();

      if (response.status === 401 || response.status === 403) {
        navigate("/admin/login", { replace: true });
        return;
      }

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update enquiry.");
      }

      setEnquiries((prev) =>
        prev.map((item) =>
          item._id === id
            ? { ...item, ...result.data }
            : item
        )
      );

      alert("Enquiry status updated successfully.");
    } catch (err) {
      setError(err.message || "Unable to update enquiry.");
    } finally {
      setUpdatingId(null);
    }
  };

  // DELETE ENQUIRY
  const deleteEnquiry = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this enquiry?"
    );

    if (!confirmed) return;

    setDeletingId(id);
    setError("");

    try {
      const response = await fetch(`${API_URL}/enquiries/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const result = await response.json();

      if (response.status === 401 || response.status === 403) {
        navigate("/admin/login", { replace: true });
        return;
      }

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to delete enquiry.");
      }

      setEnquiries((prev) =>
        prev.filter((item) => item._id !== id)
      );

      alert("Enquiry deleted successfully.");
    } catch (err) {
      setError(err.message || "Unable to delete enquiry.");
    } finally {
      setDeletingId(null);
    }
  };

  // LOGOUT
  const handleLogout = async () => {
    try {
      const response = await fetch(`${API_URL}/logout`, {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Logout failed. Please try again.");
      }

      navigate("/admin/login", { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  // FILTERS
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const clearFilters = () => {
    setFilters(initialFilters);
  };

  const hasActiveFilters =
    filters.guests !== "all" ||
    filters.checkIn !== "" ||
    filters.checkOut !== "" ||
    filters.status !== "all";

  // SEARCH + FILTER
  const filteredEnquiries = useMemo(() => {
    const query = search.toLowerCase().trim();

    // Converts a stored date into a local YYYY-MM-DD key for comparison
    const toDateKey = (date) =>
      date ? new Date(date).toLocaleDateString("en-CA") : "";

    return enquiries.filter((item) => {
      const matchesSearch =
        !query ||
        [item.name, item.email, item.phone].some((value) =>
          String(value || "").toLowerCase().includes(query)
        );

      const matchesGuests =
        filters.guests === "all" ||
        (filters.guests === "6"
          ? Number(item.guests) >= 6
          : Number(item.guests) === Number(filters.guests));

      const matchesCheckIn =
        !filters.checkIn || toDateKey(item.checkIn) === filters.checkIn;

      const matchesCheckOut =
        !filters.checkOut || toDateKey(item.checkOut) === filters.checkOut;

      const matchesStatus =
        filters.status === "all" ||
        (item.status || "Pending") === filters.status;

      return (
        matchesSearch &&
        matchesGuests &&
        matchesCheckIn &&
        matchesCheckOut &&
        matchesStatus
      );
    });
  }, [enquiries, search, filters]);

  // STATISTICS
  const total = enquiries.length;

  const pending = enquiries.filter(
    (item) => item.status === "Pending"
  ).length;

  const confirmed = enquiries.filter(
    (item) => item.status === "Confirmed"
  ).length;

  const cancelled = enquiries.filter(
    (item) => item.status === "Cancelled"
  ).length;

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const statusStyle = (status) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-amber-100 text-amber-800";
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f6f2]">

      {/* HEADER */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">

          <div>
            <h1 className="text-2xl font-bold tracking-[0.18em] text-gray-900">
              EKOSTAY
            </h1>
            <p className="mt-1 text-xs text-gray-500">
              Administration Portal
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchEnquiries}
              disabled={loading}
              className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
            >
              Refresh
            </button>

            <button
              onClick={handleLogout}
              className="rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-700"
            >
              Logout
            </button>
          </div>

        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8">

        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-800">
            Overview
          </p>

          <h2 className="mt-2 text-3xl font-semibold text-gray-900">
            Enquiry Management
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Manage guest enquiries and booking requests.
          </p>
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="mb-6 flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <span>{error}</span>
            <button
              onClick={() => setError("")}
              className="font-semibold"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* STATISTICS */}
        <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <StatCard
            title="Total Enquiries"
            value={total}
            description="All guest enquiries"
          />

          <StatCard
            title="Pending"
            value={pending}
            description="Awaiting action"
          />

          <StatCard
            title="Confirmed"
            value={confirmed}
            description="Confirmed enquiries"
          />

          <StatCard
            title="Cancelled"
            value={cancelled}
            description="Cancelled enquiries"
          />

        </div>

        {/* ENQUIRY TABLE */}
        <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

          <div className="flex flex-col justify-between gap-4 border-b border-gray-200 p-5 sm:flex-row sm:items-center">

            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Guest Enquiries
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                View and manage all submitted enquiries.
              </p>
            </div>

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email or phone..."
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-amber-700 sm:max-w-xs"
            />

          </div>

          {/* FILTERS */}
          <div className="grid grid-cols-1 gap-4 border-b border-gray-200 bg-gray-50/60 p-5 sm:grid-cols-2 lg:grid-cols-5">

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500">
                Guests
              </label>
              <select
                value={filters.guests}
                onChange={(e) => handleFilterChange("guests", e.target.value)}
                className={filterInputClass}
              >
                <option value="all">All guests</option>
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
                <option value="6">6+ Guests</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500">
                Check-in Date
              </label>
              <input
                type="date"
                value={filters.checkIn}
                onChange={(e) => handleFilterChange("checkIn", e.target.value)}
                className={filterInputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500">
                Check-out Date
              </label>
              <input
                type="date"
                value={filters.checkOut}
                onChange={(e) => handleFilterChange("checkOut", e.target.value)}
                className={filterInputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500">
                Status
              </label>
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange("status", e.target.value)}
                className={filterInputClass}
              >
                <option value="all">All statuses</option>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={clearFilters}
                disabled={!hasActiveFilters}
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Clear filters
              </button>
            </div>

          </div>

          {loading ? (
            <div className="py-20 text-center text-sm text-gray-500">
              Loading enquiries...
            </div>
          ) : filteredEnquiries.length === 0 ? (
            <div className="py-20 text-center">
              <h4 className="text-lg font-semibold text-gray-800">
                No enquiries found
              </h4>
              <p className="mt-2 text-sm text-gray-500">
                New guest enquiries will appear here.
              </p>
            </div>
          ) : (

            <div className="overflow-x-auto">
              <table className="w-full min-w-[1050px] text-left">

                <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-5 py-4">Guest Details</th>
                    <th className="px-5 py-4">Stay Dates</th>
                    <th className="px-5 py-4">Guests</th>
                    <th className="px-5 py-4">Message</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">

                  {filteredEnquiries.map((item) => (
                    <tr key={item._id} className="transition hover:bg-gray-50">

                      {/* GUEST */}
                      <td className="px-5 py-5">
                        <p className="font-semibold text-gray-900">
                          {item.name}
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                          {item.email}
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                          {item.phone}
                        </p>
                      </td>

                      {/* DATES */}
                      <td className="px-5 py-5">
                        <p className="text-sm text-gray-700">
                          In: {formatDate(item.checkIn)}
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                          Out: {formatDate(item.checkOut)}
                        </p>
                      </td>

                      {/* GUEST COUNT */}
                      <td className="px-5 py-5 text-sm text-gray-700">
                        {item.guests}
                      </td>

                      {/* MESSAGE */}
                      <td className="max-w-[200px] px-5 py-5 text-sm text-gray-600">
                        <p className="break-words">
                          {item.message || "No message"}
                        </p>
                      </td>

                      {/* STATUS */}
                      <td className="px-5 py-5">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(item.status)}`}
                        >
                          {item.status || "Pending"}
                        </span>

                        <select
                          value={draftStatuses[item._id] || item.status || "Pending"}
                          onChange={(e) =>
                            handleStatusChange(item._id, e.target.value)
                          }
                          className="mt-3 block w-36 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs outline-none focus:border-amber-700"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>

                      {/* ACTIONS */}
                      <td className="px-5 py-5">
                        <div className="flex flex-col gap-2">

                          <button
                            onClick={() => updateEnquiry(item._id)}
                            disabled={
                              updatingId === item._id ||
                              draftStatuses[item._id] === item.status
                            }
                            className="rounded-lg bg-amber-800 px-3 py-2 text-xs font-semibold text-white transition hover:bg-amber-900 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            {updatingId === item._id
                              ? "Saving..."
                              : "Update Status"}
                          </button>

                          <button
                            onClick={() => deleteEnquiry(item._id)}
                            disabled={deletingId === item._id}
                            className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                          >
                            {deletingId === item._id
                              ? "Deleting..."
                              : "Delete"}
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))}

                </tbody>
              </table>
            </div>

          )}

          <div className="border-t border-gray-200 px-5 py-4 text-xs text-gray-500">
            Showing {filteredEnquiries.length} of {total} enquiries
          </div>

        </section>

      </main>
    </div>
  );
}

// STATISTIC CARD
function StatCard({ title, value, description }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-gray-500">
        {title}
      </p>

      <p className="mt-3 text-3xl font-semibold text-gray-900">
        {value}
      </p>

      <p className="mt-2 text-xs text-gray-400">
        {description}
      </p>
    </div>
  );
}

export default AdminDashboard;