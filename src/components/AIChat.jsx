import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles, RefreshCw } from 'lucide-react';
import { getChatResponse } from '../engine/diagnosisEngine';

export default function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Namaste! 👋 I'm your FixMistri AI technician assistant. Tell me what appliance is giving trouble, and I'll analyze probable root causes, spare parts needed, and repair estimates."
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 250);
    }
  }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userText = input.trim();
    const updatedMessages = [...messages, { sender: 'user', text: userText }];
    setMessages(updatedMessages);
    setInput('');
    setIsTyping(true);

    // Realistic AI diagnostic simulation
    setTimeout(() => {
      const reply = getChatResponse(userText, updatedMessages);
      setMessages((prev) => [...prev, { sender: 'ai', text: reply }]);
      setIsTyping(false);
    }, 650 + Math.random() * 350);
  };

  const handleQuickPrompt = (promptText) => {
    setInput(promptText);
    if (inputRef.current) inputRef.current.focus();
  };

  return (
    <>
      <button
        className={`chat-toggle ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle FixMistri AI Chat"
      >
        {isOpen ? <X size={26} /> : <MessageSquare size={26} />}
      </button>

      <div className={`chat-widget ${isOpen ? 'open' : ''}`} role="dialog" aria-modal="true" aria-label="FixMistri AI Assistant">
        <div className="chat-header">
          <div className="chat-title">
            <div className="chat-header-avatar">
              <Bot size={18} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', lineHeight: 1.2 }}>
                <span>FixMistri AI</span>
                <span className="dot" style={{ width: '6px', height: '6px', background: 'var(--green)', borderRadius: '50%', display: 'inline-block' }}></span>
              </div>
              <span style={{ fontSize: '0.68rem', color: 'var(--ink-soft)', fontFamily: 'IBM Plex Mono' }}>Appliance Diagnostic Bot</span>
            </div>
          </div>
          <button
            type="button"
            className="chat-close"
            onClick={() => setIsOpen(false)}
            aria-label="Close chat"
          >
            <X size={20} />
          </button>
        </div>

        <div className="chat-body">
          {messages.map((msg, idx) => (
            <div key={idx} className={`chat-msg ${msg.sender} chat-msg-enter`}>
              {msg.text}
            </div>
          ))}

          {isTyping && (
            <div className="chat-msg ai chat-typing chat-msg-enter">
              <span className="typing-dots">
                <span className="dot dot-1" />
                <span className="dot dot-2" />
                <span className="dot dot-3" />
              </span>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {messages.length === 1 && (
          <div className="chat-quick-prompts">
            <button type="button" onClick={() => handleQuickPrompt("AC not cooling and fan is making noise")}>
              AC not cooling
            </button>
            <button type="button" onClick={() => handleQuickPrompt("Washing machine water not draining")}>
              Washing machine drain
            </button>
            <button type="button" onClick={() => handleQuickPrompt("Refrigerator freezing everything inside")}>
              Fridge overcooling
            </button>
          </div>
        )}

        <form className="chat-foot" onSubmit={handleSend}>
          <input
            ref={inputRef}
            type="text"
            placeholder="Describe your appliance issue..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isTyping}
          />
          <button type="submit" aria-label="Send message" disabled={isTyping || !input.trim()}>
            <Send size={18} />
          </button>
        </form>
      </div>
    </>
  );
}
