import React, { useEffect, useState } from "react"
import memberImg from "../../assets/member.jpg"
import headImg from "../../assets/head.jpg"
import "./Summary.css"

function Summary({ headName, friends, expenses }) {
  const [balances, setBalances] = useState({})
  const [filteredExpenses, setFilteredExpenses] = useState([])

  const calculateBalances = (currentFriends, currentExpenses) => {
    const sharedExpenses = currentExpenses.filter((ex) => ex.category !== "Loan")
    const loanExpenses = currentExpenses.filter((ex) => ex.category === "Loan")
    const members = currentFriends.length + (headName ? 1 : 0)

    const newBalances = {}
    if (headName) newBalances[headName] = 0
    currentFriends.forEach((f) => (newBalances[f] = 0))

    sharedExpenses.forEach((ex) => {
      if (headName) newBalances[headName] += ex.amount
      const split = ex.amount / members
      Object.keys(newBalances).forEach((name) => {
        newBalances[name] -= split
      })
    })

    loanExpenses.forEach((ex) => {
      if (currentFriends.includes(ex.borrower) || ex.borrower === headName) {
        if (currentFriends.includes(ex.lender) || ex.lender === headName) {
          newBalances[ex.lender] = (newBalances[ex.lender] || 0) + 0
          newBalances[ex.borrower] = (newBalances[ex.borrower] || 0) + 0
        }
      }
    })

    return newBalances
  }

  useEffect(() => {
    const filtered = expenses.filter((ex) => {
      if (ex.category === "Loan") {
        return (friends.includes(ex.borrower) || ex.borrower === headName) &&
               (friends.includes(ex.lender) || ex.lender === headName)
      }
      return true
    })
    setFilteredExpenses(filtered)
    setBalances(calculateBalances(friends, filtered))
  }, [friends, expenses, headName])

  const sharedBalances = Object.entries(balances).filter(([_, balance]) => balance !== 0)

  const totalShared = filteredExpenses
    .filter((ex) => ex.category !== "Loan")
    .reduce((sum, ex) => sum + ex.amount, 0)
  const members = friends.length + (headName ? 1 : 0)
  const share = members > 0 ? totalShared / members : 0
  const loanExpenses = filteredExpenses.filter((ex) => ex.category === "Loan")

  return (
    <div className="summary">
      <div className="exp">
        <h3>Summary</h3>
        <p><strong>Total Expense (Shared Only):</strong> Rs. {totalShared.toFixed(2)}</p>
        <p><strong>Members:</strong> {members}</p>
        <p><strong>Equal Share per Person:</strong> Rs. {share.toFixed(2)}</p>
      </div>

      {sharedBalances.length > 0 && (
        <ul className="balance-list">
          <h3>Balances</h3>
          {sharedBalances.map(([name, balance], i) => (
            <li key={i}>
              {balance < 0 ? (
                <span className="balance-member">
                  <img src={memberImg} alt="Image" className="member" />
                  {name} give Rs. {Math.abs(balance).toFixed(0)}
                </span>
              ) : (
                <span className="balance-head">
                  <img src={headImg} alt="Image" className="head" />
                  {name} gets Rs. {balance.toFixed(0)}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}

      {loanExpenses.length > 0 && (
        <>
          <h3>Loans</h3>
          <ul className="loan-list">
            {loanExpenses.map((loan, i) => (
              <li key={i} className="loan-item">
                <span className="loan-member">
                  <img
                    src={loan.borrower === headName ? headImg : memberImg}
                    alt={loan.borrower}
                    className={loan.borrower === headName ? "head" : "member"}
                  />
                  {loan.borrower}
                </span>

                <div className="loan-transaction">
                  <span className="loan-amount">(Rs. {loan.amount})</span>
                  <span className="loan-arrow">────────►</span>
                </div>

                <span className="loan-member">
                  <img
                    src={loan.lender === headName ? headImg : memberImg}
                    alt={loan.lender}
                    className={loan.lender === headName ? "head" : "member"}
                  />
                  {loan.lender}
                </span>

                <p className="txt">{loan.borrower} returns Rs. {loan.amount} to {loan.lender}</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

export default Summary
