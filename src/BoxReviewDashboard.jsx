import { useState, useEffect } from "react";

const FONTS_URL = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500;600&display=swap";

const BOX_ITEMS = [
  {
    id: 1,
    brand: "Z SUPPLY",
    name: "The Perfect Tee",
    price: 48,
    size: "M",
    color: "Dusty Rose",
    category: "Tops",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
    stylistNote: "A go-to basic that pairs with everything. The relaxed fit is super flattering!",
  },
  {
    id: 2,
    brand: "KUT FROM THE KLOTH",
    name: "Diana Skinny Jean",
    price: 89,
    size: "8",
    color: "Dark Wash",
    category: "Bottoms",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=500&fit=crop",
    stylistNote: "These have the perfect amount of stretch. They'll look amazing with the Z Supply tee!",
  },
  {
    id: 3,
    brand: "DOLCE VITA",
    name: "Zina Sneaker",
    price: 130,
    size: "8.5",
    color: "White / Gold",
    category: "Shoes",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=500&fit=crop",
    stylistNote: "Dress them up or down — these go with jeans, dresses, literally everything.",
  },
  {
    id: 4,
    brand: "VELVET",
    name: "Lex Pullover Sweater",
    price: 186,
    size: "M",
    color: "Oatmeal",
    category: "Tops",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop",
    stylistNote: "Luxuriously soft and perfect for layering. The neutral tone matches your style profile!",
  },
  {
    id: 5,
    brand: "GOOD AMERICAN",
    name: "Wrap Midi Dress",
    price: 159,
    size: "M",
    color: "Black",
    category: "Dresses",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop",
    stylistNote: "Date night ready! The wrap silhouette is universally flattering. Paired it thinking of your 'Night Out' occasion pick.",
  },
  {
    id: 6,
    brand: "GORJANA",
    name: "Parker Layered Necklace",
    price: 65,
    size: "OS",
    color: "Gold",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=500&fit=crop",
    stylistNote: "The finishing touch — this goes with every outfit in your box!",
  },
];

const palette = {
  bg: "#FAF7F4",
  card: "#FFFFFF",
  accent: "#2C2C2C",
  text: "#2C2C2C",
  textMuted: "#8A8480",
  textLight: "#B5B0AB",
  soft: "#E8E2DA",
  border: "#EBE6E0",
  keep: "#4A7C6F",
  keepBg: "#EDF5F1",
  keepBorder: "#C2DDD3",
  returnColor: "#C4908A",
  returnBg: "#FBF0EE",
  returnBorder: "#E8C9C4",
  gold: "#B8956A",
  goldBg: "#FDF6EE",
  discount: "#4A7C6F",
};

