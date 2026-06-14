"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

const VapeScene = dynamic(() => import("./components/VapeScene"), { ssr: false });

const products = [
  {
    id: 1,
    name: "OG Kush",
    type: "Indica",
    thc: "89%",
    terpenes: ["Myrcen", "Limonen", "Caryophyllen"],
    desc: "Tiefe Entspannung. Erdige Note mit Pinie und Zitrus. Perfekt für den Abend.",
    color: "#4ade80",
    price: "49",
  },
  {
    id: 2,
    name: "Sour Diesel",
    type: "Sativa",
    thc: "91%",
    terpenes: ["Terpinolen", "Myrcen", "Ocimen"],
    desc: "Energetisierend und fokussiert. Kraftvoller Diesel-Geschmack. Tagsüber.",
    color: "#fbbf24",
    price: "52",
  },
  {
    id: 3,
    name: "Wedding Cake",
    type: "Hybrid",
    thc: "87%",
    terpenes: ["Caryophyllen", "Limonen", "Myrcen"],
    desc: "Ausgewogene Euphorie. Vanille und Erdbeere. Für jeden Anlass.",
    color: "#f472b6",
    price: "54",
  },
  {
    id: 4,
    name: "Blue Dream",
    type: "Sativa",
    thc: "85%",
    terpenes: ["Myrcen", "Pinen", "Caryophyllen"],
    desc: "Sanfte Kreativität. Blaubeere und süße Beeren. Ausgewogen.",
    color: "#60a5fa",
    price: "47",
  },
  {
    id: 5,
    name: "Gelato #33",
    type: "Hybrid",
    thc: "93%",
    terpenes: ["Caryophyllen", "Limonen", "Humulen"],
    desc: "Premium-Erlebnis. Süß, cremig, fruchtig. Entspannung & Euphorie.",
    color: "#a78bfa",
    price: "59",
  },
  {
    id: 6,
    name: "Northern Lights",
    type: "Indica",
    thc: "88%",
    terpenes: ["Myrcen", "Caryophyllen", "Pinen"],
    desc: "Klassiker. Süßlich-würzig. Vollständige Körperentspannung. Nacht.",
    color: "#34d399",
    price: "51",
  },
];

const typeColors: Record<string, string> = {
  Indica: "#86efac",
  Sativa: "#fde68a",
  Hybrid: "#c4b5fd",
};

