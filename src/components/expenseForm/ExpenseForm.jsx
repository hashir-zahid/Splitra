import React, { useState } from "react";
import "./ExpenseForm.css";

function ExpenseForm({ friends, setExpenses, headName }) {
  const [category, setCategory] = useState("Rent");
  const [amount, setAmount] = useState("");
  const [lender, setLender] = useState("");
  const [borrower, setBorrower] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || amount <= 0) return;

    const newExpense = {
      category,
      amount: parseFloat(amount),
      lender: category === "Loan" ? lender : null,
      borrower: category === "Loan" ? borrower : null,
    };

    setExpenses((prev) => [...prev, newExpense]);
    setAmount("");
    setLender("");
    setBorrower("");
  };

  return (
    <div className="expense-form">
      <h3>Add Expense</h3>
      <form onSubmit={handleSubmit}>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Rent</option>
          <option>Grocery</option>
          <option>Crocery</option>
          <option>Utility</option>
          <option>Bills</option>
          <option>Loan</option>
        </select>

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        {category === "Loan" && (
          <>
            <select value={lender} onChange={(e) => setLender(e.target.value)}>
              <option value="">Select Lender</option>
              {headName && (
                <option value={headName}>
                  {headName} (Head)
                </option>
              )}
              {friends.map((f, i) => (
                <option key={i} value={f}>
                  {f}
                </option>
              ))}
            </select>

            <select value={borrower} onChange={(e) => setBorrower(e.target.value)}>
              <option value="">Select Borrower</option>
              {headName && lender !== headName && (
                <option value={headName}>
                  {headName} (Head)
                </option>
              )}
              {friends
                .filter((f) => f !== lender) 
                .map((f, i) => (
                  <option key={i} value={f}>
                    {f}
                  </option>
                ))}
            </select>
          </>
        )}


        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default ExpenseForm;