import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';

const IconSymptom = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>;
const IconVideo = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>;
const IconRecords = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>;
const IconCalendar = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>;

function Navbar() {
    const scrollToSection = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className="w-full fixed top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-white/40 px-6 py-4 flex justify-between items-center transition-all shadow-sm">
            <Link to="/" className="flex items-center gap-3 cursor-pointer group">
                <div className="h-10 w-10 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                </div>
                <span className="font-extrabold text-2xl text-slate-800 tracking-tight">NextGen<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Health</span></span>
            </Link>
            <div className="hidden md:flex gap-8 font-bold text-sm text-slate-600">
                <button onClick={() => scrollToSection('how-it-works')} className="hover:text-blue-600 transition-colors">How it Works</button>
                <button onClick={() => scrollToSection('ai-features')} className="hover:text-blue-600 transition-colors">AI Features</button>
                <Link to="/login/Doctor" className="hover:text-blue-600 transition-colors">For Providers</Link>
            </div>
            <Link to="/login/Patient" className="bg-slate-900 text-white px-6 py-2.5 rounded-full font-bold hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/30 transition-all text-sm transform hover:-translate-y-0.5">
                Get Started
            </Link>
        </nav>
    );
}

function Home() {
    return (
        <div className="min-h-screen bg-slate-50 relative flex flex-col items-center pt-24 pb-12">
            <Navbar />
            
            {/* Hero Section */}
            <div className="z-10 w-full max-w-6xl flex flex-col items-center px-4">
                <div className="bg-white/80 backdrop-blur-xl p-12 rounded-[3rem] shadow-2xl w-full text-center border border-white/60 mb-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-gradient-to-br from-blue-200 to-indigo-200 rounded-full blur-3xl opacity-50"></div>
                    
                    <div className="mb-8 flex justify-center">
                        <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 font-bold text-sm mb-6 shadow-sm">
                            <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2 animate-ping"></span>
                            Platform v2.0 is now live
                        </div>
                    </div>
                    <h1 className="text-6xl md:text-7xl font-extrabold text-slate-800 mb-6 tracking-tight leading-tight">
                        Healthcare, <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">Reimagined.</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-500 mb-14 font-medium max-w-2xl mx-auto leading-relaxed">
                        Experience the fastest, most reliable virtual hospital. Powered by advanced AI to help you feel better, sooner.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto relative z-10">
                        <Link to="/login/Patient" className="group p-10 bg-white/90 rounded-[2rem] hover:bg-gradient-to-br hover:from-blue-600 hover:to-indigo-700 transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-blue-500/20 cursor-pointer border border-white transform hover:-translate-y-2">
                            <div className="w-16 h-16 bg-blue-100 group-hover:bg-white/20 rounded-2xl flex items-center justify-center text-blue-600 group-hover:text-white mb-6 transition-colors">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                            </div>
                            <h2 className="text-3xl font-bold text-slate-800 group-hover:text-white mb-3 transition-colors text-left">For Patients</h2>
                            <p className="text-slate-500 text-lg group-hover:text-blue-100 transition-colors text-left">Book instant appointments, run AI symptom checks, and securely consult doctors.</p>
                        </Link>
                        
                        <Link to="/login/Doctor" className="group p-10 bg-white/90 rounded-[2rem] hover:bg-gradient-to-br hover:from-indigo-600 hover:to-purple-700 transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-indigo-500/20 cursor-pointer border border-white transform hover:-translate-y-2">
                            <div className="w-16 h-16 bg-indigo-100 group-hover:bg-white/20 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:text-white mb-6 transition-colors">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg>
                            </div>
                            <h2 className="text-3xl font-bold text-slate-800 group-hover:text-white mb-3 transition-colors text-left">For Doctors</h2>
                            <p className="text-slate-500 text-lg group-hover:text-indigo-100 transition-colors text-left">Manage your digital clinic, leverage AI medical scribes, and issue e-prescriptions.</p>
                        </Link>
                    </div>
                </div>
            </div>

            {/* How It Works Section */}
            <div id="how-it-works" className="w-full max-w-6xl px-4 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-extrabold text-slate-800 mb-4">How NextGen Works</h2>
                    <p className="text-xl text-slate-500 font-medium">A seamless experience from symptoms to recovery.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="text-center">
                        <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">1</div>
                        <h3 className="text-2xl font-bold text-slate-800 mb-3">AI Triage</h3>
                        <p className="text-slate-600 leading-relaxed">Describe your symptoms to our intelligent AI assistant. It analyzes your input to understand urgency and direct you to the right specialist.</p>
                    </div>
                    <div className="text-center">
                        <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">2</div>
                        <h3 className="text-2xl font-bold text-slate-800 mb-3">Virtual Consult</h3>
                        <p className="text-slate-600 leading-relaxed">Connect with a licensed provider via our secure, high-definition video portal right from your living room.</p>
                    </div>
                    <div className="text-center">
                        <div className="w-20 h-20 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">3</div>
                        <h3 className="text-2xl font-bold text-slate-800 mb-3">Instant Care</h3>
                        <p className="text-slate-600 leading-relaxed">Receive your diagnosis, treatment plan, and e-prescriptions instantly in your secure digital health vault.</p>
                    </div>
                </div>
            </div>

            {/* AI Features Section */}
            <div id="ai-features" className="w-full bg-slate-900 py-24 px-4 text-white">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-extrabold mb-4">Powered by Generative AI</h2>
                        <p className="text-xl text-slate-400 font-medium">We've integrated state-of-the-art AI to supercharge healthcare.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="bg-slate-800 p-10 rounded-[2rem] border border-slate-700">
                            <div className="w-14 h-14 bg-teal-500/20 text-teal-400 rounded-xl flex items-center justify-center mb-6">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>
                            </div>
                            <h3 className="text-2xl font-bold mb-4">AI Medical Scribe for Doctors</h3>
                            <p className="text-slate-300 leading-relaxed mb-6">During video consultations, our AI listens and automatically transcribes the conversation into standard clinical SOAP notes (Subjective, Objective, Assessment, Plan) in real-time, reducing administrative burden by 80%.</p>
                        </div>
                        <div className="bg-slate-800 p-10 rounded-[2rem] border border-slate-700">
                            <div className="w-14 h-14 bg-green-500/20 text-green-400 rounded-xl flex items-center justify-center mb-6">
                                <IconSymptom />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Conversational Symptom Checker</h3>
                            <p className="text-slate-300 leading-relaxed mb-6">Patients can chat with our trained medical AI model. It asks smart follow-up questions to identify potential conditions and recommend the appropriate level of care before they even see a doctor.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ... Login & Register are mostly unchanged
function Login() {
  const { role } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const colorClass = role === 'Patient' ? 'blue' : 'indigo';

  const handleSubmit = (e) => {
      e.preventDefault();
      setIsLoading(true);
      setTimeout(() => {
          setIsLoading(false);
          navigate(`/dashboard/${role}`);
      }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Navbar />
        <div className="bg-white/80 backdrop-blur-xl p-10 rounded-[2rem] shadow-2xl max-w-md w-full border border-white/60 mt-16">
            <button onClick={() => navigate('/')} className="text-slate-400 hover:text-slate-700 mb-8 flex items-center text-sm font-bold transition-colors">
                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg> Back
            </button>
            <div className={`w-16 h-16 bg-${colorClass}-100 rounded-2xl flex items-center justify-center mb-6 shadow-inner`}>
                <svg className={`w-8 h-8 text-${colorClass}-600`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"></path></svg>
            </div>
            <h2 className="text-4xl font-extrabold text-slate-800 mb-2">{role} Login</h2>
            <p className="text-slate-500 mb-8 font-medium">Welcome to the Next-Gen platform.</p>
            
            <form onSubmit={handleSubmit}>
                <div className="mb-5">
                    <label className="block text-slate-700 text-sm font-bold mb-2">Email Address</label>
                    <input type="email" required disabled={isLoading} className={`w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-4 focus:ring-${colorClass}-500/20 transition-all font-medium text-slate-800`} placeholder="you@example.com" defaultValue={role==="Patient" ? "patient@example.com" : "doctor@example.com"} />
                </div>
                <div className="mb-8">
                    <label className="block text-slate-700 text-sm font-bold mb-2">Password</label>
                    <input type="password" required disabled={isLoading} className={`w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-4 focus:ring-${colorClass}-500/20 transition-all font-medium text-slate-800`} placeholder="••••••••" defaultValue="password123" />
                </div>
                <button type="submit" disabled={isLoading} className={`w-full bg-${colorClass}-600 hover:bg-${colorClass}-700 text-white font-bold py-4 px-4 rounded-xl transition-all hover:shadow-lg hover:shadow-${colorClass}-500/30 transform hover:-translate-y-1 mb-6 text-lg flex justify-center items-center ${isLoading ? 'opacity-75 cursor-not-allowed' : ''}`}>
                    {isLoading ? (
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    ) : 'Secure Login'}
                </button>
            </form>
            
            <p className="text-center text-slate-600 font-medium">
                Don't have an account? <Link to={`/register/${role}`} className={`text-${colorClass}-600 font-bold hover:text-${colorClass}-800 transition-colors ${isLoading ? 'pointer-events-none' : ''}`}>Register here</Link>
            </p>
        </div>
    </div>
  );
}

function Register() {
  const { role } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const colorClass = role === 'Patient' ? 'blue' : 'indigo';

  const handleSubmit = (e) => {
      e.preventDefault();
      setIsLoading(true);
      setTimeout(() => {
          setIsLoading(false);
          navigate(`/dashboard/${role}`);
      }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <Navbar />
      <div className="bg-white/80 backdrop-blur-xl p-10 rounded-[2rem] shadow-2xl max-w-md w-full border border-white/60 mt-16">
          <button onClick={() => navigate(`/login/${role}`)} className="text-slate-400 hover:text-slate-700 mb-8 flex items-center text-sm font-bold transition-colors">
              <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg> Back to Login
          </button>
          <h2 className="text-4xl font-extrabold text-slate-800 mb-2">Create Account</h2>
          <p className="text-slate-500 mb-8 font-medium">Join as a {role} to get started.</p>
          
          <form onSubmit={handleSubmit}>
              <div className="mb-4">
                  <label className="block text-slate-700 text-sm font-bold mb-2">Full Name</label>
                  <input type="text" required disabled={isLoading} className={`w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-4 focus:ring-${colorClass}-500/20 transition-all font-medium`} placeholder="John Doe" />
              </div>
              <div className="mb-4">
                  <label className="block text-slate-700 text-sm font-bold mb-2">Email Address</label>
                  <input type="email" required disabled={isLoading} className={`w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-4 focus:ring-${colorClass}-500/20 transition-all font-medium`} placeholder="you@example.com" />
              </div>
              <div className="mb-8">
                  <label className="block text-slate-700 text-sm font-bold mb-2">Password</label>
                  <input type="password" required disabled={isLoading} className={`w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-4 focus:ring-${colorClass}-500/20 transition-all font-medium`} placeholder="••••••••" />
              </div>
              <button type="submit" disabled={isLoading} className={`w-full bg-${colorClass}-600 hover:bg-${colorClass}-700 text-white font-bold py-4 px-4 rounded-xl transition-all hover:shadow-lg hover:shadow-${colorClass}-500/30 transform hover:-translate-y-1 text-lg flex justify-center items-center ${isLoading ? 'opacity-75 cursor-not-allowed' : ''}`}>
                  {isLoading ? 'Creating Account...' : 'Complete Registration'}
              </button>
          </form>
      </div>
    </div>
  );
}

const Modal = ({ isOpen, onClose, title, children, dark = false }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={onClose}></div>
            <div className={`${dark ? 'bg-slate-800 text-white border-slate-700' : 'bg-white text-slate-800'} rounded-[2rem] p-8 w-full max-w-2xl relative z-10 shadow-2xl border max-h-[90vh] overflow-y-auto`}>
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold">{title}</h3>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200/20 transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
};

// Toast Component for Notifications
const Toast = ({ message, onClose }) => {
    if (!message) return null;
    return (
        <div className="fixed bottom-10 right-10 z-50 bg-slate-900 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <span className="font-bold">{message}</span>
        </div>
    );
};

function Dashboard() {
  const { role } = useParams();
  const navigate = useNavigate();
  const colorClass = role === 'Patient' ? 'blue' : 'indigo';
  
  const [toastMsg, setToastMsg] = useState(null);
  const showToast = (msg) => {
      setToastMsg(msg);
      setTimeout(() => setToastMsg(null), 4000);
  };

  const [isSymptomOpen, setSymptomOpen] = useState(false);
  const [isVideoOpen, setVideoOpen] = useState(false);
  const [isScribeOpen, setScribeOpen] = useState(false);
  const [isBookOpen, setBookOpen] = useState(false);
  const [isRecordsOpen, setRecordsOpen] = useState(false);
  const [isPatientDBOpen, setPatientDBOpen] = useState(false);

  // --- AI Symptom Checker State & Logic ---
  const [chatLog, setChatLog] = useState([{ sender: 'ai', text: 'Hello! I am your AI medical assistant. Please describe your symptoms in detail.' }]);
  const [chatInput, setChatInput] = useState('');
  const [isAiTyping, setIsAiTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatLog, isAiTyping, isSymptomOpen]);

  const handleChatSubmit = (e) => {
      e.preventDefault();
      if(!chatInput.trim()) return;
      
      const newUserMsg = { sender: 'user', text: chatInput };
      setChatLog(prev => [...prev, newUserMsg]);
      setChatInput('');
      setIsAiTyping(true);

      setTimeout(() => {
          setIsAiTyping(false);
          const aiResponse = getAiResponse(newUserMsg.text);
          setChatLog(prev => [...prev, { sender: 'ai', text: aiResponse }]);
      }, 1500 + Math.random() * 1000);
  };

  const getAiResponse = (input) => {
      const lowerInput = input.toLowerCase();
      if (lowerInput.includes('headache') || lowerInput.includes('fever')) {
          return "Based on your symptoms, this could be a viral infection. Are you experiencing any cough, sore throat, or body aches?";
      } else if (lowerInput.includes('yes')) {
          return "I recommend resting and staying hydrated. If symptoms persist for more than 3 days, it's best to consult a doctor. Would you like me to help you book an appointment?";
      } else {
          return "Thank you for the information. To give you a more accurate assessment, could you tell me how long you've been experiencing these symptoms?";
      }
  };

  // --- AI Medical Scribe State & Logic ---
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [soapNote, setSoapNote] = useState(null);
  const [isGeneratingSoap, setIsGeneratingSoap] = useState(false);

  const simulateTranscription = () => {
      if(isRecording) return;
      setIsRecording(true);
      setTranscript('');
      setSoapNote(null);
      const textToTranscribe = "Patient reports a mild headache for the past 3 days. Patient denies any fever, chills, or nausea. Blood pressure reads 120/80 which is normal. I will recommend over-the-counter pain relievers and rest. Follow up in one week if symptoms persist.";
      let words = textToTranscribe.split(' ');
      let currentIdx = 0;
      
      const interval = setInterval(() => {
          if (currentIdx < words.length) {
              setTranscript(prev => prev + (prev ? ' ' : '') + words[currentIdx]);
              currentIdx++;
          } else {
              clearInterval(interval);
              setIsRecording(false);
          }
      }, 250); // New word every 250ms
  };

  const generateSoapNote = () => {
      if(!transcript) return;
      setIsGeneratingSoap(true);
      setTimeout(() => {
          setIsGeneratingSoap(false);
          setSoapNote({
              subjective: "Patient reports mild headache for past 3 days. Denies fever, chills, or nausea.",
              objective: "Blood pressure 120/80 (Normal).",
              assessment: "Tension headache / mild viral syndrome.",
              plan: "Recommend OTC pain relievers and rest. Follow up in 1 week if no improvement."
          });
          showToast("SOAP Note successfully generated and saved!");
      }, 2000);
  };

  // --- Patient DB Logic ---
  const [dbSearch, setDbSearch] = useState('');
  const patients = [
      { name: 'Alice Johnson', id: '98234', condition: 'Hypertension' },
      { name: 'Bob Williams', id: '87123', condition: 'Diabetes Type II' },
      { name: 'Charlie Davis', id: '44321', condition: 'Asthma' }
  ];
  const filteredPatients = patients.filter(p => p.name.toLowerCase().includes(dbSearch.toLowerCase()) || p.id.includes(dbSearch));

  const bookSubmit = (e) => {
      e.preventDefault();
      setBookOpen(false);
      showToast("Appointment Booked Successfully!");
  }

  const handleDownload = (docName) => {
      showToast(`Downloading ${docName}...`);
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8 flex justify-center items-start pt-24">
        <Navbar />
        <Toast message={toastMsg} onClose={() => setToastMsg(null)} />
        
        <div className="w-full max-w-7xl">
            <div className="bg-white/80 backdrop-blur-xl p-8 rounded-[2rem] shadow-xl w-full mb-10 flex justify-between items-center border border-white/60">
                <div className="flex items-center gap-5">
                    <div className={`w-14 h-14 bg-gradient-to-br from-${colorClass}-500 to-${colorClass}-700 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg border-2 border-white`}>
                        {role[0]}
                    </div>
                    <div>
                        <h2 className={`text-3xl font-extrabold text-slate-800`}>{role} Dashboard</h2>
                        <p className="text-slate-500 font-medium text-lg">Welcome back. Everything looks secure.</p>
                    </div>
                </div>
                <button onClick={() => navigate('/')} className="bg-white hover:bg-slate-50 text-slate-700 font-bold py-3 px-6 rounded-xl transition-all shadow-md hover:shadow-lg border border-slate-100 flex items-center transform hover:-translate-y-0.5">
                    <svg className="w-5 h-5 mr-2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg> Logout
                </button>
            </div>
            
            {role === 'Patient' ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-[2rem] border border-blue-100 shadow-xl shadow-blue-500/5 relative overflow-hidden group hover:shadow-2xl hover:shadow-blue-500/10 transition-all">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform"></div>
                        <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-md shadow-blue-500/30"><IconCalendar /></div>
                        <h3 className="font-bold text-2xl text-slate-800 mb-2">Appointments</h3>
                        <p className="text-slate-500 font-medium mb-8">Manage and schedule your doctor visits.</p>
                        <button onClick={() => setBookOpen(true)} className="w-full bg-slate-900 text-white px-5 py-4 rounded-xl text-md font-bold hover:bg-blue-600 transition-colors shadow-md">Book New Visit</button>
                    </div>
                    
                    <div className="bg-white p-8 rounded-[2rem] border border-green-100 shadow-xl shadow-green-500/5 relative overflow-hidden group hover:shadow-2xl hover:shadow-green-500/10 transition-all">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform"></div>
                        <div className="w-14 h-14 bg-green-500 rounded-2xl flex items-center justify-center text-white mb-6 shadow-md shadow-green-500/30"><IconSymptom /></div>
                        <h3 className="font-bold text-2xl text-slate-800 mb-2">AI Symptom Check</h3>
                        <p className="text-slate-500 font-medium mb-8">Analyze symptoms with advanced predictive AI.</p>
                        <button onClick={() => setSymptomOpen(true)} className="w-full bg-green-500 text-white px-5 py-4 rounded-xl text-md font-bold hover:bg-green-600 transition-colors shadow-md shadow-green-500/20">Start Analysis</button>
                    </div>
                    
                    <div className="bg-white p-8 rounded-[2rem] border border-purple-100 shadow-xl shadow-purple-500/5 relative overflow-hidden group hover:shadow-2xl hover:shadow-purple-500/10 transition-all">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform"></div>
                        <div className="w-14 h-14 bg-purple-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-md shadow-purple-500/30"><IconRecords /></div>
                        <h3 className="font-bold text-2xl text-slate-800 mb-2">Digital Records</h3>
                        <p className="text-slate-500 font-medium mb-8">Access your lab results, imaging, and prescriptions.</p>
                        <button onClick={() => setRecordsOpen(true)} className="w-full bg-purple-50 text-purple-700 border border-purple-200 px-5 py-4 rounded-xl text-md font-bold hover:bg-purple-100 transition-colors">View Vault</button>
                    </div>

                    <div className="lg:col-span-3 bg-gradient-to-r from-slate-900 to-indigo-900 p-10 rounded-[2rem] shadow-2xl text-white flex flex-col md:flex-row items-center justify-between mt-4 border border-indigo-500/30">
                        <div>
                            <h3 className="text-3xl font-extrabold mb-2 flex items-center"><span className="w-3 h-3 rounded-full bg-red-500 mr-3 animate-pulse"></span> Teleconsultation Active</h3>
                            <p className="text-indigo-200 text-lg">Dr. Smith is waiting for you in the virtual clinic.</p>
                        </div>
                        <button onClick={() => setVideoOpen(true)} className="mt-6 md:mt-0 bg-white text-indigo-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-50 transition-colors shadow-lg flex items-center transform hover:scale-105">
                            <IconVideo /> <span className="ml-2">Join Video Call</span>
                        </button>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-[2rem] border border-indigo-100 shadow-xl shadow-indigo-500/5 relative overflow-hidden group hover:shadow-2xl hover:shadow-indigo-500/10 transition-all">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform"></div>
                        <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-md shadow-indigo-500/30"><IconVideo /></div>
                        <h3 className="font-bold text-2xl text-slate-800 mb-2">Live Queue</h3>
                        <p className="text-slate-500 font-medium mb-8">1 Patient waiting. Admit them to the virtual room.</p>
                        <button onClick={() => setVideoOpen(true)} className="w-full bg-slate-900 text-white px-5 py-4 rounded-xl text-md font-bold hover:bg-indigo-600 transition-colors shadow-md">Open Clinic Room</button>
                    </div>
                    
                    <div className="bg-white p-8 rounded-[2rem] border border-teal-100 shadow-xl shadow-teal-500/5 relative overflow-hidden group hover:shadow-2xl hover:shadow-teal-500/10 transition-all">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform"></div>
                        <div className="w-14 h-14 bg-teal-500 rounded-2xl flex items-center justify-center text-white mb-6 shadow-md shadow-teal-500/30">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>
                        </div>
                        <h3 className="font-bold text-2xl text-slate-800 mb-2">AI Medical Scribe</h3>
                        <p className="text-slate-500 font-medium mb-8">Auto-transcribe speech into structured clinical notes.</p>
                        <button onClick={() => setScribeOpen(true)} className="w-full bg-teal-500 text-white px-5 py-4 rounded-xl text-md font-bold hover:bg-teal-600 transition-colors shadow-md shadow-teal-500/20">Launch Scribe</button>
                    </div>
                    
                    <div className="bg-white p-8 rounded-[2rem] border border-orange-100 shadow-xl shadow-orange-500/5 relative overflow-hidden group hover:shadow-2xl hover:shadow-orange-500/10 transition-all">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform"></div>
                        <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center text-white mb-6 shadow-md shadow-orange-500/30"><IconRecords /></div>
                        <h3 className="font-bold text-2xl text-slate-800 mb-2">Patient Database</h3>
                        <p className="text-slate-500 font-medium mb-8">Search records, histories, and issue E-prescriptions.</p>
                        <button onClick={() => setPatientDBOpen(true)} className="w-full bg-orange-50 text-orange-700 border border-orange-200 px-5 py-4 rounded-xl text-md font-bold hover:bg-orange-100 transition-colors">Access DB</button>
                    </div>
                </div>
            )}

            {/* Modals */}
            <Modal isOpen={isBookOpen} onClose={() => setBookOpen(false)} title="📅 Book Appointment">
                <form onSubmit={bookSubmit} className="flex flex-col gap-4">
                    <div>
                        <label className="block text-slate-700 font-bold mb-2">Select Specialty</label>
                        <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none">
                            <option>General Physician</option>
                            <option>Cardiologist</option>
                            <option>Dermatologist</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-slate-700 font-bold mb-2">Select Date & Time</label>
                        <input type="datetime-local" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                    </div>
                    <div>
                        <label className="block text-slate-700 font-bold mb-2">Symptoms (Optional)</label>
                        <textarea rows="3" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="Briefly describe your issue..."></textarea>
                    </div>
                    <button type="submit" className="mt-4 w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-500/30 transition-colors text-lg">Confirm Booking</button>
                </form>
            </Modal>

            <Modal isOpen={isRecordsOpen} onClose={() => setRecordsOpen(false)} title="📂 My Medical Records">
                <div className="flex flex-col gap-4">
                    {[
                        { name: 'Complete Blood Count (CBC).pdf', date: 'Oct 12, 2025', size: '2.4 MB' },
                        { name: 'Chest X-Ray Report.pdf', date: 'Sep 05, 2025', size: '5.1 MB' },
                        { name: 'Dr. Smith Consultation Notes.pdf', date: 'Aug 22, 2025', size: '1.2 MB' }
                    ].map((doc, idx) => (
                        <div key={idx} onClick={() => handleDownload(doc.name)} className="flex justify-between items-center p-4 bg-slate-50 border border-slate-200 rounded-xl hover:bg-purple-50 hover:border-purple-200 transition-colors cursor-pointer group">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800">{doc.name}</h4>
                                    <p className="text-xs text-slate-500 font-medium">{doc.date} • {doc.size}</p>
                                </div>
                            </div>
                            <button className="text-purple-600 font-bold text-sm bg-white px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity border border-purple-200">Download</button>
                        </div>
                    ))}
                    <button className="mt-4 w-full border-2 border-dashed border-slate-300 text-slate-500 font-bold py-4 rounded-xl hover:bg-slate-50 transition-colors">
                        + Upload New Document
                    </button>
                </div>
            </Modal>

            <Modal isOpen={isPatientDBOpen} onClose={() => setPatientDBOpen(false)} title="👥 Patient Database">
                <div className="mb-6">
                    <div className="relative">
                        <svg className="w-5 h-5 absolute left-4 top-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        <input value={dbSearch} onChange={e=>setDbSearch(e.target.value)} type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 font-medium focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Search by name or ID..." />
                    </div>
                </div>
                <div className="flex flex-col gap-3">
                    {filteredPatients.length > 0 ? filteredPatients.map((patient, idx) => (
                        <div key={idx} className="flex justify-between items-center p-4 bg-white border border-slate-200 rounded-xl hover:border-orange-200 hover:shadow-md transition-all cursor-pointer group">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold text-lg">
                                    {patient.name[0]}
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800">{patient.name}</h4>
                                    <p className="text-sm text-slate-500 font-medium">ID: {patient.id} • {patient.condition}</p>
                                </div>
                            </div>
                            <button className="text-orange-600 font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity bg-orange-50 px-4 py-2 rounded-lg">View Profile</button>
                        </div>
                    )) : (
                        <div className="text-center text-slate-500 py-8 font-medium">No patients found.</div>
                    )}
                </div>
            </Modal>

            <Modal isOpen={isSymptomOpen} onClose={() => setSymptomOpen(false)} title="✨ AI Symptom Analyzer">
                <div className="h-80 bg-slate-50 rounded-xl p-4 overflow-y-auto mb-4 border border-slate-200 flex flex-col gap-3">
                    {chatLog.map((msg, idx) => (
                        <div key={idx} className={`p-4 rounded-2xl max-w-[80%] ${msg.sender === 'ai' ? 'bg-white border border-slate-200 self-start text-slate-800 rounded-tl-none shadow-sm' : 'bg-green-600 text-white self-end rounded-tr-none shadow-md'}`}>
                            <p className="font-medium text-sm leading-relaxed">{msg.text}</p>
                        </div>
                    ))}
                    {isAiTyping && (
                        <div className="bg-white border border-slate-200 self-start text-slate-800 rounded-2xl rounded-tl-none p-4 shadow-sm flex items-center gap-2">
                            <span className="flex h-2 w-2 rounded-full bg-slate-400 animate-bounce"></span>
                            <span className="flex h-2 w-2 rounded-full bg-slate-400 animate-bounce" style={{animationDelay: '0.1s'}}></span>
                            <span className="flex h-2 w-2 rounded-full bg-slate-400 animate-bounce" style={{animationDelay: '0.2s'}}></span>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
                <form onSubmit={handleChatSubmit} className="flex gap-2">
                    <input value={chatInput} onChange={e => setChatInput(e.target.value)} type="text" disabled={isAiTyping} className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 font-medium disabled:opacity-50" placeholder="E.g., I have a headache and mild fever..." />
                    <button type="submit" disabled={isAiTyping} className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-md disabled:opacity-50">Send</button>
                </form>
            </Modal>

            <Modal isOpen={isVideoOpen} onClose={() => setVideoOpen(false)} title="🔴 WebRTC Secure Room" dark={true}>
                <div className="w-full h-96 bg-black rounded-2xl overflow-hidden relative border border-slate-700 shadow-inner">
                    <div className="absolute inset-0 flex items-center justify-center flex-col">
                        <div className="w-24 h-24 rounded-full bg-white/10 flex items-center justify-center mb-4 animate-pulse">
                            <svg className="w-10 h-10 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                        </div>
                        <p className="text-white/60 font-medium animate-pulse">Waiting for {role === 'Patient' ? 'Doctor' : 'Patient'} to join...</p>
                    </div>
                    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-4">
                        <button className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white shadow-lg hover:bg-red-700 transition-colors" onClick={() => setVideoOpen(false)}>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 8l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M5 3a2 2 0 00-2 2v1c0 8.284 6.716 15 15 15h1a2 2 0 002-2v-3.28a1 1 0 00-.684-.948l-4.493-1.498a1 1 0 00-1.21.502l-1.13 2.257a11.042 11.042 0 01-5.516-5.517l2.257-1.128a1 1 0 00.502-1.21L9.228 3.683A1 1 0 008.279 3H5z"></path></svg>
                        </button>
                        <button className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center text-white shadow-lg hover:bg-slate-600 transition-colors">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>
                        </button>
                    </div>
                </div>
            </Modal>

            <Modal isOpen={isScribeOpen} onClose={() => setScribeOpen(false)} title="🎙️ Next-Gen AI Medical Scribe">
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-teal-200 rounded-2xl bg-teal-50 relative overflow-hidden">
                        {isRecording && <div className="absolute inset-0 bg-teal-100 opacity-20 animate-pulse"></div>}
                        <div className="relative z-10 flex flex-col items-center">
                            <button onClick={simulateTranscription} disabled={isRecording} className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 text-white shadow-lg transition-all ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-teal-600 hover:bg-teal-700'}`}>
                                {isRecording ? (
                                    <span className="w-6 h-6 bg-white rounded-sm"></span> // Stop square
                                ) : (
                                    <svg className="w-10 h-10 ml-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd"></path></svg>
                                )}
                            </button>
                            <h4 className="font-bold text-teal-900 text-xl">{isRecording ? 'Listening to consultation...' : 'Ready to record'}</h4>
                            <p className="text-teal-700 text-sm mt-2">{isRecording ? 'Converting speech to text in real-time.' : 'Click to start the live transcription.'}</p>
                        </div>
                    </div>
                    
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 min-h-[150px]">
                        <h5 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-3">Live Transcription</h5>
                        <p className="text-slate-700 font-medium italic min-h-[40px]">
                            {transcript ? `"${transcript}"` : <span className="text-slate-400">Waiting for speech input...</span>}
                        </p>
                    </div>

                    {soapNote && (
                        <div className="bg-white border-2 border-teal-500 p-6 rounded-2xl shadow-lg animate-fade-in-up">
                            <div className="flex items-center gap-2 mb-4 text-teal-700 font-bold border-b border-teal-100 pb-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                AI Generated SOAP Note
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-teal-50 p-4 rounded-xl">
                                    <h6 className="font-bold text-teal-900 mb-1">Subjective</h6>
                                    <p className="text-teal-800 text-sm">{soapNote.subjective}</p>
                                </div>
                                <div className="bg-teal-50 p-4 rounded-xl">
                                    <h6 className="font-bold text-teal-900 mb-1">Objective</h6>
                                    <p className="text-teal-800 text-sm">{soapNote.objective}</p>
                                </div>
                                <div className="bg-teal-50 p-4 rounded-xl">
                                    <h6 className="font-bold text-teal-900 mb-1">Assessment</h6>
                                    <p className="text-teal-800 text-sm">{soapNote.assessment}</p>
                                </div>
                                <div className="bg-teal-50 p-4 rounded-xl">
                                    <h6 className="font-bold text-teal-900 mb-1">Plan</h6>
                                    <p className="text-teal-800 text-sm">{soapNote.plan}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    <button onClick={generateSoapNote} disabled={!transcript || isGeneratingSoap || isRecording} className={`w-full text-white px-6 py-4 rounded-xl font-bold shadow-md transition-all text-lg flex justify-center items-center ${!transcript || isRecording ? 'bg-slate-300 cursor-not-allowed' : 'bg-teal-600 hover:bg-teal-700'}`}>
                        {isGeneratingSoap ? (
                            <><svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Generating...</>
                        ) : 'Generate SOAP Note'}
                    </button>
                </div>
            </Modal>

        </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login/:role" element={<Login />} />
        <Route path="/register/:role" element={<Register />} />
        <Route path="/dashboard/:role" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
