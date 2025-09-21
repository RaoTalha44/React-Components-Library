import { useState } from "react";
import { GlassButton, GlassCard, GlassModal } from "./components";

function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div style={{ padding: "2rem", background: "#1a1a1a", minHeight: "100vh" }}>
      <GlassCard>
        <h2>VPN Status</h2>
        <GlassButton label="Start" onClick={() => setShowModal(true)} />
      </GlassCard>

      <GlassModal show={showModal} onClose={() => setShowModal(false)}>
        <h3>Connected to United States</h3>
        <GlassButton label="Stop" onClick={() => setShowModal(false)} />
      </GlassModal>
    </div>
  );
}

export default App;
