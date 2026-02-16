import { useState } from "react";
import "./SettingsMenu.css";
import "bootstrap/dist/css/bootstrap.min.css";

// hex colors from figma
const THEME_COLORS = [
  "#ef8d8d", "#ffc06e", "#ffe97d", "#b2ff9e",
  "#709467", "#6e8eff", "#9ec8ff", "#b984e1", "#ff9ef0",
  "#b0895a", "#7e6d5a", "#5b7065", "#6ba39b", "#5193a0"
];

export default function SettingsMenu() {
  const [firstOption, setFirst] = useState(false);

  const [secondOption, setSecond] = useState(false);
  
  const [selectedTheme, setSelectedTheme] = useState<number | null>(0);

  return (
    <div className="settings-container">

      {/* navbar */}
      <div className="settings-nav">
        <span className="settings-back-arrow">←</span>
        <span className="settings-money-label">money</span>
      </div>

      <div className="settings-main-content">

        {/* general */}
        <section className="settings-section">
          <h2 className="settings-title">General</h2>
          
          <div className="settings-row">
            <div className="form-check form-switch settings-switch">
              <input 
                className="form-check-input" 
                type="checkbox" 
                role="switch" 
                checked={firstOption}
                
                onChange={() => setFirst(!firstOption)} 
              />
            </div>
            <span className="settings-label">settings option</span>
          </div>

          <div className="settings-row">
            <div className="form-check form-switch settings-switch">
              <input 
                className="form-check-input" 
                type="checkbox" 
                role="switch" 
                checked={secondOption}
                onChange={() => setSecond(!secondOption)}
              />
            </div>
            <span className="settings-label">settings option</span>
            <input type="range" className="form-range settings-slider ms-auto" />
          </div>
        </section>

        {/* themes section */}
        <section className="settings-section">
          <h2 className="settings-title">Themes</h2>
          <div className="settings-theme-grid">

            {THEME_COLORS.map((color, index) => (
              <div 
                key={index} 
                className={`settings-theme-box ${selectedTheme === index ? 'is-active' : ''}`} 
                style={{ backgroundColor: color }}
                onClick={() => setSelectedTheme(index)}
              >
                {selectedTheme === index && <span className="settings-check">✓</span>}
              </div>
            ))}
          </div>
        </section>

        {/* miscellaneous */}
        <section className="settings-section">
          <h2 className="settings-title">Miscellaneous</h2>
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="settings-row">
              <div className="form-check form-switch settings-switch">
                <input className="form-check-input" type="checkbox" role="switch" />
              
              </div>
              <span className="settings-label">settings option</span>
            </div>
          ))}
        </section>
      </div>

      {/* button to release studygatchi */}
  
      <div className="settings-footer"> 
        <button className="settings-action-btn">release studygatchi :(</button>
      </div>
    </div>
  );
}