export default function BoxReviewDashboard() {
  const [decisions, setDecisions] = useState({});
  const [expandedNote, setExpandedNote] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONTS_URL;
    document.head.appendChild(link);

    const styleEl = document.createElement("style");
    styleEl.textContent = `
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes slideDown {
        from { opacity: 0; max-height: 0; }
        to { opacity: 1; max-height: 100px; }
      }
      @keyframes pop {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
      }
      @keyframes confettiFall {
        0% { transform: translateY(-10px) rotate(0deg); opacity: 1; }
        100% { transform: translateY(60px) rotate(360deg); opacity: 0; }
      }
      @keyframes shimmer {
        0% { background-position: -200% center; }
        100% { background-position: 200% center; }
      }
      button { cursor: pointer; font-family: 'DM Sans', sans-serif; }
      button:hover { opacity: 0.9; }
      *::-webkit-scrollbar { width: 4px; }
      *::-webkit-scrollbar-thumb { background: ${palette.soft}; border-radius: 2px; }
    `;
    document.head.appendChild(styleEl);
    return () => {
      document.head.removeChild(link);
      document.head.removeChild(styleEl);
    };
  }, []);

  const setDecision = (id, decision) => {
    setDecisions((prev) => {
      const newDecisions = { ...prev };
      if (prev[id] === decision) {
        delete newDecisions[id];
      } else {
        newDecisions[id] = decision;
      }

      const keepCount = Object.values(newDecisions).filter((d) => d === "keep").length;
      if (keepCount === 4 && decision === "keep" && prev[id] !== "keep") {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 2000);
      }

      return newDecisions;
    });
  };

  const keptItems = BOX_ITEMS.filter((item) => decisions[item.id] === "keep");
  const returnedItems = BOX_ITEMS.filter((item) => decisions[item.id] === "return");
  const undecidedItems = BOX_ITEMS.filter((item) => !decisions[item.id]);
  const keepCount = keptItems.length;
  const hasDiscount = keepCount >= 4;
  const subtotal = keptItems.reduce((sum, item) => sum + item.price, 0);
  const discount = hasDiscount ? subtotal * 0.1 : 0;
  const total = subtotal - discount;
  const stylingFee = 20;
  const stylingCredit = keepCount > 0 ? Math.min(stylingFee, total) : 0;
  const finalTotal = total - stylingCredit + (keepCount > 0 ? 0 : stylingFee);
  const allDecided = Object.keys(decisions).length === BOX_ITEMS.length;
  const progressPct = (Object.keys(decisions).length / BOX_ITEMS.length) * 100;

  const confettiColors = ["#4A7C6F", "#B8956A", "#C4908A", "#E8E2DA", "#2C2C2C"];

  return (
    <div style={{
      minHeight: "100vh",
      background: palette.bg,
      fontFamily: "'DM Sans', sans-serif",
      color: palette.text,
      padding: "24px 16px",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Confetti */}
      {showConfetti && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, pointerEvents: "none", zIndex: 100 }}>
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={i} style={{
              position: "absolute",
              top: `${Math.random() * 30}%`,
              left: `${Math.random() * 100}%`,
              width: 8,
              height: 8,
              borderRadius: Math.random() > 0.5 ? "50%" : "1px",
              background: confettiColors[i % confettiColors.length],
              animation: `confettiFall ${1 + Math.random() * 2}s ease-out forwards`,
              animationDelay: `${Math.random() * 0.5}s`,
            }} />
          ))}
        </div>
      )}

      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32, animation: "fadeUp 0.5s ease forwards" }}>
          <div style={{
            fontSize: 12,
            fontWeight: 500,
            color: palette.gold,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            marginBottom: 8,
          }}>
            TRENDSEND
          </div>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 38,
            fontWeight: 400,
            marginBottom: 8,
            letterSpacing: "-0.01em",
          }}>
            Your April Box
          </h1>
          <p style={{ fontSize: 15, color: palette.textMuted, fontWeight: 300 }}>
            Styled by <strong style={{ fontWeight: 500 }}>Jessica M.</strong> · 6 items curated for you
          </p>
        </div>

        {/* Progress */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 32,
          padding: "12px 20px",
          background: palette.card,
          borderRadius: 12,
          border: `1px solid ${palette.border}`,
        }}>
          <div style={{ fontSize: 13, color: palette.textMuted, whiteSpace: "nowrap", fontWeight: 400 }}>
            {Object.keys(decisions).length} of {BOX_ITEMS.length} reviewed
          </div>
          <div style={{ flex: 1, height: 4, background: palette.soft, borderRadius: 2, overflow: "hidden" }}>
            <div style={{
              width: `${progressPct}%`,
              height: "100%",
              background: palette.accent,
              borderRadius: 2,
              transition: "width 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
            }} />
          </div>
          {allDecided && (
            <div style={{ fontSize: 13, color: palette.keep, fontWeight: 500 }}>
              ✓ All done
            </div>
          )}
        </div>

        <div style={{ display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap" }}>
          {/* Items List */}
          <div style={{ flex: "1 1 520px", minWidth: 0 }}>
            {BOX_ITEMS.map((item, idx) => {
              const decision = decisions[item.id];
              const borderColor = decision === "keep" ? palette.keepBorder : decision === "return" ? palette.returnBorder : palette.border;
              const bgTint = decision === "keep" ? palette.keepBg : decision === "return" ? palette.returnBg : palette.card;

              return (
                <div key={item.id} style={{
                  background: bgTint,
                  border: `1.5px solid ${borderColor}`,
                  borderRadius: 14,
                  padding: 18,
                  marginBottom: 14,
                  display: "flex",
                  gap: 16,
                  transition: "all 0.3s ease",
                  animation: `fadeUp 0.5s ease forwards`,
                  animationDelay: `${idx * 0.08}s`,
                  opacity: 0,
                  animationFillMode: "forwards",
                }}>
                  {/* Image */}
                  <div style={{
                    width: 110,
                    minWidth: 110,
                    height: 140,
                    borderRadius: 10,
                    overflow: "hidden",
                    background: palette.soft,
                    flexShrink: 0,
                  }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        filter: decision === "return" ? "grayscale(0.4) opacity(0.7)" : "none",
                        transition: "filter 0.3s ease",
                      }}
                    />
                  </div>

                  {/* Details */}
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", minWidth: 0 }}>
                    <div>
                      <div style={{
                        fontSize: 11,
                        fontWeight: 500,
                        color: palette.textLight,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        marginBottom: 4,
                      }}>
                        {item.brand}
                      </div>
                      <div style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: 20,
                        fontWeight: 500,
                        marginBottom: 4,
                        lineHeight: 1.2,
                      }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: 13, color: palette.textMuted, marginBottom: 6 }}>
                        {item.color} · Size {item.size} · {item.category}
                      </div>
                      <div style={{
                        fontSize: 17,
                        fontWeight: 600,
                        color: decision === "return" ? palette.textLight : palette.text,
                        textDecoration: decision === "return" ? "line-through" : "none",
                        transition: "all 0.3s ease",
                      }}>
                        ${item.price}
                        {hasDiscount && decision === "keep" && (
                          <span style={{
                            fontSize: 13,
                            fontWeight: 500,
                            color: palette.discount,
                            marginLeft: 8,
                          }}>
                            → ${(item.price * 0.9).toFixed(0)} with 10% off
                          </span>
                        )}
                      </div>

                      {/* Stylist Note */}
                      <button
                        onClick={() => setExpandedNote(expandedNote === item.id ? null : item.id)}
                        style={{
                          background: "none",
                          border: "none",
                          padding: 0,
                          fontSize: 12,
                          color: palette.gold,
                          fontWeight: 500,
                          marginTop: 6,
                          letterSpacing: "0.02em",
                          display: "flex",
                          alignItems: "center",
                          gap: 4,
                        }}
                      >
                        💬 Stylist note {expandedNote === item.id ? "▴" : "▾"}
                      </button>
                      {expandedNote === item.id && (
                        <div style={{
                          fontSize: 13,
                          color: palette.textMuted,
                          fontStyle: "italic",
                          fontWeight: 300,
                          marginTop: 6,
                          padding: "8px 12px",
                          background: palette.goldBg,
                          borderRadius: 8,
                          lineHeight: 1.5,
                          animation: "slideDown 0.3s ease forwards",
                        }}>
                          "{item.stylistNote}"
                        </div>
                      )}
                    </div>

                    {/* Keep / Return buttons */}
                    <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                      <button
                        onClick={() => setDecision(item.id, "keep")}
                        style={{
                          flex: 1,
                          padding: "10px 16px",
                          borderRadius: 8,
                          border: `1.5px solid ${decision === "keep" ? palette.keep : palette.border}`,
                          background: decision === "keep" ? palette.keep : "transparent",
                          color: decision === "keep" ? "#fff" : palette.text,
                          fontSize: 13,
                          fontWeight: 500,
                          transition: "all 0.25s ease",
                          animation: decision === "keep" ? "pop 0.3s ease" : "none",
                        }}
                      >
                        {decision === "keep" ? "✓ Keeping" : "Keep"}
                      </button>
                      <button
                        onClick={() => setDecision(item.id, "return")}
                        style={{
                          flex: 1,
                          padding: "10px 16px",
                          borderRadius: 8,
                          border: `1.5px solid ${decision === "return" ? palette.returnColor : palette.border}`,
                          background: decision === "return" ? palette.returnColor : "transparent",
                          color: decision === "return" ? "#fff" : palette.text,
                          fontSize: 13,
                          fontWeight: 500,
                          transition: "all 0.25s ease",
                        }}
                      >
                        {decision === "return" ? "✓ Returning" : "Return"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary Sidebar */}
          <div style={{
            flex: "0 0 280px",
            position: "sticky",
            top: 24,
            animation: "fadeUp 0.6s ease forwards",
          }}>
            <div style={{
              background: palette.card,
              border: `1px solid ${palette.border}`,
              borderRadius: 14,
              padding: 22,
              marginBottom: 14,
            }}>
              <h3 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 22,
                fontWeight: 500,
                marginBottom: 18,
              }}>
                Order Summary
              </h3>

              {keptItems.length === 0 ? (
                <p style={{ fontSize: 14, color: palette.textMuted, fontWeight: 300, lineHeight: 1.5 }}>
                  Items you choose to keep will appear here.
                </p>
              ) : (
                <>
                  {keptItems.map((item) => (
                    <div key={item.id} style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "8px 0",
                      borderBottom: `1px solid ${palette.border}`,
                      fontSize: 14,
                    }}>
                      <div>
                        <div style={{ fontWeight: 500 }}>{item.name}</div>
                        <div style={{ fontSize: 12, color: palette.textMuted }}>{item.brand}</div>
                      </div>
                      <div style={{ fontWeight: 500, whiteSpace: "nowrap" }}>${item.price}</div>
                    </div>
                  ))}

                  <div style={{ marginTop: 16 }}>
                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 14,
                      color: palette.textMuted,
                      marginBottom: 8,
                    }}>
                      <span>Subtotal ({keepCount} items)</span>
                      <span>${subtotal}</span>
                    </div>

                    {hasDiscount && (
                      <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 14,
                        color: palette.discount,
                        fontWeight: 500,
                        marginBottom: 8,
                        animation: "pop 0.3s ease",
                      }}>
                        <span>10% multi-item discount</span>
                        <span>-${discount.toFixed(2)}</span>
                      </div>
                    )}

                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 14,
                      color: palette.textMuted,
                      marginBottom: 8,
                    }}>
                      <span>$20 styling fee credit</span>
                      <span>-${stylingCredit.toFixed(2)}</span>
                    </div>

                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 18,
                      fontWeight: 600,
                      paddingTop: 12,
                      borderTop: `2px solid ${palette.accent}`,
                      marginTop: 8,
                    }}>
                      <span>Total</span>
                      <span>${finalTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Discount nudge */}
            {!hasDiscount && keepCount > 0 && (
              <div style={{
                background: palette.goldBg,
                border: `1px solid ${palette.gold}33`,
                borderRadius: 12,
                padding: "14px 16px",
                marginBottom: 14,
                animation: "fadeUp 0.3s ease forwards",
              }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: palette.gold, marginBottom: 4 }}>
                  ✨ {4 - keepCount} more to unlock 10% off
                </div>
                <div style={{ fontSize: 12, color: palette.textMuted, lineHeight: 1.4 }}>
                  Keep 4+ items and save 10% on your entire order!
                </div>
              </div>
            )}

            {hasDiscount && (
              <div style={{
                background: palette.keepBg,
                border: `1px solid ${palette.keepBorder}`,
                borderRadius: 12,
                padding: "14px 16px",
                marginBottom: 14,
                animation: "pop 0.3s ease",
              }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: palette.keep }}>
                  🎉 10% discount applied!
                </div>
                <div style={{ fontSize: 12, color: palette.textMuted, marginTop: 2 }}>
                  You're saving ${discount.toFixed(2)} on this order.
                </div>
              </div>
            )}

            {/* Checkout button */}
            <button
              disabled={!allDecided || keepCount === 0}
              style={{
                width: "100%",
                padding: "16px",
                borderRadius: 100,
                border: "none",
                background: allDecided && keepCount > 0 ? palette.accent : palette.soft,
                color: allDecided && keepCount > 0 ? "#fff" : palette.textMuted,
                fontSize: 15,
                fontWeight: 500,
                letterSpacing: "0.04em",
                cursor: allDecided && keepCount > 0 ? "pointer" : "not-allowed",
                transition: "all 0.3s ease",
              }}
            >
              {!allDecided
                ? `Review ${undecidedItems.length} more item${undecidedItems.length !== 1 ? "s" : ""}`
                : keepCount === 0
                ? "Return All Items"
                : `Checkout · $${finalTotal.toFixed(2)}`}
            </button>

            {/* Return info */}
            {returnedItems.length > 0 && (
              <div style={{
                textAlign: "center",
                fontSize: 12,
                color: palette.textMuted,
                marginTop: 12,
                lineHeight: 1.4,
              }}>
                {returnedItems.length} item{returnedItems.length !== 1 ? "s" : ""} to return — use the prepaid bag included in your box
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}