// src/App.js
import React, { useState, useEffect } from "react";
import { db, collection, addDoc, onSnapshot } from "./firebaseConfig";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  // GET realtime (escucha cambios en Firebase)
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "messages"), (snapshot) => {
      setChat(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  // POST (agregar mensaje)
  const sendMessage = async (e) => {
    e.preventDefault();
    if (message.trim() === "") return;
    await addDoc(collection(db, "messages"), {
      text: message,
      timestamp: new Date()
    });
    setMessage("");
  };

  return (
    <div className="flex flex-col items-center p-6">
      <h1 className="text-2xl font-bold mb-4">💬 Mini Chat</h1>
      
      <form onSubmit={sendMessage} className="flex mb-4">
        <input
          type="text"
          placeholder="Escribe un mensaje..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="border p-2 rounded-l w-64"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded-r">
          Enviar
        </button>
      </form>

      <div className="w-80 max-h-96 overflow-y-auto border rounded p-3 bg-gray-50">
        {chat.sort((a,b) => a.timestamp - b.timestamp).map((msg) => (
          <div key={msg.id} className="p-2 mb-2 bg-white rounded shadow">
            <p>{msg.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
