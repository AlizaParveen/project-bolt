"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  MessageSquare, 
  X, 
  Send, 
  Bot,
  User,
  Zap,
  Clock,
  TrendingUp,
  Target
} from 'lucide-react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: "Hi! I'm your AI assistant. I can help you optimize your content strategy, understand your analytics, or answer any questions about CreatorFlow. What would you like to know?",
      timestamp: new Date()
    }
  ]);

  const quickQuestions = [
    { text: "How to improve engagement?", icon: <TrendingUp className="w-4 h-4" /> },
    { text: "Best posting times?", icon: <Clock className="w-4 h-4" /> },
    { text: "Content optimization tips", icon: <Target className="w-4 h-4" /> },
    { text: "Platform analytics help", icon: <Zap className="w-4 h-4" /> }
  ];

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: message,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        type: 'bot',
        content: getBotResponse(message),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);

    setMessage('');
  };

  const getBotResponse = (userMessage: string) => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('engagement') || lowerMessage.includes('improve')) {
      return "To improve engagement, I recommend: 1) Post during your optimal times (2-4 PM for Instagram), 2) Use video content which performs 3x better, 3) Engage with comments within 2 hours, and 4) Use trending hashtags in your niche. Would you like specific recommendations for your account?";
    }
    
    if (lowerMessage.includes('time') || lowerMessage.includes('when')) {
      return "Based on your audience analysis, your best posting times are: Instagram: 2-4 PM, YouTube: 6-8 PM, Twitter: 11 AM-1 PM. These times show 40% higher engagement rates for your content type.";
    }
    
    if (lowerMessage.includes('analytics') || lowerMessage.includes('data')) {
      return "Your analytics show great growth! Your engagement rate is 8.7% (above average), and you've gained 2,847 followers this month. Your video content performs best with 12.8% engagement. Want me to analyze specific metrics?";
    }
    
    if (lowerMessage.includes('platform') || lowerMessage.includes('connect')) {
      return "I can help you connect platforms! Currently you have Instagram and YouTube connected. Adding TikTok could increase your reach by 35% based on your content type. Would you like help setting up new platform connections?";
    }
    
    return "I'd be happy to help! I can assist with content optimization, analytics interpretation, posting schedules, platform management, and growth strategies. What specific area would you like to focus on?";
  };

  const handleQuickQuestion = (question: string) => {
    setMessage(question);
    handleSendMessage();
  };

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg z-50"
      >
        <MessageSquare className="w-6 h-6" />
      </Button>
    );
  }

  return (
    <Card className="fixed bottom-6 right-6 w-96 h-[500px] bg-slate-900 border-slate-700 shadow-2xl z-50 flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
        <CardTitle className="flex items-center space-x-2">
          <Bot className="w-5 h-5" />
          <span>CreatorFlow AI</span>
        </CardTitle>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsOpen(false)}
          className="text-white hover:bg-white/20"
        >
          <X className="w-4 h-4" />
        </Button>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col p-0">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] ${msg.type === 'user' ? 'order-2' : 'order-1'}`}>
                <div className={`flex items-start space-x-2 ${msg.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    msg.type === 'user' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                  }`}>
                    {msg.type === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                  <div className={`rounded-lg p-3 ${
                    msg.type === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-800 text-slate-200'
                  }`}>
                    <p className="text-sm">{msg.content}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Questions */}
        {messages.length === 1 && (
          <div className="p-4 border-t border-slate-700">
            <p className="text-slate-400 text-sm mb-3">Quick questions:</p>
            <div className="grid grid-cols-2 gap-2">
              {quickQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickQuestion(question.text)}
                  className="border-slate-600 text-slate-300 hover:bg-slate-800 justify-start text-xs p-2 h-auto"
                >
                  {question.icon}
                  <span className="ml-2 truncate">{question.text}</span>
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-slate-700">
          <div className="flex space-x-2">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask me anything..."
              className="bg-slate-800 border-slate-600 text-white placeholder-slate-400"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!message.trim()}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}