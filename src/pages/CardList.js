import { useEffect, useState } from "react";
import Card from "../components/Card";
import { getCards, deleteCard } from "../services/api";

export default function CardList() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(""); // Tracks specific card being deleted

  // 1. Fetch cards on mount
  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const data = await getCards();
        setCards(data);
      } catch (err) {
        setError(err.message || "Failed to load cards");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // 2. Handle Delete
  const handleDelete = async (card) => {
    // Prevent double-clicking
    if (busyId) return;

    if (window.confirm(`Are you sure you want to delete "${card.title || 'this card'}"?`)) {
      setBusyId(card.id); // Mark this specific card as busy
      try {
        await deleteCard(card.id);
        // Remove card from local state on success
        setCards((prevCards) => prevCards.filter((c) => c.id !== card.id));
      } catch (err) {
        alert("Failed to delete card: " + err.message);
      } finally {
        setBusyId(null);
      }
    }
  };

  // 3. Handle Loading and Error States
  if (loading) return <div className="status-msg">Loading cards...</div>;
  if (error) return <div className="status-msg error">Error: {error}</div>;

  return (
    <main style={styles.gridContainer}>
      {cards.length === 0 ? (
        <p>No cards available.</p>
      ) : (
        cards.map((card) => (
          <div key={card.id} style={styles.gridItem}>
            {/* Display the Card Component */}
            <Card {...card} />
            
            {/* Delete Button */}
            <button 
              onClick={() => handleDelete(card)} 
              disabled={busyId === card.id}
              style={styles.deleteButton}
            >
              {busyId === card.id ? "Deleting..." : "Delete"}
            </button>
          </div>
        ))
      )}
    </main>
  );
}

// 4. Simple Inline Styles for Grid UI
const styles = {
  gridContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "20px",
    padding: "20px",
  },
  gridItem: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    border: "1px solid #ddd",
    padding: "15px",
    borderRadius: "8px",
    backgroundColor: "#fff",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
  },
  deleteButton: {
    padding: "8px 12px",
    backgroundColor: "#ff4d4f",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    alignSelf: "flex-end", // Align button to the right
  }
};