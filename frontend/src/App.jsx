import { Routes, Route } from "react-router-dom";
import Incidents from "./Incidents";
import IncidentDetail from "./IncidentDetail";
import CreateIncident from "./CreateIncident";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Incidents />} />
      <Route path="/incident/:id" element={<IncidentDetail />} />
      <Route path="/create" element={<CreateIncident />} />
    </Routes>
  );
}

export default App;
