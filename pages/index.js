import { useState } from "react";

const standards = {
  SDR: { "Diagnosing Sales Opportunities": "Beginner" },
  AE: { "Diagnosing Sales Opportunities": "Intermediate" },
  "Sales Manager / Leader": { "Diagnosing Sales Opportunities": "Expert" },
  SAM: { "Diagnosing Sales Opportunities": "Expert" }
};

export default function Home() {
  const [role, setRole] = useState("SDR");
  const [skill, setSkill] = useState("");
  const [result, setResult] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const required = standards[role]["Diagnosing Sales Opportunities"];
    if (skill === required) {
      setResult(`✅ You match the expected competency for ${role}.`);
    } else {
      setResult(`⚠️ Skill gap: You selected ${skill}, but standard is ${required}.`);
    }
  };

  return (
    <main style={{ fontFamily: "Arial, sans-serif", padding: "2rem" }}>
      <h1>🚀 Sales Competency Framework</h1>
      <p>Welcome! Select your role and self-assess your competency.</p>

      <form onSubmit={handleSubmit}>
        <label>
          Company Name:{" "}
          <input type="text" placeholder="Enter your company" required />
        </label>
        <br /><br />

        <label>
          Select Role:{" "}
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="SDR">Sales Development Representative (SDR)</option>
            <option value="AE">Account Executive (AE)</option>
            <option value="Sales Manager / Leader">Sales Manager / Leader</option>
            <option value="SAM">Strategic Account Manager (SAM)</option>
          </select>
        </label>

        <br /><br />
        <fieldset>
          <legend>Diagnosing Sales Opportunities</legend>
          <label>
            <input
              type="radio"
              name="skill"
              value="Beginner"
              onChange={(e) => setSkill(e.target.value)}
            />
            Beginner
          </label>
          <br />
          <label>
            <input
              type="radio"
              name="skill"
              value="Intermediate"
              onChange={(e) => setSkill(e.target.value)}
            />
            Intermediate
          </label>
          <br />
          <label>
            <input
              type="radio"
              name="skill"
              value="Expert"
              onChange={(e) => setSkill(e.target.value)}
            />
            Expert
          </label>
        </fieldset>

        <br />
        <button type="submit">Check Skill Gap</button>
      </form>

      {result && (
        <p style={{ marginTop: "1rem", fontWeight: "bold" }}>{result}</p>
      )}
    </main>
  );
}
