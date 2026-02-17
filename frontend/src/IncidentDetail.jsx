import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "./api";

export default function IncidentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [incident, setIncident] = useState(null);

  useEffect(() => {
    api.get(`/incidents/${id}`).then((res) => setIncident(res.data));
  }, [id]);

  if (!incident) return <h2>Loading...</h2>;

  const updateStatus = async (status) => {
    await api.patch(`/incidents/${id}`, { status });
    alert("Status updated");
    navigate("/");
  };

  return (
    <div>
      <h2>Incident Detail</h2>

      <p><b>Title:</b> {incident.title}</p>
      <p><b>Service:</b> {incident.service}</p>
      <p><b>Severity:</b> {incident.severity}</p>
      <p><b>Status:</b> {incident.status}</p>
      <p><b>Owner:</b> {incident.owner || "Unassigned"}</p>

<p><b>Summary:</b> {incident.summary || "No summary provided"}</p>

<p>
  <b>Created At:</b>{" "}
  {incident.createdAt
    ? new Date(incident.createdAt).toLocaleString()
    : "N/A"}
</p>
      <h3>Update Status</h3>


      <button onClick={() => updateStatus("OPEN")}>OPEN</button>
      <button onClick={() => updateStatus("MITIGATED")}>MITIGATED</button>
      <button onClick={() => updateStatus("RESOLVED")}>RESOLVED</button>
      

      <br /><br />
      <button onClick={() => navigate("/")}>Back</button>
    </div>
  );
}
