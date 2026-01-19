import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CardForm from "../components/CardForm";
import { addCard } from "../services/api";

export default function AddCard() {
  const navigate = useNavigate();
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState(null);

  // Function passed down to CardForm to handle the actual submission
  const handleSubmit = async (formData) => {
    setIsBusy(true);
    setError(null);

    try {
      // 1. Send data to API
      await addCard(formData);
      
      // 2. Redirect to the list page on success
      navigate("/cards"); 
    } catch (err) {
      // 3. Handle errors
      setError(err.message || "Something went wrong while adding the card.");
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <main style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Add New Card</h2>
        
        {/* Error Message Display */}
        {error && <div style={styles.errorBox}>{error}</div>}
        
        {/* Busy/Loading Message (Optional overlay) */}
        {isBusy && <p style={styles.loadingText}>Saving card...</p>}

        {/* The Reusable Form Component */}
        {/* We pass the handleSubmit function and the busy state to it */}
        <CardForm onSubmit={handleSubmit} isBusy={isBusy} />
      </div>
    </main>
  );
}

// Inline Styles for a clean Form UI
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    padding: "40px 20px",
    backgroundColor: "#f4f6f8",
    minHeight: "80vh",
  },
  card: {
    width: "100%",
    maxWidth: "500px",
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },
  errorBox: {
    padding: "10px",
    backgroundColor: "#ffe6e6",
    color: "#d63031",
    border: "1px solid #fab1a0",
    borderRadius: "4px",
    marginBottom: "20px",
    textAlign: "center",
  },
  loadingText: {
    textAlign: "center",
    color: "#666",
    fontStyle: "italic",
    marginBottom: "10px",
  }
};