export default function Home() {
  const [selected, setSelected] = useState<number | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const [filter, setFilter] = useState<string>("Alle");

  const filters = ["Alle", "Indica", "Sativa", "Hybrid"];
  const filtered = filter === "Alle" ? products : products.filter((p) => p.type === filter);

  return (
    <div style={{ background: "#080808", minHeight: "100vh", color: "#f0f0f0" }}>
      {/* Navigation */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "20px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid #111",
          backdropFilter: "blur(20px)",
          background: "rgba(8,8,8,0.85)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "#86efac",
              display: "inline-block",
              boxShadow: "0 0 10px #86efac",
            }}
          />
          <span style={{ fontWeight: 700, fontSize: "18px", letterSpacing: "3px" }}>
            HAZE
          </span>
        </div>

        <div style={{ display: "flex", gap: "32px", fontSize: "13px", color: "#888" }}>
          <a href="#products" style={{ color: "#888", textDecoration: "none" }}>
            Produkte
          </a>
          <a href="#about" style={{ color: "#888", textDecoration: "none" }}>
            Über uns
          </a>
          <a href="#quality" style={{ color: "#888", textDecoration: "none" }}>
            Qualität
          </a>
        </div>

        <button
          onClick={() => setCartCount((c) => c + 1)}
          style={{
            background: "transparent",
            border: "1px solid #222",
            color: "#f0f0f0",
            padding: "8px 20px",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "13px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span>Warenkorb</span>
          {cartCount > 0 && (
            <span
              style={{
                background: "#86efac",
                color: "#080808",
                borderRadius: "50%",
                width: "18px",
                height: "18px",
                fontSize: "11px",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {cartCount}
            </span>
          )}
        </button>
      </nav>

      {/* Hero */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "120px 40px 80px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: "absolute",
            top: "40%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(134,239,172,0.04) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div className="fade-up fade-up-delay-1">
          <span
            style={{
              fontSize: "11px",
              letterSpacing: "4px",
              color: "#86efac",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "24px",
            }}
          >
            Premium THC Vaporizer
          </span>
        </div>

        <div
          className="fade-up fade-up-delay-2"
          style={{ width: "100%", maxWidth: "900px", marginBottom: "16px" }}
        >
          <VapeScene />
        </div>

        <p
          className="fade-up fade-up-delay-3"
          style={{
            fontSize: "16px",
            color: "#666",
            maxWidth: "480px",
            lineHeight: 1.8,
            marginBottom: "48px",
          }}
        >
          Lab-zertifizierte THC-Kartuschen mit sortenreinen Terpenprofilen.
          Keine Zusatzstoffe. Kein Schnitt. Nur Perfektion.
        </p>

        <div
          className="fade-up fade-up-delay-4"
          style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}
        >
          <a
            href="#products"
            style={{
              background: "#86efac",
              color: "#080808",
              padding: "14px 36px",
              borderRadius: "4px",
              fontWeight: 700,
              fontSize: "14px",
              textDecoration: "none",
              letterSpacing: "1px",
            }}
          >
            ENTDECKEN
          </a>
          <a
            href="#quality"
            style={{
              background: "transparent",
              color: "#888",
              padding: "14px 36px",
              border: "1px solid #222",
              borderRadius: "4px",
              fontSize: "14px",
              textDecoration: "none",
              letterSpacing: "1px",
            }}
          >
            QUALITÄT
          </a>
        </div>

        {/* Stats */}
        <div
          className="fade-up fade-up-delay-5"
          style={{
            display: "flex",
            gap: "60px",
            marginTop: "80px",
            padding: "32px 60px",
            border: "1px solid #111",
            borderRadius: "8px",
            background: "rgba(255,255,255,0.01)",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {[
            { num: "100%", label: "Lab-getestet" },
            { num: "0%", label: "Zusatzstoffe" },
            { num: "6", label: "Sorten" },
            { num: ">85%", label: "THC-Reinheit" },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <div
                style={{ fontSize: "28px", fontWeight: 700, color: "#86efac" }}
              >
                {stat.num}
              </div>
              <div style={{ fontSize: "12px", color: "#555", letterSpacing: "1px" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section
        id="products"
        style={{ padding: "100px 40px", maxWidth: "1200px", margin: "0 auto" }}
      >
        <div style={{ marginBottom: "60px" }}>
          <span
            style={{
              fontSize: "11px",
              letterSpacing: "4px",
              color: "#86efac",
              textTransform: "uppercase",
            }}
          >
            Sortiment
          </span>
          <h2
            style={{
              fontSize: "48px",
              fontWeight: 200,
              letterSpacing: "-1px",
              marginTop: "12px",
              marginBottom: "32px",
            }}
          >
            Unsere Sorten
          </h2>

          {/* Filter */}
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: "8px 20px",
                  border: filter === f ? "1px solid #86efac" : "1px solid #222",
                  background: filter === f ? "rgba(134,239,172,0.1)" : "transparent",
                  color: filter === f ? "#86efac" : "#555",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "13px",
                  letterSpacing: "1px",
                  transition: "all 0.2s",
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "1px",
            background: "#111",
            border: "1px solid #111",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          {filtered.map((product) => (
            <div
              key={product.id}
              className="glow-card"
              onClick={() =>
                setSelected(selected === product.id ? null : product.id)
              }
              style={{
                padding: "40px",
                background:
                  selected === product.id ? "rgba(255,255,255,0.03)" : "#0d0d0d",
                cursor: "pointer",
                transition: "all 0.3s ease",
                borderLeft:
                  selected === product.id
                    ? `2px solid ${product.color}`
                    : "2px solid transparent",
              }}
            >
              {/* Top row */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "24px",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "10px",
                      letterSpacing: "3px",
                      color: typeColors[product.type],
                      textTransform: "uppercase",
                      marginBottom: "8px",
                    }}
                  >
                    {product.type}
                  </div>
                  <div style={{ fontSize: "24px", fontWeight: 300 }}>
                    {product.name}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontSize: "28px",
                      fontWeight: 700,
                      color: product.color,
                    }}
                  >
                    {product.thc}
                  </div>
                  <div style={{ fontSize: "10px", color: "#444", letterSpacing: "1px" }}>
                    THC
                  </div>
                </div>
              </div>

              <p style={{ fontSize: "14px", color: "#666", lineHeight: 1.7, marginBottom: "24px" }}>
                {product.desc}
              </p>

              {/* Terpenes */}
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "24px" }}>
                {product.terpenes.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: "10px",
                      padding: "4px 10px",
                      border: "1px solid #1e1e1e",
                      borderRadius: "2px",
                      color: "#444",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Price + CTA */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingTop: "20px",
                  borderTop: "1px solid #141414",
                }}
              >
                <div>
                  <span style={{ fontSize: "22px", fontWeight: 600 }}>
                    €{product.price}
                  </span>
                  <span style={{ fontSize: "12px", color: "#444" }}> / 1g</span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCartCount((c) => c + 1);
                  }}
                  style={{
                    background: selected === product.id ? product.color : "transparent",
                    color: selected === product.id ? "#080808" : "#555",
                    border: `1px solid ${selected === product.id ? product.color : "#222"}`,
                    padding: "10px 24px",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "1px",
                    transition: "all 0.2s",
                  }}
                >
                  IN DEN WARENKORB
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quality Section */}
      <section
        id="quality"
        style={{
          padding: "100px 40px",
          borderTop: "1px solid #111",
          borderBottom: "1px solid #111",
          background: "rgba(134,239,172,0.01)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "80px",
              alignItems: "center",
            }}
          >
            <div>
              <span
                style={{
                  fontSize: "11px",
                  letterSpacing: "4px",
                  color: "#86efac",
                  textTransform: "uppercase",
                }}
              >
                Versprechen
              </span>
              <h2
                style={{
                  fontSize: "42px",
                  fontWeight: 200,
                  letterSpacing: "-1px",
                  marginTop: "12px",
                  marginBottom: "24px",
                  lineHeight: 1.2,
                }}
              >
                Qualität die
                <br />
                man spürt.
              </h2>
              <p style={{ color: "#555", lineHeight: 1.9, fontSize: "15px" }}>
                Jede Kartusche durchläuft unabhängige Labortests auf Reinheit,
                Potenz und Sicherheit. Wir verwenden ausschließlich sortenreines
                Live-Resin mit natürlichen Terpenprofilen — kein PG, kein VG,
                kein MCT-Öl.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1px",
                background: "#111",
                border: "1px solid #111",
                borderRadius: "8px",
                overflow: "hidden",
              }}
            >
              {[
                { icon: "◈", title: "Reines Live-Resin", desc: "Kaltextraktion. Keine Lösungsmittelrückstände." },
                { icon: "◉", title: "Laboranalyse", desc: "Vollständiger COA bei jeder Charge." },
                { icon: "◆", title: "Natürliche Terpene", desc: "Sortenspezifisch. Nie synthetisch." },
                { icon: "○", title: "Keramik-Coil", desc: "Gleichmäßige Verdampfung. Kein Verbrennen." },
              ].map((item) => (
                <div
                  key={item.title}
                  style={{
                    padding: "32px",
                    background: "#0d0d0d",
                  }}
                >
                  <div
                    style={{
                      fontSize: "24px",
                      color: "#86efac",
                      marginBottom: "12px",
                    }}
                  >
                    {item.icon}
                  </div>
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 600,
                      marginBottom: "8px",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {item.title}
                  </div>
                  <div style={{ fontSize: "12px", color: "#444", lineHeight: 1.6 }}>
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        style={{ padding: "100px 40px", maxWidth: "800px", margin: "0 auto" }}
      >
        <span
          style={{
            fontSize: "11px",
            letterSpacing: "4px",
            color: "#86efac",
            textTransform: "uppercase",
          }}
        >
          Über HAZE
        </span>
        <h2
          style={{
            fontSize: "42px",
            fontWeight: 200,
            letterSpacing: "-1px",
            marginTop: "12px",
            marginBottom: "32px",
            lineHeight: 1.2,
          }}
        >
          Gegründet von
          <br />
          Enthusiasten.
        </h2>
        <p style={{ color: "#555", lineHeight: 1.9, fontSize: "15px", marginBottom: "24px" }}>
          HAZE entstand aus dem Anspruch, das beste Vape-Erlebnis zu schaffen — ohne
          Kompromisse bei Reinheit oder Transparenz. Wir arbeiten direkt mit
          lizenzierten Produzenten zusammen und kontrollieren jeden Schritt der
          Produktion.
        </p>
        <p style={{ color: "#444", lineHeight: 1.9, fontSize: "15px" }}>
          Jede Sorte wird sorgfältig kuriert. Jede Charge getestet. Jeder Kauf
          kommt mit vollständiger Laboranalyse.
        </p>
      </section>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid #111",
          padding: "40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "#86efac",
              display: "inline-block",
            }}
          />
          <span style={{ fontWeight: 700, letterSpacing: "3px", fontSize: "14px" }}>
            HAZE
          </span>
        </div>

        <div style={{ fontSize: "12px", color: "#333" }}>
          Nur für Erwachsene ab 18 Jahren. Nur in legal regulierten Märkten verfügbar.
        </div>

        <div style={{ fontSize: "12px", color: "#333" }}>
          © 2025 HAZE GmbH
        </div>
      </footer>
    </div>
  );
}
