import React, { useState } from "react"
import headImg from "../../assets/head.jpg"
import edit from "../../assets/edit.png"
import "./Header.css"

function Header({ headName, setHeadName }) {
  const [isEditing, setIsEditing] = useState(true)
  const [tempName, setTempName] = useState(headName || "")

  const handleSave = () => {
    if (tempName.trim() !== "") {
      setHeadName(tempName.trim())
      setIsEditing(false)
    }
  }

  const handelCancel = () => {
    setIsEditing(false)
    setTempName("")
  }

  return (
    <div className="header">
      <h1>Group Expense Tracker</h1>

      {!headName || isEditing ? (
        <div className="edit-head">
          <input
            type="text"
            placeholder="Enter Head Name"
            value={tempName}
            onChange={(e) => setTempName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave()
            }}
          />
          <button onClick={handleSave} className="save">Save</button>
          <button onClick={handelCancel} className="cancel">cancel</button>
        </div>
      ) : (
        <h2 className="welcome">
          Welcome, {headName}!{" "}
          <img src={headImg} alt="Head" className="head-img" />
          <img
            src={edit}
            alt="edit"
            value={headName}
            className="edit-img"
            onClick={() => setIsEditing(true)} />
        </h2>
      )}
    </div>
  )
}

export default Header
