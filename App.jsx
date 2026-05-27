export default function App() {
  return (
    <div style={{ minHeight: "100vh", background: "black", color: "white" }}>
      <section
        style={{
          textAlign: "center",
          padding: "80px 20px",
          background:
            "linear-gradient(to bottom, #3b0000, #000000)"
        }}
      >
        <img
          src="/logo-vcl.png"
          alt="VCL Logo"
          style={{
            width: "220px",
            marginBottom: "20px"
          }}
        />

        <h1
          style={{
            fontSize: "64px",
            margin: "0",
            color: "#ff1e1e",
            fontWeight: "900"
          }}
        >
          VCL
        </h1>

        <h2
          style={{
            fontSize: "36px",
            marginTop: "10px"
          }}
        >
          VALOR CHAMPIONS LEAGUE
        </h2>

        <p
          style={{
            maxWidth: "700px",
            margin: "20px auto",
            color: "#cccccc",
            lineHeight: "1.7"
          }}
        >
          Welcome to the ultimate esports tournament platform.
          Join competitive matches and become champions.
        </p>

        <button
          style={{
            padding: "14px 30px",
            borderRadius: "12px",
            border: "none",
            background: "#ff1e1e",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          JOIN TOURNAMENT
        </button>
      </section>
    </div>
  );
}
