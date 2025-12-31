import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import { getFinanceSummary } from "../api/finance.api";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  const [balance, setBalance] = useState(0);
  const [totalCredit, setTotalCredit] = useState(0);
  const [totalDebit, setTotalDebit] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      const res = await getFinanceSummary();
      setBalance(res.data.balance);
      setTotalCredit(res.data.totalCredit);
      setTotalDebit(res.data.totalDebit);
    } catch (error) {
      console.error("Error fetching finance summary", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <p style={{ padding: "20px" }}>Loading...</p>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="home-container">
        {/* Balance Card */}
        <div className="card balance-card">
          <h3>Current Balance</h3>
          <h1>₹ {balance}</h1>
        </div>

        {/* Credit / Debit Card */}
        <div className="card split-card">
          <div className="split">
            <h4>Total Credited</h4>
            <p className="credit">₹ {totalCredit}</p>
          </div>
          <div className="split">
            <h4>Total Debited</h4>
            <p className="debit">₹ {totalDebit}</p>
          </div>
        </div>

        {/* Add Transaction */}
        <div
          className="card action-card"
          onClick={() => navigate("/add-transaction")}
        >
          <h3>Add Transaction</h3>
          <p>Credit / Debit</p>
        </div>

        {/* Dashboard */}
        <div
          className="card action-card"
          onClick={() => navigate("/dashboard")}
        >
          <h3>Dashboard</h3>
          <p>Transaction History</p>
        </div>
      </div>
    </>
  );
};

export default Home;
