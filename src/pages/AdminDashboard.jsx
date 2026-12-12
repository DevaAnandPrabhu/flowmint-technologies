
import { useEffect, useState } from "react";
import { motion } from "motion/react";

import {
  LayoutDashboard,
  Inbox,
  Clock,
  CheckCircle,
  Search,
  Menu,
  X,
  LogOut,
  Settings,
  Users,
  BriefcaseBusiness,
  RefreshCw,
  Trash2,
} from "lucide-react";

import "./AdminDashboard.css";

const API_URL = "https://flowmint-backend-vnaq.onrender.com/api/enquiries";

// Attach JWT token to admin API requests
const apiFetch = async (url, options = {}) => {
  const token = sessionStorage.getItem("adminToken");

  const response = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });

  // Redirect if token is invalid or expired
  if (response.status === 401) {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("adminUser");
    window.location.replace("/admin/login");
  }

  return response;
};

function AdminDashboard() {
  const [activePage, setActivePage] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // Admin logout
const handleLogout = () => {
  sessionStorage.removeItem("adminToken");
  sessionStorage.removeItem("adminUser");

  window.location.replace("/admin/login");
};



 
// Fetch enquiries
const fetchEnquiries = async () => {
  try {
    setLoading(true);
    setError("");

    const response = await apiFetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch enquiries.");
    }

    const data = await response.json();
    setEnquiries(data);
  } catch (err) {
    console.error(err);
    setError("Unable to load enquiries. Check your backend server.");
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchEnquiries();
  }, []);

  // Update status
  const handleStatusChange = async (id, status) => {
    try {
      setUpdatingId(id);
      setActionError("");

      const response = await apiFetch(`${API_URL}/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update status.");
      }

      setEnquiries((previous) =>
        previous.map((item) =>
          item.id === id ? { ...item, status } : item
        )
      );
    } catch (err) {
      console.error(err);
      setActionError(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete enquiry
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this enquiry?"
    );

    if (!confirmed) return;

    try {
      setActionError("");

      const response = await apiFetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete enquiry.");
      }

      setEnquiries((previous) =>
        previous.filter((item) => item.id !== id)
      );
    } catch (err) {
      console.error(err);
      setActionError(err.message);
    }
  };

  const menuItems = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Enquiries", icon: Inbox },
    { name: "In Progress", icon: Clock },
    { name: "Completed", icon: CheckCircle },
  ];

  const stats = [
    {
      title: "Total Enquiries",
      value: enquiries.length,
      icon: Inbox,
    },
    {
      title: "New Enquiries",
      value: enquiries.filter((item) => item.status === "New").length,
      icon: Users,
    },
    {
      title: "In Progress",
      value: enquiries.filter((item) => item.status === "In Progress").length,
      icon: Clock,
    },
    {
      title: "Completed",
      value: enquiries.filter((item) => item.status === "Completed").length,
      icon: CheckCircle,
    },
  ];

  const filteredEnquiries = enquiries.filter((item) => {
    const searchValue = search.toLowerCase();

    const matchesSearch = [
      item.name,
      item.email,
      item.company,
      item.service,
    ]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(searchValue));

    const matchesPage =
      activePage === "Overview" ||
      activePage === "Enquiries" ||
      item.status === activePage;

    return matchesSearch && matchesPage;
  });

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <main className="admin-layout">
      {/* MOBILE HEADER */}
      <header className="admin-mobile-header">
        <div className="admin-logo">
          <span>∞</span>
          <strong>FLOWMINT</strong>
        </div>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle navigation"
        >
          {sidebarOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* SIDEBAR */}
      <aside
        className={`admin-sidebar ${
          sidebarOpen ? "admin-sidebar-open" : ""
        }`}
      >
        <div className="admin-logo">
          <span>∞</span>
          <strong>FLOWMINT</strong>
        </div>

        <div className="admin-sidebar-label">WORKSPACE</div>

        <nav className="admin-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={activePage === item.name ? "active" : ""}
                onClick={() => {
                  setActivePage(item.name);
                  setSidebarOpen(false);
                }}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="admin-sidebar-bottom">
          <button>
            <Settings size={19} />
            Settings
          </button>

          <button className="admin-logout" onClick={handleLogout}>
  <LogOut size={19} />
  Logout
</button>

<a href="/" className="admin-back-website">
  Back to Website
</a>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <section className="admin-main">
        <div className="admin-topbar">
          <div>
            <span className="admin-eyebrow">
              FLOWMINT TECHNOLOGIES
            </span>
            <h1>{activePage}</h1>
            <p>Manage your business enquiries.</p>
          </div>

          <div className="admin-profile">
            <div className="admin-avatar">F</div>
            <div>
              <strong>Administrator</strong>
              <span>Admin Panel</span>
            </div>
          </div>
        </div>

        {/* STATISTICS */}
        <div className="admin-stats">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                className="admin-stat-card"
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="admin-stat-top">
                  <span>{stat.title}</span>
                  <Icon size={21} />
                </div>
                <h2>{stat.value}</h2>
              </motion.div>
            );
          })}
        </div>

        {/* ENQUIRIES */}
        <div className="admin-table-container">
          <div className="admin-table-heading">
            <div>
              <span className="admin-eyebrow">
                CUSTOMER MANAGEMENT
              </span>
              <h2>Recent Enquiries</h2>
              <p>{filteredEnquiries.length} enquiries found</p>
            </div>

            <div className="admin-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search enquiries..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="admin-refresh-row">
            <span>Customer enquiry records</span>

            <button
              className="admin-refresh-btn"
              onClick={fetchEnquiries}
              disabled={loading}
            >
              <RefreshCw size={15} />
              Refresh
            </button>
          </div>

          {actionError && (
            <p className="admin-action-error">{actionError}</p>
          )}

          {loading && (
            <div className="admin-empty-state">
              <p>Loading enquiries...</p>
            </div>
          )}

          {!loading && error && (
            <div className="admin-empty-state">
              <h3>Something went wrong</h3>
              <p>{error}</p>
              <button
                className="admin-refresh-btn"
                onClick={fetchEnquiries}
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && filteredEnquiries.length === 0 && (
            <div className="admin-empty-state">
              <div className="admin-empty-icon">
                <BriefcaseBusiness size={30} />
              </div>
              <h3>No enquiries found</h3>
              <p>No customer enquiries match your search or filter.</p>
            </div>
          )}

          {!loading && !error && filteredEnquiries.length > 0 && (
            <div className="admin-table-scroll">
              <table className="admin-enquiries-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Service</th>
                    <th>Budget</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredEnquiries.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="admin-customer">
                          <strong>{item.name}</strong>
                          <span>{item.email}</span>
                        </div>
                      </td>

                      <td>{item.service}</td>
                      <td>{item.budget || "—"}</td>
                      <td>{formatDate(item.created_at)}</td>

                      <td>
                        <select
                          className="admin-status-select"
                          value={item.status}
                          disabled={updatingId === item.id}
                          onChange={(e) =>
                            handleStatusChange(item.id, e.target.value)
                          }
                        >
                          <option value="New">New</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </td>

                      <td>
                        <button
                          className="admin-delete-btn"
                          onClick={() => handleDelete(item.id)}
                          title="Delete enquiry"
                          aria-label={`Delete enquiry from ${item.name}`}
                        >
                          <Trash2 size={17} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <footer className="admin-footer">
          <span>© 2026 FlowMint Technologies</span>
          <span>Technology with purpose.</span>
        </footer>
      </section>
    </main>
  );
}

export default AdminDashboard;
