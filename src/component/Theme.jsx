export default function Theme({
  Title = "Color Themes",
  headerColor = "#3f51b5",
  description = "The color themes have been designed to work harmoniously with each other.",
  footerColor = "#3949ab",
}) {
  const container = { padding: 20, fontFamily: "Arial, Helvetica, sans-serif" };
  const title = { textAlign: "center", margin: 0, paddingBottom: 6 };
  const desc = {
    textAlign: "center",
    color: "#444",
    maxWidth: 900,
    margin: "6px auto 18px",
  };
  const grid = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 };
  const card = {
    border: "1px solid #ddd",
    background: "#fff",
    display: "flex",
    flexDirection: "column",
  };
  const list = { listStyle: "none", margin: 0, padding: 0 };
  const listItem = { padding: "18px 20px", borderTop: "1px solid #eee" };

  const sampleItems = [
    { title: "Frozen", desc: "The response to the animations was ridiculous" },
    {
      title: "The Fault in Our Stars",
      desc: "Touching, gripping and genuinely well made",
    },
    { title: "The Avengers", desc: "A huge success for Marvel and Disney" },
  ];

  return (
    <div style={container}>
      <h1 style={title}>{Title}</h1>
      <p style={desc}>{description}</p>

      <div style={grid}>
        <div style={card}>
          <div
            style={{
              background: headerColor,
              color: "#fff",
              padding: 16,
              fontSize: 20,
            }}
          >
            Theme Indigo
          </div>
          <ul style={list}>
            <li style={{ ...listItem, color: headerColor, fontSize: 18 }}>
              Movies 2014
            </li>
            {sampleItems.map((it) => (
              <li key={it.title} style={listItem}>
                <h3 style={{ margin: "4px 0" }}>{it.title}</h3>
                <p style={{ margin: 0, color: "#666" }}>{it.desc}</p>
              </li>
            ))}
          </ul>
          <div style={{ height: 14, background: footerColor }} />
        </div>

        <div style={card}>
          <div
            style={{
              background: "#000",
              color: "#fff",
              padding: 16,
              fontSize: 20,
            }}
          >
            Theme
          </div>
          <ul style={list}>
            <li style={{ ...listItem, color: "#000", fontSize: 18 }}>
              Movies 2014
            </li>
            {sampleItems.map((it) => (
              <li key={it.title + "-dark"} style={listItem}>
                <h3 style={{ margin: "4px 0" }}>{it.title}</h3>
                <p style={{ margin: 0, color: "#666" }}>{it.desc}</p>
              </li>
            ))}
          </ul>
          <div style={{ height: 14, background: "#000" }} />
        </div>
      </div>
    </div>
  );
}
