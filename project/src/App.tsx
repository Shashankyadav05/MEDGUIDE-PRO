import { useState, useEffect } from 'react';
import {
  MessageSquare,
  Image,
  Pill,
  AlertTriangle,
  BookOpen,
  Bell,
  Moon,
  Sun,
  Save
} from 'lucide-react';
import Chat from './components/Chat';
import ImageAnalysis from './components/ImageAnalysis';
import MedicationInfo from './components/MedicationInfo';
import SymptomChecker from './components/SymptomChecker';
import HealthTips from './components/HealthTips';
import Reminders from './components/Reminders';
import type { SavedChat } from './types';

type TabType = 'chat' | 'image' | 'medication' | 'symptoms' | 'tips' | 'reminders' | 'saved';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('chat');
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [savedChats, setSavedChats] = useState<SavedChat[]>([]);

  useEffect(() => {
    // Load saved chats from localStorage
    const saved = localStorage.getItem('savedChats');
    if (saved) {
      setSavedChats(JSON.parse(saved));
    }

    // Apply dark mode
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">AI Medical Assistant</h1>
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                {darkMode ? (
                  <Sun className="w-5 h-5 text-yellow-500" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-500" />
                )}
              </button>
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-yellow-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">For informational purposes only</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg min-h-[600px] flex">
          {/* Sidebar */}
          <div className="w-20 border-r border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
            <nav className="flex flex-col items-center py-4 space-y-4">
              <button
                onClick={() => setActiveTab('chat')}
                className={`p-3 rounded-lg ${
                  activeTab === 'chat'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <MessageSquare className="w-6 h-6" />
              </button>
              <button
                onClick={() => setActiveTab('symptoms')}
                className={`p-3 rounded-lg ${
                  activeTab === 'symptoms'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <AlertTriangle className="w-6 h-6" />
              </button>
              <button
                onClick={() => setActiveTab('image')}
                className={`p-3 rounded-lg ${
                  activeTab === 'image'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <Image className="w-6 h-6" />
              </button>
              <button
                onClick={() => setActiveTab('medication')}
                className={`p-3 rounded-lg ${
                  activeTab === 'medication'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <Pill className="w-6 h-6" />
              </button>
              <button
                onClick={() => setActiveTab('tips')}
                className={`p-3 rounded-lg ${
                  activeTab === 'tips'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <BookOpen className="w-6 h-6" />
              </button>
              <button
                onClick={() => setActiveTab('reminders')}
                className={`p-3 rounded-lg ${
                  activeTab === 'reminders'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <Bell className="w-6 h-6" />
              </button>
              <button
                onClick={() => setActiveTab('saved')}
                className={`p-3 rounded-lg ${
                  activeTab === 'saved'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <Save className="w-6 h-6" />
              </button>
            </nav>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto">
            {activeTab === 'chat' && <Chat />}
            {activeTab === 'symptoms' && <SymptomChecker />}
            {activeTab === 'image' && <ImageAnalysis />}
            {activeTab === 'medication' && <MedicationInfo />}
            {activeTab === 'tips' && <HealthTips />}
            {activeTab === 'reminders' && <Reminders />}
            {activeTab === 'saved' && (
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Saved Chats</h2>
                <div className="space-y-4">
                  {savedChats.map((chat) => (
                    <div key={chat.id} className="border dark:border-gray-700 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {new Date(chat.timestamp).toLocaleString()}
                        </span>
                        <button
                          onClick={() => {
                            const updatedChats = savedChats.filter((c) => c.id !== chat.id);
                            setSavedChats(updatedChats);
                            localStorage.setItem('savedChats', JSON.stringify(updatedChats));
                          }}
                          className="text-red-500 hover:text-red-600"
                        >
                          Delete
                        </button>
                      </div>
                      <div className="space-y-2">
                        {chat.messages.map((message) => (
                          <div
                            key={message.id}
                            className={`p-2 rounded ${
                              message.role === 'user'
                                ? 'bg-blue-100 dark:bg-blue-900 ml-auto'
                                : 'bg-gray-100 dark:bg-gray-700'
                            }`}
                          >
                            {message.content}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>
            This AI Medical Assistant is for informational purposes only and should not
            replace professional medical advice, diagnosis, or treatment.
          </p>
          <p className="mt-2">
            If you're experiencing a medical emergency, please call your local
            emergency services immediately.
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;