import React, { useState } from "react"
import memberImg from "../../assets/member.jpg"
import "./FriendList.css"

function FriendList({ friends, setFriends }) {
  const [name, setName] = useState("")

  const addFriend = () => {
    if (name.trim() !== "" && !friends.includes(name)) {
      setFriends([...friends, name])
      setName("")
    }
  }

  const handleDelete = (friend) => {
    setFriends(friends.filter((f) => f !== friend))
  }

  return (
    <div className="friend-list">
      <h3>Add Friends</h3>
      <input
        type="text"
        value={name}
        placeholder="Friend name"
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") addFriend()
        }}
      />
      <button onClick={addFriend}>Add</button>
      <ul>
        {friends.map((f, i) => (
          <li key={i} className="friend-item">
            <img src={memberImg} alt="Image" className="member" />
            <span className="friend-name">{f}</span>
            <button className="delete-btn" onClick={() => handleDelete(f)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FriendList
