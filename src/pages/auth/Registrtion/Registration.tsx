import React, { useState } from "react";
import "./Registration.css";
import bikeImage from "../../../assets/wel.jpg"; 
import paypalLogo from "../../../assets/Gro.png"; 

interface RegistrationProps {
  onNext: () => void;
}

const Registration: React.FC<RegistrationProps> = ({ onNext }) => {
  const [phone, setPhone] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.trim()) {
      onNext(); 
    }
  };

  return (
    <div className="reg-container" style={{ backgroundImage: `url(${bikeImage})` }}>
      <div className="reg-overlay">
        <div className="reg-content">
          
          <div className="reg-left">
            <div className="logo">
              <span className="t-red">T</span>
              <span className="t-white">R</span>
            </div>
            <h1>Добро пожаловать!</h1>
            
            <form onSubmit={handleSubmit} className="reg-form">
              <input 
                type="tel" 
                placeholder="Телефон" 
                className="reg-input" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)} 
                required 
              />
              <button type="submit" className="reg-button">
                Продолжить
              </button>
            </form>
          </div>

          <div className="reg-right">
            <div className="info-block">
              <h2>Оплати через PayPal!</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                Elementum ullamcorper quis a aenean ipsum massa ut lacus dictum.
              </p>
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

export default Registration;