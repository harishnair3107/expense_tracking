import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import '../../styles/Dashboard.css';

const InsightBanner = ({ message }) => {
  return (
    <div className="insight-banner">
      <div className="insight-content">
        <div className="insight-icon">
          <Sparkles size={20} />
        </div>
        <p>{message}</p>
      </div>
      <button className="insight-action">
        Review Details <ArrowRight size={16} />
      </button>
    </div>
  );
};

export default InsightBanner;
