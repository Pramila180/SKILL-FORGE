import { HashRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import UserRegister from './pages/UserRegister';
import ProfileView from './pages/ProfileView';
import IndustryUpload from './pages/IndustryUpload';
import AdminLogin from './pages/AdminLogin';
import UserLogin from './pages/UserLogin';
import VerifyId from './pages/VerifyId';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<UserRegister />} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/verify" element={<VerifyId />} />
        <Route path="/industry-upload" element={<IndustryUpload />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/profile/:id" element={<ProfileView />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
