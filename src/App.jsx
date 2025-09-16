import React, { useState } from "react";
import Header from "./components/header/Header";
import FriendList from "./components/friendList/FriendList";
import ExpenseForm from "./components/expenseForm/ExpenseForm";
import ExpenseList from "./components/expenseList/ExpenseList";
import Summary from "./components/summary/Summary";
import "./App.css";

function App() {
  const [headName, setHeadName] = useState("");
  const [friends, setFriends] = useState([]);
  const [expenses, setExpenses] = useState([]);

  return (
    <div className="app-container">
      <div className="center">
        <Header headName={headName} setHeadName={setHeadName} />

        <div className="forms-container">
          {(friends.length > 0 || headName) && (
            <ExpenseForm friends={friends} setExpenses={setExpenses} headName={headName} />
          )}
          {expenses.length > 0 && <ExpenseList expenses={expenses} />}
        </div>
        <Summary headName={headName} friends={friends} expenses={expenses} />
      </div>

      <div className="left">
        <FriendList friends={friends} setFriends={setFriends} />
      </div>

    </div>





  );
}

export default App;