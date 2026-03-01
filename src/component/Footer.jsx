import React from 'react'
import './componentstyle.css'
import { useLocation } from 'react-router-dom';

const FooteR = () => {
    const location = useLocation();
  
    if (location.pathname.startsWith("/admin")) {
      return null;
    }
  return (
    <div className="footer"><div id='foote-brand'>© 2025 School Management Panel</div></div>
  )
}

export default FooteR