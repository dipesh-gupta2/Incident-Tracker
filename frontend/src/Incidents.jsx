import { useEffect, useState } from "react";
import { api } from "./api";
import { useNavigate } from "react-router-dom";


export default function Incidents() {
  const [incidents, setIncidents] = useState([]);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState("desc");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("");
  const navigate = useNavigate();


  useEffect(() => {
    loadIncidents();
  }, [page, search, severity, status, sortBy, order]);

  const loadIncidents = async () => {
    setLoading(true);
    const res = await api.get(`/incidents?page=${page}&limit=10&search=${search}&severity=${severity}&status=${status}&sortBy=${sortBy}&order=${order}`);
    setIncidents(res.data.data);
    setLoading(false);
  };

  return (
    <div>
      <h2>Incident List</h2>
      <button
  onClick={() => navigate("/create")}
  style={{
    padding: "8px 14px",
    marginBottom: "15px",
    backgroundColor: "#2c7be5",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }}
>
  + New Incident
</button>

<br />

      <button onClick={() => navigate("/create")}>
  New Incident
</button>

<br /><br />

      <input
  type="text"
  placeholder="Search incidents..."
  value={search}
  onChange={(e) => {
    setPage(1);
    setSearch(e.target.value);
  }}
/>

<br /><br />

<select
  onChange={(e) => {
    setPage(1);
    setSeverity(e.target.value);
  }}
>
  <option value="">All Severities</option>
  <option value="SEV1">SEV1</option>
  <option value="SEV2">SEV2</option>
  <option value="SEV3">SEV3</option>
  <option value="SEV4">SEV4</option>
</select>

<br /><br />

      {loading && <p>Loading incidents...</p>}
      <select
  onChange={(e) => {
    setPage(1);
    setStatus(e.target.value);
  }}
>
  <option value="">All Status</option>
  <option value="OPEN">OPEN</option>
  <option value="MITIGATED">MITIGATED</option>
  <option value="RESOLVED">RESOLVED</option>
</select>

<br /><br />
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th onClick={() => { setSortBy("title"); setOrder(order === "asc" ? "desc" : "asc"); }}>
  Title
</th>
            <th onClick={() => { setSortBy("service"); setOrder(order === "asc" ? "desc" : "asc"); }}>
  Service
</th>
            <th onClick={() => { setSortBy("severity"); setOrder(order === "asc" ? "desc" : "asc"); }}>
  Severity
</th>
            <th onClick={() => { setSortBy("status"); setOrder(order === "asc" ? "desc" : "asc"); }}>
  Status
</th>
            <th onClick={() => { setSortBy("owner"); setOrder(order === "asc" ? "desc" : "asc"); }}>
  Owner
</th>
          </tr>
        </thead>

        <tbody>
          {incidents.map((i) => (
            <tr
  key={i.id}
  onClick={() => navigate(`/incident/${i.id}`)}
  style={{ cursor: "pointer" }}
>

              <td>{i.title}</td>
              <td>{i.service}</td>
              <td>{i.severity}</td>
              <td>{i.status}</td>
              <td>{i.owner}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />

      <button
  disabled={page === 1}
  onClick={() => setPage((p) => p - 1)}
>
  Previous
</button>

<span style={{ margin: "0 15px" }}>Page {page}</span>

<button
  disabled={incidents.length < 10}
  onClick={() => setPage((p) => p + 1)}
>
  Next
</button>
 
    </div>
  );
}
