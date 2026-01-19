import { Link } from "react-router-dom";

export default function Card({ card, onDelete, busy }) {
  return (
    <div style={styles.card}>
      {/* 1. Display Card Image */}
      <div style={styles.imageContainer}>
        {card.card_pic ? (
          <img 
            src={card.card_pic} 
            alt={card.card_name} 
            style={styles.image} 
            onError={(e) => e.target.style.display = 'none'} // Hide if link is broken
          />
        ) : (
          <div style={styles.placeholder}>No Image</div>
        )}
      </div>

      <div style={styles.content}>
        {/* 2. Display Name and ID */}
        <h3 style={styles.name}>{card.card_name}</h3>
        <p style={styles.id}>ID: {card.id}</p>

        {/* 3. Action Buttons */}
        <div style={styles.actions}>
          {/* Edit Button: Links to the edit page */}
          <Link to={`/cards/edit/${card.id}`} style={styles.editBtn}>
            Edit
          </Link>

          {/* Delete Button: Calls the parent's onDelete function */}
          <button 
            onClick={() => onDelete(card)} 
            disabled={busy}
            style={styles.deleteBtn}
          >
            {busy ? "..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

// Inline Styles for Card UI
const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    overflow: "hidden",
    backgroundColor: "white",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    height: "100%", // Ensures full height in grid
  },
  imageContainer: {
    height: "200px",
    backgroundColor: "#f0f0f0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  placeholder: {
    color: "#888",
    fontStyle: "italic",
  },
  content: {
    padding: "15px",
    display: "flex",
    flexDirection: "column",
    flexGrow: 1, // Pushes buttons to the bottom
  },
  name: {
    margin: "0 0 5px 0",
    fontSize: "1.2rem",
    color: "#333",
  },
  id: {
    margin: "0 0 15px 0",
    fontSize: "0.85rem",
    color: "#999",
  },
  actions: {
    marginTop: "auto", // Keeps buttons at the bottom
    display: "flex",
    gap: "10px",
  },
  editBtn: {
    flex: 1,
    textAlign: "center",
    padding: "8px",
    backgroundColor: "#3498db",
    color: "white",
    textDecoration: "none",
    borderRadius: "4px",
    fontSize: "0.9rem",
  },
  deleteBtn: {
    flex: 1,
    padding: "8px",
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "0.9rem",
  }
};