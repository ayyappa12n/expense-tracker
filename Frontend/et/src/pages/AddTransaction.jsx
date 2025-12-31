import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import { addTransaction } from "../api/transaction.api";

const AddTransaction = () => {
  const navigate = useNavigate();

  const [amount, setAmount] = useState("");
  const [type, setType] = useState("credit");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addTransaction({
        amount: Number(amount),
        type,
        category,
        date,
      });

      alert("Transaction added successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to add transaction");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h2>Add Transaction</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />

          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="credit">Credit</option>
            <option value="debit">Debit</option>
          </select>

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Adding..." : "Add Transaction"}
          </button>
        </form>

        {/* Important for re-rendering Home */}
        <button
          style={{ marginTop: "15px" }}
          onClick={() => navigate("/home")}
        >
          Go to Home
        </button>
      </div>
    </>
  );
};

export default AddTransaction;
