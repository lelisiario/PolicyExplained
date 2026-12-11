import { useEffect, useState } from "react";
import { Bill } from "../types/Legislation";


export const LegislationListPage = () => {
  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadBills() {
      try {
        const response = await fetch("/api/bills");
        const data: any = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(data.error || `Request failed with status ${response.status}`);
        }
        setBills(data.bills || []);
      } catch (err) {
        console.error("Failed to fetch bills:", err);
        setError("Bills couldn't load right now. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    loadBills();
  }, []);

  if (loading) return <div>Loading bills...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <h2>Legislation</h2>
      {bills.length === 0 ? (
        <p>No bills found yet.</p>
      ) : (
        bills.map((bill) => (
          <div key={bill.id} style={{ border: "1px solid #ccc", margin: "10px 0", padding: "10px" }}>
            <h3>{bill.bill_number}: {bill.title}</h3>
            <p><strong>Chamber:</strong> {bill.chamber} | <strong>Status:</strong> {bill.status}</p>
            <p>{bill.summary}</p>
          </div>
        ))
      )}
    </div>
  );
};
export default LegislationListPage;