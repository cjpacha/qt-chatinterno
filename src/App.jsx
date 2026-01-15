import React, { useState, useRef, useEffect } from 'react';

function App() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "¡Hola! Soy Sitrabot. ¿En qué puedo ayudarte hoy?", sender: 'bot' }
    ]);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const toggleChat = () => setIsOpen(!isOpen);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = input;
        setMessages(prev => [...prev, { text: userMessage, sender: 'user' }]);
        setInput("");

        try {
            // Connect to Python Backend
            const response = await fetch(`http://localhost:8000/ask?query=${encodeURIComponent(userMessage)}`);
            const data = await response.json();

            setMessages(prev => [...prev, { text: data.response, sender: 'bot' }]);
        } catch (error) {
            console.error("Error connecting to backend:", error);
            setMessages(prev => [...prev, { text: "Lo siento, no puedo conectar con mi cerebro (Backend) en este momento.", sender: 'bot' }]);
        }
    };

    return (
        <div className="robot-container">
            {isOpen && (
                <div className="chat-window">
                    <div className="chat-header">
                        <span>Asistente QT</span>
                        <button onClick={toggleChat} className="close-btn">×</button>
                    </div>
                    <div className="chat-messages">
                        {messages.map((msg, index) => (
                            <div key={index} className={`message ${msg.sender}`}>
                                {msg.text}
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>
                    <form className="chat-input-area" onSubmit={handleSend}>
                        <input
                            type="text"
                            className="chat-input"
                            placeholder="Escribe tu consulta..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />
                        <button type="submit" className="send-btn">➤</button>
                    </form>
                </div>
            )}

            {/* Solo mostramos la burbuja si el chat está cerrado */}
            {!isOpen && (
                <div className="chat-bubble" onClick={toggleChat} style={{ cursor: 'pointer' }}>
                    ¡Haz click en mí para hablar!
                </div>
            )}

            <img
                src="/robot.png"
                alt="QT Robot"
                className="robot-image"
                onClick={toggleChat}
            />
            <div className="drag-handle">
                <span style={{ fontSize: '20px' }}>✥</span>
            </div>
        </div>
    );
}

export default App;
