import './App.css';
import HomePage from './Pages/HomePage';
import ChatPage from './Pages/ChatPage';
import { Route, Routes } from 'react-router-dom';
import { Toaster } from './components/ui/toaster';
import { ChatProvider } from './context/chatProvider';

function App() {
  return (
    <div className="App">
      <Toaster />
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/chat" element={<ChatPage />} />
      </Routes>
    
    </div>
  );
}

export default App;
  