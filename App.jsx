import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import scholarships from "./data/scholarships";


// ✅ Navbar
function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/apply">Apply</Link>
      <Link to="/bookmarks">Bookmarks</Link>

      <button onClick={() => setDarkMode(!darkMode)} style={{ marginLeft: "20px" }}>
        {darkMode ? "☀️ Light" : "🌙 Dark"}
      </button>
    </nav>
  );
}


// ✅ Home Page
function Home() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const [bookmarks, setBookmarks] = useState(
    JSON.parse(localStorage.getItem("bookmarks")) || []
  );

  // Bookmark toggle
  const toggleBookmark = (item) => {
    let updated;
    const exists = bookmarks.find((b) => b.id === item.id);

    if (exists) {
      updated = bookmarks.filter((b) => b.id !== item.id);
    } else {
      updated = [...bookmarks, item];
    }

    setBookmarks(updated);
    localStorage.setItem("bookmarks", JSON.stringify(updated));
  };

  // Filter + Sort
  const filteredData = scholarships
    .filter((s) => {
      return (
        s.title.toLowerCase().includes(search.toLowerCase()) &&
        (category === "" || s.category === category)
      );
    })
    .sort((a, b) => {
      if (sortOrder === "latest") {
        return new Date(b.deadline) - new Date(a.deadline);
      }
      if (sortOrder === "oldest") {
        return new Date(a.deadline) - new Date(b.deadline);
      }
      return 0;
    });

  return (
    <div className="container">
      <h2>Available Scholarships</h2>
<div className="controls">
      {/* Search */}
      <input
        type="text"
        placeholder="Search scholarships..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Category */}
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        <option value="Engineering">Engineering</option>
        <option value="Medical">Medical</option>
        <option value="Management">Management</option>
        <option value="Arts">Arts</option>
        <option value="General">General</option>
        <option value="Sports">Sports</option>
        <option value="Technology">Technology</option>
      </select>

      {/* Sorting */}
      <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
        <option value="">Sort By</option>
        <option value="latest">Latest Deadline</option>
        <option value="oldest">Oldest Deadline</option>
      </select>
      </div>

      {/* Cards */}
      <div className="grid">
        {filteredData.length === 0 ? (
          <h3 style={{ textAlign: "center", width: "100%" }}>
            ❌ No scholarships found
          </h3>
        ) : (
          filteredData.map((s) => (
            <div key={s.id} className="card">
              <h3>{s.title}</h3>
              <p><b>Category:</b> {s.category}</p>
              <p><b>Eligibility:</b> {s.eligibility}</p>
              <p><b>Deadline:</b> {s.deadline}</p>

              <button
                className="btn"
                onClick={() => navigate(`/details/${s.id}`)}
              >
                View Details
              </button>

              <button
                className="btn"
                style={{
                  marginLeft: "10px",
                  background: bookmarks.find((b) => b.id === s.id)
                    ? "#ef4444"
                    : "#f59e0b"
                }}
                onClick={() => toggleBookmark(s)}
              >
                {bookmarks.find((b) => b.id === s.id)
                  ? "❤️ Saved"
                  : "⭐ Save"}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}


// ✅ Details Page
function Details() {
  const { id } = useParams();
  const navigate = useNavigate();

  const scholarship = scholarships.find((s) => s.id == id);

  if (!scholarship) {
    return <h2>Scholarship not found</h2>;
  }

  return (
    <div className="container">
      <h2>{scholarship.title}</h2>
      <p><b>Category:</b> {scholarship.category}</p>
      <p><b>Eligibility:</b> {scholarship.eligibility}</p>
      <p><b>Deadline:</b> {scholarship.deadline}</p>
      <p><b>Description:</b> {scholarship.description}</p>

      <button className="btn" onClick={() => navigate("/apply")}>
        Apply Now
      </button>
    </div>
  );
}


// ✅ Apply Page
function Apply() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    qualification: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.qualification) {
      toast.error("Please fill all fields");
      return;
    }

    toast.success("Application submitted successfully!");
    setSubmitted(true);
  };

  return (
    <div className="container">
      <h2>Apply for Scholarship</h2>

      {submitted ? (
        <h3 style={{ color: "green" }}>✅ Application Submitted</h3>
      ) : (
        <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>

  <input
    type="text"
    name="name"
    placeholder="Enter Name"
    value={form.name}
    onChange={handleChange}
    style={{ display: "block", marginBottom: "15px", padding: "10px", width: "100%" }}
  />

  <input
    type="email"
    name="email"
    placeholder="Enter Email"
    value={form.email}
    onChange={handleChange}
    style={{ display: "block", marginBottom: "15px", padding: "10px", width: "100%" }}
  />

  <input
    type="text"
    name="qualification"
    placeholder="Qualification"
    value={form.qualification}
    onChange={handleChange}
    style={{ display: "block", marginBottom: "15px", padding: "10px", width: "100%" }}
  />

  <button className="btn" style={{ width: "100%" }}>
    Submit
  </button>

</form>
      )}
    </div>
  );
}


// ✅ Bookmarks Page
function Bookmarks() {
  const saved = JSON.parse(localStorage.getItem("bookmarks")) || [];

  return (
    <div className="container">
      <h2>Saved Scholarships</h2>

      {saved.length === 0 ? (
        <p>No bookmarks yet</p>
      ) : (
        <div className="grid">
          {saved.map((s) => (
            <div key={s.id} className="card">
              <h3>{s.title}</h3>
              <p>{s.category}</p>
              <p>{s.eligibility}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


// ✅ Main App
function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      <BrowserRouter>
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        <Toaster />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/details/:id" element={<Details />} />
          <Route path="/bookmarks" element={<Bookmarks />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;