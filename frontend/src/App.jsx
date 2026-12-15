import { useEffect, useState } from "react";
import "./App.css";
import {
  getOptions,
  getPatients,
  createPatient,
  updatePatient,
  deletePatient,
  dischargePatient,
} from "./api";

function App() {
  const [options, setOptions] = useState({
    genders: [], wards: [], departments: [], doctors: [],
  });
  const [patients, setPatients] = useState([]);
  const [filters, setFilters] = useState({
    ward: "", department: "", doctor: "", search: "",
  });
  const [form, setForm] = useState({
    name: "", age: "", gender: "", ward: "", department: "",
    doctor: "", admission_date: "", status: "Admitted",
  });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getOptions().then((res) => setOptions(res.data));
    loadPatients();
  }, []);

  const loadPatients = (f = filters) => {
    getPatients(f).then((res) => setPatients(res.data));
  };

  const validate = () => {
    if (!form.name.trim()) return "Name is required";
    if (!/^[A-Za-z\s]+$/.test(form.name)) return "Name must contain letters only";
    if (form.age === "" || isNaN(form.age) || form.age < 0 || form.age > 120)
      return "Age must be between 0 and 120";
    if (!form.gender) return "Gender is required";
    if (!form.ward) return "Ward is required";
    if (!form.department) return "Department is required";
    if (!form.doctor) return "Doctor is required";
    if (!form.admission_date) return "Admission date is required";
    if (new Date(form.admission_date) > new Date(new Date().toDateString()))
      return "Admission date cannot be in the future";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) return setError(err);

    const payload = { ...form, age: Number(form.age) };
    try {
      if (editingId) {
        await updatePatient(editingId, payload);
      } else {
        await createPatient(payload);
      }
      resetForm();
      loadPatients();
    } catch (err) {
      const msg = err.response?.data?.detail?.[0]?.msg || "Something went wrong";
      setError(msg);
    }
  };

  const resetForm = () => {
    setForm({
      name: "", age: "", gender: "", ward: "", department: "",
      doctor: "", admission_date: "", status: "Admitted",
    });
    setEditingId(null);
    setError("");
  };

  const handleEdit = (p) => {
    setForm({ ...p, age: p.age, admission_date: p.admission_date });
    setEditingId(p.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this patient?")) {
      await deletePatient(id);
      loadPatients();
    }
  };

  const handleDischarge = async (id) => {
    await dischargePatient(id);
    loadPatients();
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    loadPatients(newFilters);
  };

  const admittedCount = patients.filter((p) => p.status === "Admitted").length;
  const dischargedCount = patients.filter((p) => p.status === "Discharged").length;

  return (
    <>
      <header className="app-header">
        <div className="header-left">
          <div className="logo-box">🏥</div>
          <div>
            <h1>Patient Admission Management</h1>
            <p className="subtitle">Hospital Staff Portal</p>
          </div>
        </div>
        <div className="header-right">
          <span className="status-dot"></span>
          <span>System Online</span>
        </div>
      </header>

      <div className="container">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon bg-blue">👥</div>
            <div className="stat-info">
              <h3>Total Patients</h3>
              <p>{patients.length}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon bg-teal">🛏️</div>
            <div className="stat-info">
              <h3>Currently Admitted</h3>
              <p>{admittedCount}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon bg-green">✅</div>
            <div className="stat-info">
              <h3>Discharged</h3>
              <p>{dischargedCount}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>{editingId ? "✏️ Edit Patient" : "➕ Add New Patient"}</h2>
            {editingId && (
              <button className="secondary sm" onClick={resetForm}>
                Cancel Edit
              </button>
            )}
          </div>
          {error && <p className="error">{error}</p>}
          <form onSubmit={handleSubmit} className="form-grid">
            <input
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              type="number"
              placeholder="Age"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
            />
            <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
              <option value="">Select Gender</option>
              {options.genders.map((g) => <option key={g}>{g}</option>)}
            </select>
            <select value={form.ward} onChange={(e) => setForm({ ...form, ward: e.target.value })}>
              <option value="">Select Ward</option>
              {options.wards.map((w) => <option key={w}>{w}</option>)}
            </select>
            <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}>
              <option value="">Select Department</option>
              {options.departments.map((d) => <option key={d}>{d}</option>)}
            </select>
            <select value={form.doctor} onChange={(e) => setForm({ ...form, doctor: e.target.value })}>
              <option value="">Select Doctor</option>
              {options.doctors.map((d) => <option key={d}>{d}</option>)}
            </select>
            <input
              type="date"
              value={form.admission_date}
              max={new Date().toISOString().split("T")[0]}
              onChange={(e) => setForm({ ...form, admission_date: e.target.value })}
            />
            <div className="actions">
              <button type="submit">{editingId ? "Update Patient" : "Add Patient"}</button>
            </div>
          </form>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>🔍 Filter & Search</h2>
          </div>
          <div className="filters">
            <input
              placeholder="Search by patient name..."
              value={filters.search}
              onChange={(e) => handleFilterChange("search", e.target.value)}
            />
            <select value={filters.ward} onChange={(e) => handleFilterChange("ward", e.target.value)}>
              <option value="">All Wards</option>
              {options.wards.map((w) => <option key={w}>{w}</option>)}
            </select>
            <select value={filters.department} onChange={(e) => handleFilterChange("department", e.target.value)}>
              <option value="">All Departments</option>
              {options.departments.map((d) => <option key={d}>{d}</option>)}
            </select>
            <select value={filters.doctor} onChange={(e) => handleFilterChange("doctor", e.target.value)}>
              <option value="">All Doctors</option>
              {options.doctors.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>📋 Patient Records ({patients.length})</h2>
          </div>
          <div className="table-wrap">
            {patients.length === 0 ? (
              <div className="empty-state">
                <div className="icon">🏥</div>
                <p>No patients found. Add a new patient to get started.</p>
              </div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Name</th><th>Age</th><th>Gender</th><th>Ward</th>
                    <th>Department</th><th>Doctor</th><th>Admission</th>
                    <th>Status</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {patients.map((p) => (
                    <tr key={p.id}>
                      <td className="patient-name">{p.name}</td>
                      <td>{p.age}</td>
                      <td>{p.gender}</td>
                      <td>{p.ward}</td>
                      <td>{p.department}</td>
                      <td>{p.doctor}</td>
                      <td>{p.admission_date}</td>
                      <td>
                        <span className={`badge ${p.status.toLowerCase()}`}>{p.status}</span>
                      </td>
                      <td>
                        <div className="row-actions">
                          <button className="secondary sm" onClick={() => handleEdit(p)}>Edit</button>
                          {p.status === "Admitted" && (
                            <button className="discharge-btn sm" onClick={() => handleDischarge(p.id)}>Discharge</button>
                          )}
                          <button className="danger sm" onClick={() => handleDelete(p.id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;