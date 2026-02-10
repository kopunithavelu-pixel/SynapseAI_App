import { ArrowLeft, Send, Info } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useState, useEffect, useRef } from 'react';
import { currentPatient } from '../../shared/data/mockData';

type ChatMessage = {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: Date;
  options?: string[];
};

type ChatStage = 'greeting' | 'symptom' | 'duration' | 'severity' | 'additional' | 'complete';

export function SymptomInput() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [stage, setStage] = useState<ChatStage>('greeting');
  const [isTyping, setIsTyping] = useState(false);
  const [customInput, setCustomInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [selectedData, setSelectedData] = useState({
    symptom: '',
    duration: '',
    severity: 5,
    additional: ''
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Initial greeting
    setTimeout(() => {
      addBotMessage(
        `Hi ${currentPatient.name.split(' ')[0]}! 👋 I'm here to help you describe your symptoms. What brings you here today?`,
        'symptom',
        [
          'Headaches',
          'Fatigue', 
          'Chest Pain',
          'Fever',
          'Digestive Issues',
          'Other'
        ]
      );
    }, 500);
  }, []);

  const addBotMessage = (text: string, nextStage: ChatStage, options?: string[]) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        sender: 'bot',
        text,
        timestamp: new Date(),
        options
      }]);
      setStage(nextStage);
    }, 1000);
  };

  const addUserMessage = (text: string) => {
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date()
    }]);
  };

  const handleSymptomSelect = (symptom: string) => {
    addUserMessage(symptom);
    setSelectedData(prev => ({ ...prev, symptom }));
    
    setTimeout(() => {
      addBotMessage(
        'I understand. How long have you been experiencing this?',
        'duration',
        [
          'A few days',
          '1-2 weeks',
          '2-4 weeks',
          'More than a month'
        ]
      );
    }, 500);
  };

  const handleDurationSelect = (duration: string) => {
    addUserMessage(duration);
    setSelectedData(prev => ({ ...prev, duration }));
    
    setTimeout(() => {
      addBotMessage(
        'On a scale of 1-10, how severe would you rate your symptoms?',
        'severity'
      );
    }, 500);
  };

  const handleSeveritySelect = (severity: number) => {
    addUserMessage(`${severity}/10`);
    setSelectedData(prev => ({ ...prev, severity }));
    
    setTimeout(() => {
      addBotMessage(
        'Are there any other symptoms or details you\'d like to mention? (You can type freely or skip)',
        'additional'
      );
    }, 500);
  };

  const handleAdditionalSubmit = () => {
    if (customInput.trim()) {
      addUserMessage(customInput);
      setSelectedData(prev => ({ ...prev, additional: customInput }));
      setCustomInput('');
    }
    
    setTimeout(() => {
      addBotMessage(
        'Thank you for sharing. I\'ve recorded your symptoms. Let me prepare a summary for you.',
        'complete'
      );
      setTimeout(() => {
        navigate('/symptom-details');
      }, 2000);
    }, 500);
  };

  const handleSkipAdditional = () => {
    addUserMessage('No additional symptoms');
    setTimeout(() => {
      addBotMessage(
        'Thank you for sharing. I\'ve recorded your symptoms. Let me prepare a summary for you.',
        'complete'
      );
      setTimeout(() => {
        navigate('/symptom-details');
      }, 2000);
    }, 500);
  };

  return (
    <div className="w-full max-w-[390px] h-full max-h-[844px] bg-[#F5F7FA] flex flex-col relative overflow-hidden mx-auto">
      
      {/* Header */}
      <div className="px-6 py-4 flex items-center bg-white border-b border-[#E1E8ED]">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ArrowLeft className="w-5 h-5 text-[#14171A]" />
        </button>
        <div className="flex-1 flex items-center justify-center gap-2 pr-8">
          <div className="w-8 h-8 rounded-full bg-[#667eea]/10 flex items-center justify-center">
            <span className="text-sm">🤖</span>
          </div>
          <span className="text-[16px] font-semibold text-[#14171A]">
            Health Assistant
          </span>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                msg.sender === 'user'
                  ? 'bg-[#667eea] text-white'
                  : 'bg-white text-gray-900 border border-gray-200'
              }`}
            >
              <p className="text-[14px] leading-relaxed">{msg.text}</p>
              
              {/* Quick Reply Options */}
              {msg.options && msg.sender === 'bot' && (
                <div className="mt-3 space-y-2">
                  {msg.options.map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        if (stage === 'symptom') handleSymptomSelect(option);
                        else if (stage === 'duration') handleDurationSelect(option);
                      }}
                      className="w-full px-4 py-2 bg-[#F5F7FA] hover:bg-[#667eea] hover:text-white rounded-xl text-[13px] font-medium transition-colors text-left"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}

        {/* Severity Selector */}
        {stage === 'severity' && !isTyping && (
          <div className="bg-white rounded-2xl p-4 border border-gray-200">
            <div className="flex justify-between mb-3">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <button
                  key={num}
                  onClick={() => handleSeveritySelect(num)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                    num <= 3
                      ? 'bg-green-100 text-green-700 hover:bg-green-200'
                      : num <= 6
                      ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                      : 'bg-red-100 text-red-700 hover:bg-red-200'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
            <div className="flex justify-between text-[11px] text-gray-500">
              <span>Mild</span>
              <span>Severe</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      {stage === 'additional' && !isTyping && (
        <div className="px-6 py-4 bg-white border-t border-[#E1E8ED]">
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="Type any additional details..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-[#667eea] text-[14px]"
              onKeyPress={(e) => {
                if (e.key === 'Enter' && customInput.trim()) {
                  handleAdditionalSubmit();
                }
              }}
            />
            <button
              onClick={handleAdditionalSubmit}
              disabled={!customInput.trim()}
              className="w-12 h-12 bg-[#667eea] rounded-2xl flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
          <button
            onClick={handleSkipAdditional}
            className="w-full text-[13px] text-gray-500 hover:text-gray-700"
          >
            Skip this step
          </button>
        </div>
      )}

      {/* Info Footer */}
      {stage !== 'additional' && (
        <div className="px-6 py-3 bg-[#F0F4FF] border-t border-[#E1E8ED]">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-[#667eea] flex-shrink-0 mt-0.5" />
            <p className="text-[11px] text-gray-600 leading-relaxed">
              Your information is private and encrypted. Only your doctor will see this.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
