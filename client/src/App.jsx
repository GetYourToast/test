import { useState, useRef } from "react";

export default function App() {
  const [description, setDescription] = useState("");
  const [messages, setMessages] = useState([]);
  const [running, setRunning] = useState(false);

  const intervalRef = useRef(null);

  const startGeneration = () => {
    if (!description.trim()) {
      alert("Please enter a description");
      return;
    }

    if (running) return;

    setRunning(true);

    intervalRef.current = setInterval(async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/generate`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            description,
            previous: messages || [],
          }),
        });

        if (!res.ok) {
          throw new Error("Backend error");
        }

        const data = await res.json();

        if (data.message) {
          setMessages((prev) => [...prev, data.message]);
        }
      } catch (err) {
        console.error("Fetch error:", err);
      }
    }, 2500);
  };

  const stopGeneration = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setRunning(false);
  };

  return (
    <div style={styles.container}>
      <h2>🍞 Get Your Toast (Test App)</h2>

      <textarea
        placeholder="Describe how you feel..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={4}
        style={styles.textarea}
        disabled={running}
      />

      <div style={{ marginTop: 10 }}>
        <button onClick={startGeneration} disabled={running}>
          Start
        </button>
        <button onClick={stopGeneration} style={{ marginLeft: 10 }}>
          Stop
        </button>
      </div>

      <hr />

      <h3>Generated Affirmations</h3>

      {messages.length === 0 && <p>No messages yet.</p>}

      <ul style={styles.list}>
        {messages.map((msg, index) => (
          <li key={index} style={styles.item}>
            {msg}
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    padding: 20,
    maxWidth: 600,
    margin: "0 auto",
    fontFamily: "Arial, sans-serif",
  },
  textarea: {
    width: "100%",
    padding: 10,
    fontSize: 14,
  },
  list: {
    paddingLeft: 20,
  },
  item: {
    marginBottom: 12,
    lineHeight: 1.5,
  },
};
