import { useState } from "react";

function MessageBoard() {
  const [message, setMessage] = useState([]);
  const [inputMessage, setInputMessage] = useState("");

  function addMessage(event) {
    event.preventDefault();
    const allMessage = [...message,inputMessage];
    setMessage(allMessage);
  }

   function deleteMessage (messageIndex){
    const newMessage = [...message];
    newMessage.splice(messageIndex, 1)
    setMessage(newMessage);
  }

  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>
      <div class="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            onChange={(e) => setInputMessage(e.target.value)}
          />
        </label>
        <button className="submit-message-button" onClick={addMessage}>
          Submit
        </button>
      </div>
      <div class="board">
        <div className="message">
          <ul>
            {message.map((message, index) => (
              <li key={index}>
                {message}
                <button
                  className="delete-button"
                  onClick={() => deleteMessage(index)}
                >
                  x
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default MessageBoard;
