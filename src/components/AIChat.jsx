import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, RefreshCw } from 'lucide-react';
import { requestChatReply } from '../services/aiClient';

const INITIAL_MESSAGE = {
  sender: 'ai',
  text: "Namaste! 👋 I'm your FixMistri AI technician assistant. Tell me what appliance is giving trouble, and I'll analyze probable root causes, spare parts needed, and repair estimates.",
};

function renderFormattedText(text) {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export default function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [engineLabel, setEngineLabel] = useState('Appliance Diagnostic Bot');
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);
  const abortControllerRef = useRef(null);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 250);
    }
  }, [messages, isOpen]);

  const handleReset = () => {
    abortControllerRef.current?.abort();
    setIsTyping(false);
    setMessages([INITIAL_MESSAGE]);
    setEngineLabel('Appliance Diagnostic Bot');
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userText = input.trim();
    const updatedMessages = [...messages, { sender: 'user', text: userText }];
    setMessages(updatedMessages);
    setInput('');
    setIsTyping(true);

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const response = await requestChatReply(userText, updatedMessages, {
        signal: controller.signal,
      });
      if (controller.signal.aborted) return;

      setMessages((prev) => [...prev, { sender: 'ai', text: response.reply }]);
      setEngineLabel(
        response.isFallback
          ? 'Offline Diagnostic Mode'
          : `AI · ${response.model || 'gpt-6.2-astra'}`
      );
    } catch (err) {
      if (err?.name === 'AbortError' || controller.signal.aborted) return;
    } finally {
      if (!controller.signal.aborted) {
        setIsTyping(false);
      }
    }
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
              <span style={{ fontSize: '0.68rem', color: 'var(--ink-soft)', fontFamily: 'IBM Plex Mono' }}>{engineLabel}</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {messages.length > 1 && (
              <button
                type="button"
                className="chat-close"
                onClick={handleReset}
                aria-label="Reset conversation"
                title="Reset conversation"
              >
                <RefreshCw size={16} />
              </button>
            )}
            <button
              type="button"
              className="chat-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="chat-body">
          {messages.map((msg, idx) => (
            <div key={idx} className={`chat-msg ${msg.sender} chat-msg-enter`}>
              {renderFormattedText(msg.text)}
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
            <button type="button" onClick={() => handleQuickPrompt('AC not cooling and fan is making noise')}>
              AC not cooling
            </button>
            <button type="button" onClick={() => handleQuickPrompt('Washing machine water not draining')}>
              Washing machine drain
            </button>
            <button type="button" onClick={() => handleQuickPrompt('Refrigerator freezing everything inside')}>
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
