import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "./api";

export default function CreateIncident() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    service: "",
    severity: "SEV3",
    status: "OPEN",
    owner: "",
    summary: ""
  });

  const submit = async () => {
    if (!form.title || !form.service) {
      alert("Title and Service required");
      return;
    }

    await api.post("/incidents", form);
    alert("Incident Created");
    navigate("/");
  };

  return (
    <div>
      <h2>Create Incident</h2>

      <input
        placeholder="Title"
        onChange={(e)=>setForm({...form,title:e.target.value})}
      />
      <br/><br/>

      <input
        placeholder="Service"
        onChange={(e)=>setForm({...form,service:e.target.value})}
      />
      <br/><br/>

      <br/><br/>
<input
  placeholder="Owner name"
  onChange={(e)=>setForm({...form,owner:e.target.value})}
/>

<br/><br/>
<textarea
  placeholder="Incident summary"
  rows="4"
  cols="40"
  onChange={(e)=>setForm({...form,summary:e.target.value})}
/>


      <select
        onChange={(e)=>setForm({...form,severity:e.target.value})}
      >
        <option>SEV1</option>
        <option>SEV2</option>
        <option>SEV3</option>
        <option>SEV4</option>
      </select>

      <br/><br/>

      <button onClick={submit}>Create Incident</button>
      <button onClick={()=>navigate("/")}>Cancel</button>
    </div>
  );
}
