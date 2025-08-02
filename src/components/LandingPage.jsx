/**
 * LANDING PAGE COMPONENT - BILINGUAL RESTAURANT HOMEPAGE
 * 
 * This is the homepage/welcome screen that displays:
 * - Restaurant logo with proper typography
 * - Language-aware "View Menu" button
 * - RTL/LTR button layout based on language
 * - Social media icons
 * - Smooth animations
 * 
 * LANGUAGE FEATURES:
 * - Button text: "View Menu" (EN) / "عرض المنيو" (AR)
 * - Font switching: Inter (EN) / Zain (AR)
 * - Layout: LTR (EN) / RTL (AR) button direction
 */

import { useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react'; // Language-aware arrow icon
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();
  
  // LANGUAGE STATE - Syncs with MenuPage language selection
  const [currentLanguage, setCurrentLanguage] = useState('arabic');

  /**
   * LANGUAGE PERSISTENCE
   * Reads language preference set by MenuPage's language selector
   * Ensures consistent language experience across pages
   */
  useEffect(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage');
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  /**
   * NAVIGATION HANDLER
   * Routes to MenuPage when "View Menu" button is clicked
   */
  const handleViewMenu = () => {
    navigate('/menu');
  };

  return (
    <div className="landing-page">
      <div className="landing-content">
        <div className="logo-section">
          <img 
            src="/DoodlePNGlogo.png" 
            alt="Doodle Restaurant Logo" 
            className="main-logo"
          />
        </div>

        <div className="cta-section">
          {currentLanguage === 'arabic' ? (
            <button 
              className="view-menu-btn rtl"
              onClick={handleViewMenu}
            >
              <ArrowUpRight className="btn-icon" size={24} />
              <span className="btn-text font-arabic">
                عرض المنيو
              </span>
            </button>
          ) : (
            <button 
              className="view-menu-btn ltr"
              onClick={handleViewMenu}
            >
              <span className="btn-text font-english">
                View Menu
              </span>
              <ArrowUpRight className="btn-icon" size={24} />
            </button>
          )}
        </div>

        <div className="social-section">
          <div className="social-icons">
            <div className="social-icon facebook">
              <a href="https://www.facebook.com/p/Doodle-Iraq-دوودل-عراق-61575901216239/" target="_blank" rel="noopener noreferrer" aria-label="Visit Doodle on Facebook" className="social-icon facebook">
              
              </a>
              <div className="icon-circle">
                <img src="/facebookICON.png" alt="Facebook" />
              </div>
            </div>
            <a 
              href="https://www.instagram.com/doodle_iq/" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Visit Doodle on Instagram"
              className="social-icon instagram"
            >
              <div className="icon-circle">
                <img src="/instagramICON.png" alt="Instagram" />
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;