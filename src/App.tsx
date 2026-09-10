import Navbar from './components/Navbar';
import Home from './pages/Home';
import Footer from './components/Footer';
import { DonateProvider } from './context/DonateContext';
import DonateModal from './components/DonateModal';
import FloatingActions from './components/FloatingActions';

function App() {
  return (
    <DonateProvider>
      <div className="min-h-screen flex flex-col bg-bg-base text-text-dark font-sans selection:bg-primary selection:text-white">
        {/* Navigation */}
        <Navbar />

        {/* Main Content */}
        <Home />

        {/* Footer */}
        <Footer />

        {/* Global Donation Modal */}
        <DonateModal />

        {/* Scroll-to-Top and WhatsApp Floating Buttons */}
        <FloatingActions />
      </div>
    </DonateProvider>
  );
}

export default App;
