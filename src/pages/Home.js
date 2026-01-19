import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main style={styles.container}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <h1 style={styles.title}>Welcome to Card Manager</h1>
        <p style={styles.subtitle}>
          Organize, view, and manage your collection in one place.
        </p>
        
        {/* Call to Action Button */}
        {/* Note: Ensure the 'to' prop matches the path defined in your App.js router */}
        <Link to="/cards" style={styles.ctaButton}>
          Go to Card List
        </Link>
      </section>

      {/* Instructions Section */}
      <section style={styles.instructionsBox}>
        <h3 style={styles.instructionsTitle}>How to use this app:</h3>
        <ul style={styles.list}>
          <li style={styles.listItem}>
            <strong>View:</strong> Click the button above to see your full collection.
          </li>
          <li style={styles.listItem}>
            <strong>Manage:</strong> You can delete cards directly from the list view.
          </li>
          <li style={styles.listItem}>
            <strong>Navigate:</strong> Use the navigation links to move between pages.
          </li>
        </ul>
      </section>
    </main>
  );
}

// Inline Styles for a Landing Page look
const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "60px 20px",
    fontFamily: "Arial, sans-serif",
    color: "#333",
  },
  hero: {
    textAlign: "center",
    marginBottom: "50px",
  },
  title: {
    fontSize: "3rem",
    marginBottom: "10px",
    color: "#2c3e50",
  },
  subtitle: {
    fontSize: "1.2rem",
    color: "#666",
    marginBottom: "30px",
  },
  ctaButton: {
    display: "inline-block",
    padding: "12px 30px",
    backgroundColor: "#007bff",
    color: "white",
    textDecoration: "none",
    fontSize: "1.1rem",
    fontWeight: "bold",
    borderRadius: "25px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    transition: "background-color 0.2s",
  },
  instructionsBox: {
    maxWidth: "600px",
    width: "100%",
    backgroundColor: "#f8f9fa",
    padding: "30px",
    borderRadius: "10px",
    border: "1px solid #e9ecef",
  },
  instructionsTitle: {
    marginTop: 0,
    borderBottom: "2px solid #dee2e6",
    paddingBottom: "10px",
    marginBottom: "20px",
  },
  list: {
    paddingLeft: "20px",
    lineHeight: "1.6",
  },
  listItem: {
    marginBottom: "10px",
  },
};