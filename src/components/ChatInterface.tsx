import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Waves, Database, Map, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  metadata?: {
    queryType?: string;
    dataCount?: number;
    confidence?: number;
  };
}

export const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: 'Hello! I\'m your AI assistant for ARGO ocean data discovery. I can help you find temperature profiles, analyze salinity trends, locate specific floats, and much more. What would you like to explore today?',
      timestamp: new Date(),
      metadata: { queryType: 'greeting' }
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sampleResponses = {
    temperature: "Based on ARGO float data from the Pacific Ocean, I found 1,247 temperature profiles from the last 30 days. The average surface temperature is 24.3°C, with a warming trend of +0.2°C compared to the seasonal average. Would you like me to show you the depth-temperature profiles or geographic distribution?",
    salinity: "I've analyzed salinity data from 892 ARGO floats in your selected region. The surface salinity ranges from 34.2 to 36.8 PSU, with interesting freshwater anomalies detected near 15°N. The data shows strong seasonal variability. Should I generate a salinity contour map?",
    oxygen: "Oxygen levels show concerning trends in the selected region. I found 567 profiles with oxygen concentrations below 2 mg/L, indicating potential hypoxic conditions. The oxygen minimum zone appears to be expanding vertically. Would you like a detailed analysis of the dissolved oxygen profiles?",
    chlorophyll: "Chlorophyll-a concentrations from satellite and in-situ data show high productivity areas along the equatorial upwelling zones. Peak values of 0.8 mg/m³ detected in coastal regions. The spring bloom appears 2 weeks earlier than historical average. Shall I correlate this with temperature data?",
    default: "I understand you're looking for ocean data insights. I can help with temperature profiles, salinity analysis, oxygen trends, float locations, and much more. Could you be more specific about what ocean parameters or regions you'd like to explore?"
  };

  const detectQueryType = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    if (lowerQuery.includes('temperature') || lowerQuery.includes('temp')) return 'temperature';
    if (lowerQuery.includes('salinity') || lowerQuery.includes('salt')) return 'salinity';
    if (lowerQuery.includes('oxygen') || lowerQuery.includes('o2')) return 'oxygen';
    if (lowerQuery.includes('chlorophyll') || lowerQuery.includes('chl')) return 'chlorophyll';
    return 'default';
  };

  const getQueryIcon = (queryType?: string) => {
    switch (queryType) {
      case 'temperature':
      case 'salinity':
      case 'oxygen':
      case 'chlorophyll':
        return <BarChart3 className="h-3 w-3" />;
      case 'location':
        return <Map className="h-3 w-3" />;
      case 'data':
        return <Database className="h-3 w-3" />;
      default:
        return <Waves className="h-3 w-3" />;
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const queryType = detectQueryType(userMessage.content);
      const response = sampleResponses[queryType as keyof typeof sampleResponses] || sampleResponses.default;
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: response,
        timestamp: new Date(),
        metadata: {
          queryType,
          dataCount: Math.floor(Math.random() * 1000) + 100,
          confidence: Math.floor(Math.random() * 20) + 80
        }
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const suggestedQueries = [
    "Show temperature profiles in the Pacific Ocean",
    "Find salinity anomalies near the equator",
    "Analyze oxygen trends in the last 6 months",
    "Where are the most active ARGO floats?",
    "Compare chlorophyll levels year over year"
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {message.type === 'assistant' && (
              <Avatar className="h-8 w-8 bg-gradient-ocean-surface">
                <AvatarFallback>
                  <Bot className="h-4 w-4 text-white" />
                </AvatarFallback>
              </Avatar>
            )}
            
            <div className={`max-w-[80%] space-y-2 ${message.type === 'user' ? 'order-1' : ''}`}>
              <Card className={`${
                message.type === 'user' 
                  ? 'bg-gradient-ocean-surface text-primary-foreground shadow-ocean' 
                  : 'bg-card shadow-surface'
              }`}>
                <CardContent className="p-3">
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </CardContent>
              </Card>
              
              {/* Message metadata */}
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                {message.metadata?.queryType && (
                  <Badge variant="secondary" className="text-xs">
                    {getQueryIcon(message.metadata.queryType)}
                    <span className="ml-1">{message.metadata.queryType}</span>
                  </Badge>
                )}
                {message.metadata?.dataCount && (
                  <Badge variant="outline" className="text-xs">
                    {message.metadata.dataCount} records
                  </Badge>
                )}
                <span>{message.timestamp.toLocaleTimeString()}</span>
              </div>
            </div>
            
            {message.type === 'user' && (
              <Avatar className="h-8 w-8 bg-gradient-coral">
                <AvatarFallback>
                  <User className="h-4 w-4 text-white" />
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        ))}
        
        {/* Typing indicator */}
        {isTyping && (
          <div className="flex gap-3">
            <Avatar className="h-8 w-8 bg-gradient-ocean-surface">
              <AvatarFallback>
                <Bot className="h-4 w-4 text-white animate-pulse" />
              </AvatarFallback>
            </Avatar>
            <Card className="bg-card shadow-surface">
              <CardContent className="p-3">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
              </CardContent>
            </Card>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Queries */}
      {messages.length === 1 && (
        <div className="p-4 border-t border-border">
          <h4 className="text-sm font-medium mb-2 text-muted-foreground">Try asking:</h4>
          <div className="flex flex-wrap gap-2">
            {suggestedQueries.map((query, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="text-xs h-8"
                onClick={() => setInput(query)}
              >
                {query}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="p-4 border-t border-border">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about ocean data, ARGO floats, or request specific analyses..."
            className="flex-1"
            disabled={isTyping}
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="bg-gradient-ocean-surface hover:bg-gradient-ocean-twilight shadow-ocean"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          💡 This is a demo interface. In production, this connects to a RAG pipeline with real ARGO data.
        </p>
      </div>
    </div>
  );
};