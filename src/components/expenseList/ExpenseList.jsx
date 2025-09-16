import React from "react";
import "./ExpenseList.css";

function ExpenseList({ expenses }) {
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth() + 1;
  const date = now.getDate();

  return (
    <div className="expense-list">
      <h3>All Expenses</h3>
      {expenses.length === 0 ? (
        <p>No expenses added yet.</p>
      ) : (
        <ul className="exp-ul">
          {expenses.map((ex, i) => (
            <li key={i} className="exp-li">
              <div className="exp-top">
                <strong>{ex.category}:</strong>
                {ex.category === "Loan" && (
                  <span className="exp-extra">(Lender: {ex.lender}, Borrower: {ex.borrower})</span>
                )}
              </div>

              <div className="exp-row">
                <span className="exp-amount">Rs. {ex.amount}</span>
                <span className="exp-date">{date}/{month}/{year}</span>
              </div>
            </li>
          ))}
        </ul>

      )}
    </div>
  );
}

export default ExpenseList;