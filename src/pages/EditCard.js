import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CardForm from "../components/CardForm";
import { getCards, updateCard } from "../services/api";

export default function EditCard() {
  const navigate = useNavigate();
  const { id } = useParams(); // 1. Get the ID from the URL (e.g., /cards/edit/5)

  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState(null);

  // 2. Fetch the specific card data on component mount
  useEffect(() => {
    async function fetchCardData() {
      try {
        // Since the import only has 'getCards', we fetch all and find the specific one.
        // Note: In larger apps, you usually have a 'getCardById(id)' function.
        const allCards = await getCards();
        
        // Find the card where ID matches. We convert both to strings to be safe.
        const foundCard = allCards.find((c) => String(c.id) === String(id));

        if (foundCard) {
          setCard(foundCard);
        } else {
          setError("Card not found.");
        }
      } catch (err) {
        setError("Failed to load card details.");
      } finally {
        setLoading(false);
      }
    }
    fetchCardData();
  }, [id]);

  // 3. Handle the Update Submission
  const handleSubmit = async (updatedData) => {
    setIsBusy(true);
    try {
      await updateCard(id, updatedData);
      navigate("/cards"); // Redirect to list on success
    } catch (err) {
      setError(err.message || "Failed to update card");
    } finally {
      setIsBusy(false);
    }
  };

  // 4. Handle Loading and Error States (Early Returns)
  if (loading) return <div style={styles.centerText}>Loading card details...</div>;
  if (error) return <div style={{...styles.centerText, color: 'red'}}>Error: {error}</div>;

  return (
    <main style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Edit Card</h2>

        {/* We pass the existing card data to the form so it can pre-fill the inputs */}
        {card && (
          <CardForm 
            initialData={card} 
            onSubmit={handleSubmit} 
            isBusy={isBusy} 
            buttonLabel="Update Card"
          />
        )}
      </div>
    </main>
  );
}

// Inline Styles (Consistent with AddCard)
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
  centerText: {
    textAlign: "center",
    marginTop: "50px",
    fontSize: "1.2rem",
    color: "#666"
  }
};