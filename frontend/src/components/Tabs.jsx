import React, { useState } from 'react';

/**
 * Reusable Tabs component for organizing content
 * @param {Array} tabs - Array of tab objects with label and content
 * @param {number} defaultTab - Index of default active tab
 * @param {string} className - Additional CSS classes
 */
const Tabs = ({ tabs = [], defaultTab = 0, className = '' }) => {
  const [activeTab, setActiveTab] = useState(defaultTab);

  if (!tabs || tabs.length === 0) {
    return null;
  }

  return (
    <div className={`tabs-container ${className}`}>
      <div className="tabs-header">
        {tabs.map((tab, index) => (
          <button
            key={index}
            className={`tab-button ${activeTab === index ? 'active' : ''}`}
            onClick={() => setActiveTab(index)}
            aria-selected={activeTab === index}
            role="tab"
            aria-controls={`tab-panel-${index}`}
            id={`tab-${index}`}
          >
            {tab.icon && <span className="tab-icon">{tab.icon}</span>}
            {tab.label}
            {tab.badge && <span className="tab-badge">{tab.badge}</span>}
          </button>
        ))}
      </div>
      
      <div 
        className="tab-content"
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        id={`tab-panel-${activeTab}`}
      >
        {tabs[activeTab]?.content}
      </div>
    </div>
  );
};

export default Tabs;
