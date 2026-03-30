import React, { useState } from "react";
import "./Registration.css";
import bikeImage from "../../../assets/wel.jpg"; 
import paypalLogo from "../../../assets/Gro.png"; 

const RegistrationDataFinal = ({ onFinish, onSkip }: { onFinish: () => void, onSkip: () => void }) => {
  const [formData, setFormData] = useState({
    weight: "",
    ftp: "",
    nickname: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFinish(); 
  };

  return (
    <div className="reg-container" style={{ backgroundImage: `url(${bikeImage})` }}>
      <div className="reg-overlay">
        <div className="reg-content">
          
          <div className="reg-left">
            <div className="logo">
              <span className="t-red">T</span><span className="t-white">R</span>
            </div>
            <h1 className="reg-title">Регистрация</h1>
            <span className="step-indicator">Шаг 2 из 2</span>

            <form onSubmit={handleSubmit} className="reg-form">
              <div className="reg-input-group">
                <input 
                  type="text" 
                  placeholder="Вес, кг"
                  className="reg-input-dark" 
                  value={formData.weight}
                  onChange={(e) => setFormData({...formData, weight: e.target.value})}
                />
                <input 
                  type="text" 
                  placeholder="FTP, w"
                  className="reg-input-dark" 
                  value={formData.ftp}
                  onChange={(e) => setFormData({...formData, ftp: e.target.value})}
                />
              </div>

              <input 
                type="text" 
                placeholder="Никнейм"
                className="reg-input-dark" 
                value={formData.nickname}
                onChange={(e) => setFormData({...formData, nickname: e.target.value})}
                required 
              />

              <button type="submit" className="reg-button-gray">Готово</button>
            </form>
            
            <button onClick={onSkip} className="skip-link">Пропустить</button>
          </div>

          <div className="reg-right">
            <div className="info-block">
              <h2>Оплати через PayPal!</h2>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Elementum ullamcorper quis a aenean ipsum massa ut lacus dictum.</p>
              <div className="paypal-circle">
                <img src={paypalLogo} alt="P" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RegistrationDataFinal;