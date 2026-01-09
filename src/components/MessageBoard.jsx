import React, { useState } from "react";

function MessageBoard() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() !== "") {
      setMessages([...messages, message]);
      setMessage("");
    }
  };

  const handleDelete = (index) => {
    setMessages(messages.filter((_, i) => i !== index));
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <form className="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </label>
        <button className="submit-message-button" onClick={handleSubmit}>Submit</button>
      </form>
      <div className="board">
        {messages.map((msg, index) => (
          <div key={index} className="message">
            <h1>{msg}</h1>
            <button className="delete-button" onClick={() => handleDelete(index)}>x</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
