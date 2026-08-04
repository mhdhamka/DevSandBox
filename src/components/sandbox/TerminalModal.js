import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';

const TerminalModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [history, setHistory] = useState([
    { type: 'system', text: '⚡ DevSandBox CLI v4.0 (Powered by Gemini AI)' },
    { type: 'system', text: 'Type "help" for CLI commands, or ask any natural question to chat live with AI!' }
  ]);

  const terminalEndRef = useRef(null);

  // Toggle modal via Ctrl + K / Cmd + K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Auto-scroll output
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, isOpen, isThinking]);

  // 🤖 Resilient Gemini AI Request Handler with Automatic Model Fallbacks
  const fetchGeminiResponse = async (userPrompt) => {
    const apiKey = process.env.REACT_APP_GEMINI_API_KEY;

    if (!apiKey) {
      return "⚠️ Error: REACT_APP_GEMINI_API_KEY is not defined in your .env file!";
    }

    // Candidate models to iterate through if one hits a 404 or rate limit
    const candidateModels = [
      'gemini-2.5-flash-lite',
      'gemini-2.5-flash',
      'gemini-2.0-flash'
    ];

    const ai = new GoogleGenAI({ apiKey });
    let lastError = null;

    for (const modelName of candidateModels) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: userPrompt,
          config: {
            systemInstruction: `You are the interactive CLI Copilot for Mohammad Hamka's portfolio website.
            - Candidate Profile: Mohammad Hamka Izzuddin Bin Mohamad Yahya, Software Engineer & Computer Science graduate from Universiti Malaysia Sarawak (UNIMAS).
            - Location: Kuching, Sarawak.
            - Key Skills: React, JavaScript, PHP, MySQL, C++, Data Analytics, Cybersecurity, GIS (Leaflet.js), REST APIs.
            - Featured Projects: Price Checker System (PHP/MySQL), PacificTree (GIS Platform with Leaflet.js), SmartHealth System (C++ OOP), Ultimate Gym System (PHP/PDO), TKF Restaurant POS (C).
            - Contact: Email: m.hamka017@gmail.com | GitHub: mhdhamka | LinkedIn: mdhamka.
            - Tone & Style: Developer-focused, polite, concise, and structured for terminal screen readability (use bullet points or line breaks where appropriate). Keep responses under 150 words. Do not use complex HTML formatting.`
          }
        });

        if (response && response.text) {
          return response.text; // Return directly on successful response
        }
      } catch (error) {
        console.warn(`Model ${modelName} failed. Falling back to next candidate...`, error.message);
        lastError = error;
      }
    }

    // If all models in the fallback array fail:
    console.error("Gemini API Error:", lastError);
    if (lastError?.status === 429 || lastError?.message?.includes('RESOURCE_EXHAUSTED')) {
      return "⚠️ Rate limit reached. Please wait a few seconds or generate a fresh API key in Google AI Studio.";
    }

    return `⚠️ API Error: ${lastError?.message || "Unable to communicate with Gemini API. Please check your API key or network connection."}`;
  };

  const handleCommand = async (e) => {
    e.preventDefault();
    const rawInput = input.trim();
    if (!rawInput || isThinking) return;

    const cmdLower = rawInput.toLowerCase();

    // Print user input line
    setHistory((prev) => [...prev, { type: 'user', text: `$ ${rawInput}` }]);
    setInput('');

    // Handle instant CLI utility commands locally
    if (cmdLower === 'clear') {
      setHistory([]);
      return;
    }

    if (cmdLower === 'help') {
      setHistory((prev) => [
        ...prev,
        {
          type: 'system',
          text:
            '📌 DevSandBox Commands:\n' +
            ' • Built-in: clear | help\n' +
            ' • Real Gemini AI: Type any natural language prompt (e.g. "What projects use C++?", "Where did Hamka study?", "Is he open to full-stack positions?")'
        }
      ]);
      return;
    }

    // Call Real Gemini Generative AI for everything else
    setIsThinking(true);
    const aiReply = await fetchGeminiResponse(rawInput);
    setIsThinking(false);

    setHistory((prev) => [
      ...prev,
      { type: 'ai', text: `🤖 [Gemini Copilot]:\n${aiReply}` }
    ]);
  };

  return (
    <>
      <button 
        className="terminal-trigger-btn" 
        onClick={() => setIsOpen(true)}
        title="Open CLI Terminal (Ctrl + K)"
      >
        <i className="uil uil-terminal"></i> CLI
      </button>

      {isOpen && (
        <div className="terminal-overlay" onClick={() => setIsOpen(false)}>
          <div className="terminal-container" onClick={(e) => e.stopPropagation()}>
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="dot red" onClick={() => setIsOpen(false)}></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
              <span className="terminal-title">devsandbox@gemini-copilot:~</span>
            </div>

            <div className="terminal-body">
              {history.map((item, idx) => (
                <div key={idx} className={`terminal-line ${item.type}`} style={{ whitespace: 'pre-wrap' }}>
                  {item.text}
                </div>
              ))}

              {isThinking && (
                <div className="terminal-line ai-thinking text-info">
                  🤖 Gemini AI is generating response...
                </div>
              )}

              <form onSubmit={handleCommand} className="terminal-input-form">
                <span className="prompt">$</span>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="ask Gemini AI anything or type command..."
                  autoFocus
                />
              </form>
              <div ref={terminalEndRef} />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TerminalModal;