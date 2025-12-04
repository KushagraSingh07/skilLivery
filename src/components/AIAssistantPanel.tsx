import { useState } from 'react';
import { X, Send, Sparkles } from 'lucide-react';
import { Theme } from '../App';

interface AIAssistantPanelProps {
  theme: Theme;
  onClose: () => void;
  currentTopic: string;
}

const quickPrompts = [
  "Explain this concept again",
  "Give me a simpler example",
  "Generate 3 practice MCQs",
  "I'm confused — clarify in steps"
];

export function AIAssistantPanel({ theme, onClose, currentTopic }: AIAssistantPanelProps) {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([]);
  const [input, setInput] = useState('');

  const sendMessage = (text: string) => {
    setMessages(prev => [...prev, { role: 'user', text }]);
    
    // Simulate AI response
    setTimeout(() => {
      const responses = {
        "Explain this concept again": `${currentTopic} is a fundamental algorithmic technique. Let me break it down:\n\n1. It works by dividing the search space in half\n2. Compares the target with the middle element\n3. Eliminates half of the remaining elements\n\nThis makes it very efficient with O(log n) time complexity.`,
        "Give me a simpler example": `Think of it like finding a word in a dictionary:\n\n1. Open to the middle\n2. Is your word before or after?\n3. Repeat with the correct half\n\nYou don't check every page - you eliminate half each time!`,
        "Generate 3 practice MCQs": `Here are 3 practice questions:\n\n1. What is the time complexity of binary search?\n   a) O(n)  b) O(log n)  c) O(n²)  d) O(1)\n\n2. Binary search requires data to be:\n   a) Sorted  b) Random  c) Large  d) Small\n\n3. What happens when target is not found?\n   a) Returns -1  b) Returns 0  c) Throws error  d) Returns null`,
        "I'm confused — clarify in steps": `Let's break down ${currentTopic} step by step:\n\nStep 1: Start with sorted data\nStep 2: Set left pointer at start, right at end\nStep 3: Calculate mid = (left + right) / 2\nStep 4: Compare target with mid value\nStep 5: Adjust pointers based on comparison\nStep 6: Repeat until found or pointers cross`
      };
      
      const response = responses[text as keyof typeof responses] || 
        `Great question about ${currentTopic}! Here's what you need to know:\n\nThis technique is essential for efficient searching and is commonly used in coding interviews. The key insight is the divide-and-conquer approach.`;
      
      setMessages(prev => [...prev, { role: 'ai', text: response }]);
    }, 1000);
    
    setInput('');
  };

  const getThemeStyles = () => {
    switch (theme) {
      case 'cyberpunk':
        return {
          bg: 'bg-black border-t-2 border-cyan-500/50',
          inputBg: 'bg-cyan-500/10 border-cyan-500/30',
          button: 'bg-cyan-500 hover:bg-cyan-600',
          userMsg: 'bg-cyan-500/20 border-cyan-500/30',
          aiMsg: 'bg-gray-800 border-gray-700'
        };
      case 'retro':
        return {
          bg: 'bg-black border-t-2 border-red-600/50',
          inputBg: 'bg-red-500/10 border-red-600/30',
          button: 'bg-red-600 hover:bg-red-700',
          userMsg: 'bg-red-500/20 border-red-600/30',
          aiMsg: 'bg-gray-800 border-gray-700'
        };
      case 'zen':
        return {
          bg: 'bg-white border-t-2 border-gray-200',
          inputBg: 'bg-gray-50 border-gray-300',
          button: 'bg-green-500 hover:bg-green-600',
          userMsg: 'bg-green-50 border-green-200',
          aiMsg: 'bg-gray-50 border-gray-200'
        };
      default:
        return {
          bg: 'bg-gray-900 border-t-2 border-red-600/50',
          inputBg: 'bg-red-500/10 border-red-600/30',
          button: 'bg-red-600 hover:bg-red-700',
          userMsg: 'bg-red-500/20 border-red-600/30',
          aiMsg: 'bg-gray-800 border-gray-700'
        };
    }
  };

  const styles = getThemeStyles();

  return (
    <div className="fixed inset-0 z-50 flex items-end">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className={`relative w-full max-h-[80vh] rounded-t-3xl ${styles.bg} p-6 animate-slide-up`}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Sparkles className={theme === 'cyberpunk' ? 'text-cyan-400' : theme === 'zen' ? 'text-green-500' : 'text-red-500'} />
            <h3 className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>AI Assistant</h3>
          </div>
          <button onClick={onClose} className={theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}>
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Quick Prompts */}
        {messages.length === 0 && (
          <div className="mb-6">
            <p className={`text-sm mb-3 ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>Quick actions:</p>
            <div className="grid grid-cols-2 gap-2">
              {quickPrompts.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(prompt)}
                  className={`p-3 rounded-xl border text-sm text-left transition-all ${styles.inputBg} ${
                    theme === 'zen' ? 'text-gray-800 hover:bg-gray-100' : 'text-white hover:bg-white/5'
                  }`}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Messages */}
        {messages.length > 0 && (
          <div className="mb-6 max-h-96 overflow-y-auto space-y-3">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`p-4 rounded-2xl border ${
                  msg.role === 'user' ? styles.userMsg : styles.aiMsg
                } ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}
              >
                <div className="text-xs mb-1 opacity-70">
                  {msg.role === 'user' ? 'You' : 'AI Assistant'}
                </div>
                <div className="whitespace-pre-line">{msg.text}</div>
              </div>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && input.trim() && sendMessage(input)}
            placeholder="Ask me anything..."
            className={`flex-1 px-4 py-3 rounded-xl border ${styles.inputBg} ${
              theme === 'zen' ? 'text-gray-800 placeholder-gray-500' : 'text-white placeholder-gray-400'
            } outline-none`}
          />
          <button
            onClick={() => input.trim() && sendMessage(input)}
            disabled={!input.trim()}
            className={`px-6 py-3 rounded-xl ${styles.button} text-white disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
