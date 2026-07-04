import React, { useState } from 'react';
import { Bot, X, Sparkles, MapPin, Calculator, ShieldAlert, ArrowRight, Star, Building, CheckCircle, Flame, Send, Info } from 'lucide-react';

interface AiAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AiAssistant({ isOpen, onClose }: AiAssistantProps) {
  const [activeTab, setActiveTab] = useState<'chat' | 'predict' | 'budget' | 'safety' | 'fraud'>('chat');
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');

  // 1. Chat Assistant state
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    { sender: 'ai', text: 'Hello! I am your Second Home AI Co-pilot. I can recommend properties, evaluate safety indexes, predict rent trends, or calculate living expenses. What would you like to build or check today?' }
  ]);

  // 2. Cost Prediction state
  const [predictLocation, setPredictLocation] = useState('Silicon Boulevard, Bangalore');
  const [predictType, setPredictType] = useState('Apartment');
  const [predictBedrooms, setPredictBedrooms] = useState('2');
  const [predictAmenities, setPredictAmenities] = useState('High Speed WiFi, Gym, AC');

  // 3. Budget Planner state
  const [budgetLocation, setBudgetLocation] = useState('Koramangala, Bangalore');
  const [budgetType, setBudgetType] = useState('Co-living');
  const [budgetRent, setBudgetRent] = useState('350');

  // 4. Safety Score state
  const [safetyLocation, setSafetyLocation] = useState('Noida Sector 18');

  // 5. Fraud Guard state
  const [fraudTitle, setFraudTitle] = useState('Super Low Cost Luxury Villa Next to Metro');
  const [fraudRent, setFraudRent] = useState('99');
  const [fraudDeposit, setFraudDeposit] = useState('150');
  const [fraudVerified, setFraudVerified] = useState(false);

  const callAiService = async (task: string, data: any) => {
    setLoading(true);
    setOutput('');
    try {
      const response = await fetch('/api/ai/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task, data })
      });
      const resData = await response.json();
      if (resData.success) {
        setOutput(resData.text);
      } else {
        setOutput('Something went wrong generating AI response. Please try again.');
      }
    } catch (e) {
      console.error(e);
      setOutput('Connection to server AI service failed.');
    } finally {
      setLoading(false);
    }
  };

  // Chat Trigger
  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatHistory(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task: 'chat', data: { message: userMsg } })
      });
      const resData = await response.json();
      if (resData.success) {
        setChatHistory(prev => [...prev, { sender: 'ai', text: resData.text }]);
      } else {
        setChatHistory(prev => [...prev, { sender: 'ai', text: 'Sorry, I faced a minor connection error. Let me try again!' }]);
      }
    } catch (e) {
      setChatHistory(prev => [...prev, { sender: 'ai', text: 'Server AI Gateway is offline. Check your configurations.' }]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-white border-l border-slate-200 shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-300" id="ai-assistant-drawer">
      
      {/* Drawer Title */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-900 text-white">
        <div className="flex items-center space-x-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 shadow shadow-blue-500/20">
            <Bot className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-sans text-sm font-bold flex items-center gap-1">
              Second Home AI Co-pilot <Sparkles className="h-3.5 w-3.5 text-blue-400 animate-pulse" />
            </h3>
            <p className="text-[10px] text-slate-400 font-mono">POWERED BY GEMINI 3.5 FLASH</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          id="close-ai-drawer-btn"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Mini Tabs Selector */}
      <div className="flex border-b border-slate-100 bg-slate-50/50 p-1.5 gap-1 shrink-0 overflow-x-auto scrollbar-none">
        {[
          { id: 'chat', label: 'AI Chat' },
          { id: 'predict', label: 'Cost Predict' },
          { id: 'budget', label: 'Budget Planner' },
          { id: 'safety', label: 'Safety Index' },
          { id: 'fraud', label: 'Fraud Scan' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id as any);
              setOutput('');
            }}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold shrink-0 transition-all ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white shadow'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Workspaces */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        
        {/* TAB 1: Conversational Chat */}
        {activeTab === 'chat' && (
          <div className="flex flex-col h-full justify-between gap-4">
            <div className="space-y-4 overflow-y-auto flex-1 max-h-[60vh] pr-1">
              {chatHistory.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white font-medium rounded-tr-none'
                      : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200/50'
                  }`}>
                    {msg.text.split('\n').map((line, idx) => (
                      <p key={idx} className={idx > 0 ? 'mt-1' : ''}>{line}</p>
                    ))}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-slate-100 rounded-2xl p-3.5 text-xs text-slate-500 rounded-tl-none flex items-center space-x-2">
                    <span className="flex h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce"></span>
                    <span className="flex h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:0.2s]"></span>
                    <span className="flex h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Suggestion Prompts */}
            <div className="space-y-2 border-t border-slate-100 pt-3">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Suggested Queries</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'What are some safe student rooms in Bangalore?',
                  'How much does a PG deposit usually cost?',
                  'Can you suggest high speed WiFi setup packages?'
                ].map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setChatInput(q);
                    }}
                    className="text-[10px] text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-lg p-2 text-left border border-slate-150 font-medium"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Chat Input form */}
              <form onSubmit={handleSendChat} className="flex gap-2 mt-2">
                <input
                  type="text"
                  placeholder="Ask anything about listings, services, or pricing..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  className="flex-1 text-xs rounded-xl border border-slate-200 px-3 py-2.5 text-slate-700 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:bg-slate-50/50"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition-all disabled:bg-slate-100 disabled:text-slate-400"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 2: Cost Predictor Form */}
        {activeTab === 'predict' && (
          <div className="space-y-4">
            <div className="bg-blue-50/40 p-4 rounded-xl border border-blue-100 text-xs text-blue-800 leading-relaxed flex items-start space-x-2.5">
              <Info className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
              <span>Predict local average rents based on historical co-living parameters. Prompts are fed dynamically to Gemini 3.5.</span>
            </div>

            <div className="space-y-3.5">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Target Neighborhood</label>
                <input
                  type="text"
                  value={predictLocation}
                  onChange={(e) => setPredictLocation(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-200 px-3 py-2 text-slate-700 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Stay Style</label>
                  <select
                    value={predictType}
                    onChange={(e) => setPredictType(e.target.value)}
                    className="w-full text-xs rounded-lg border border-slate-200 p-2 text-slate-700 focus:outline-none cursor-pointer"
                  >
                    <option value="Apartment">Apartment</option>
                    <option value="PG">PG Co-living</option>
                    <option value="Hostel">Hostel</option>
                    <option value="Villa">Luxury Villa</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Bedrooms</label>
                  <input
                    type="number"
                    min="1"
                    max="6"
                    value={predictBedrooms}
                    onChange={(e) => setPredictBedrooms(e.target.value)}
                    className="w-full text-xs rounded-lg border border-slate-200 p-2 text-slate-700 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Amenities</label>
                <input
                  type="text"
                  value={predictAmenities}
                  onChange={(e) => setPredictAmenities(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-200 px-3 py-2 text-slate-700 focus:outline-none"
                />
              </div>

              <button
                onClick={() => callAiService('rent-prediction', { location: predictLocation, type: predictType, bedrooms: predictBedrooms, amenities: predictAmenities })}
                disabled={loading}
                className="w-full flex items-center justify-center space-x-2 rounded-xl bg-blue-600 hover:bg-blue-700 py-2.5 text-xs font-bold text-white shadow transition-all disabled:bg-slate-150 disabled:text-slate-400"
              >
                <span>Predict Cost Range</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: Budget Planner Form */}
        {activeTab === 'budget' && (
          <div className="space-y-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed flex items-start space-x-2.5">
              <Calculator className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
              <span>We estimate organic grocery prices, local water cans, power bills, and maid expenses to draw a dynamic budget sheet.</span>
            </div>

            <div className="space-y-3.5">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Monthly Rent ($)</label>
                <input
                  type="number"
                  value={budgetRent}
                  onChange={(e) => setBudgetRent(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-200 px-3 py-2 text-slate-700 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Target Neighborhood</label>
                  <input
                    type="text"
                    value={budgetLocation}
                    onChange={(e) => setBudgetLocation(e.target.value)}
                    className="w-full text-xs rounded-lg border border-slate-200 px-3 py-2 text-slate-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Accommodation</label>
                  <input
                    type="text"
                    value={budgetType}
                    onChange={(e) => setBudgetType(e.target.value)}
                    className="w-full text-xs rounded-lg border border-slate-200 px-3 py-2 text-slate-700 focus:outline-none"
                  />
                </div>
              </div>

              <button
                onClick={() => callAiService('budget-planner', { rent: budgetRent, location: budgetLocation, type: budgetType })}
                disabled={loading}
                className="w-full flex items-center justify-center space-x-2 rounded-xl bg-blue-600 hover:bg-blue-700 py-2.5 text-xs font-bold text-white shadow transition-all disabled:bg-slate-150 disabled:text-slate-400"
              >
                <span>Generate Budget Spreadsheet</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: Safety index Form */}
        {activeTab === 'safety' && (
          <div className="space-y-4">
            <div className="space-y-3.5">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Enter Locality Area</label>
                <input
                  type="text"
                  value={safetyLocation}
                  onChange={(e) => setSafetyLocation(e.target.value)}
                  placeholder="e.g. Koramangala 4th Block, Bangalore"
                  className="w-full text-xs rounded-lg border border-slate-200 px-3 py-2 text-slate-700 focus:outline-none"
                />
              </div>

              <button
                onClick={() => callAiService('safety-score', { location: safetyLocation })}
                disabled={loading}
                className="w-full flex items-center justify-center space-x-2 rounded-xl bg-blue-600 hover:bg-blue-700 py-2.5 text-xs font-bold text-white shadow transition-all disabled:bg-slate-150 disabled:text-slate-400"
              >
                <span>Calculate Safety & Transit Score</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 5: Fraud Guard scanner */}
        {activeTab === 'fraud' && (
          <div className="space-y-4">
            <div className="space-y-3.5">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Listing Title</label>
                <input
                  type="text"
                  value={fraudTitle}
                  onChange={(e) => setFraudTitle(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-200 px-3 py-2 text-slate-700 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Listed Rent ($/mo)</label>
                  <input
                    type="number"
                    value={fraudRent}
                    onChange={(e) => setFraudRent(e.target.value)}
                    className="w-full text-xs rounded-lg border border-slate-200 p-2 text-slate-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Deposit ($)</label>
                  <input
                    type="number"
                    value={fraudDeposit}
                    onChange={(e) => setFraudDeposit(e.target.value)}
                    className="w-full text-xs rounded-lg border border-slate-200 p-2 text-slate-700 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-lg border">
                <input
                  type="checkbox"
                  id="fraud-verified"
                  checked={fraudVerified}
                  onChange={(e) => setFraudVerified(e.target.checked)}
                  className="h-4 w-4 rounded text-blue-600"
                />
                <label htmlFor="fraud-verified" className="text-xs text-slate-700 font-semibold cursor-pointer">
                  Owner has fully verified biometric KYC
                </label>
              </div>

              <button
                onClick={() => callAiService('fraud-detection', { title: fraudTitle, rent: fraudRent, deposit: fraudDeposit, isVerified: fraudVerified })}
                disabled={loading}
                className="w-full flex items-center justify-center space-x-2 rounded-xl bg-blue-600 hover:bg-blue-700 py-2.5 text-xs font-bold text-white shadow transition-all disabled:bg-slate-150 disabled:text-slate-400"
              >
                <span>Scan for Fraud Cautions</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* AI Output Card Display */}
        {activeTab !== 'chat' && (loading || output) && (
          <div className="border-t border-slate-100 pt-5 space-y-3" id="ai-output-display">
            <span className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase block">AI Analysis Results</span>
            
            {loading ? (
              <div className="flex flex-col items-center py-10 space-y-3">
                <Bot className="h-8 w-8 text-blue-600 animate-bounce" />
                <p className="text-xs font-semibold text-slate-600">Formulating enterprise-level smart estimates...</p>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 text-xs text-slate-800 leading-relaxed font-sans space-y-2 prose">
                {output.split('\n').map((line, i) => {
                  if (line.startsWith('###')) {
                    return <h4 key={i} className="text-sm font-extrabold text-slate-900 mt-3 mb-1 first:mt-0">{line.replace('###', '').trim()}</h4>;
                  }
                  if (line.startsWith('*')) {
                    return <li key={i} className="list-disc list-inside ml-2">{line.replace('*', '').trim()}</li>;
                  }
                  if (line.startsWith('|')) {
                    return (
                      <div key={i} className="font-mono text-[10px] bg-white border border-slate-200 p-1 rounded my-0.5 whitespace-pre">
                        {line}
                      </div>
                    );
                  }
                  return <p key={i}>{line}</p>;
                })}
              </div>
            )}
          </div>
        )}

      </div>

      {/* Footer Branding */}
      <div className="border-t border-slate-100 p-4 text-center text-[10px] text-slate-400 font-mono shrink-0 bg-slate-50">
        SECOND HOME SAAS ORCHESTRATOR © 2026
      </div>

    </div>
  );
}
