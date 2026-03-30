import React, { useState } from "react";
import "./Registration.css";
import bikeImage from "../../../assets/wel.jpg"; 
import paypalLogo from "../../../assets/Gro.png"; 

const Verification = ({ onBack, onVerified }: { onBack: () => void, onVerified: () => void }) => {
  const [code, setCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onVerified(); 
  };

  return (
    <div className="reg-container" style={{ backgroundImage: `url(${bikeImage})` }}>
      <div className="reg-overlay">
        <div className="reg-content">
          
          <div className="reg-left">
            <div className="logo">
              <span className="t-red">T</span><span className="t-white">R</span>
            </div>
            <h1>Подтверждение</h1>
            <span className="sub-text">На номер +996 (999) 24-23-02 отправлен код</span>
            
            <form onSubmit={handleSubmit} className="reg-form">
              <input 
                type="text" 
                placeholder="Код из СМС" 
                className="reg-input" 
                value={code} 
                onChange={(e) => setCode(e.target.value)} 
                required 
              />
              
              <button type="button" className="resend-btn">
                Отправить повторно
              </button>
              
              <button type="submit" className="reg-button">
                Подтвердить
              </button>
            </form>
            
            <button onClick={onBack} className="back-btn">
              Изменить номер телефона
            </button>
          </div>

          <div className="reg-right">
            <div className="info-block">
              <h2>Оплати через PayPal!</h2>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Elementum ullamcorper quis a aenean ipsum massa ut lacus dictum.</p>
              <div className="paypal-icon">
                <img src={paypalLogo} alt="PayPal" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Verification;