import React, { useState } from "react";
import "./Registration.css";
import bikeImage from "../../../assets/wel.jpg"; 
import paypalLogo from "../../../assets/Gro.png"; 

const RegistrationData = ({ onFinish }: { onFinish: (name: string) => void }) => {
  const [formData, setFormData] = useState({
    firstName: "Андрей",
    lastName: "Вдовин",
    birthDate: "",
    gender: "M"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFinish(formData.firstName);
  };

  // 🟢 Эгер текст баштапкы мааниге барабар болсо, аны тазалоочу функция
  const clearField = (field: string, defaultValue: string) => {
    if (formData[field as keyof typeof formData] === defaultValue) {
      setFormData({ ...formData, [field]: "" });
    }
  };

  // 🟢 Эгер ичи бош калса, кайра баштапкы маанини коюучу функция
  const restoreField = (field: string, defaultValue: string) => {
    if (formData[field as keyof typeof formData] === "") {
      setFormData({ ...formData, [field]: defaultValue });
    }
  };

  return (
    <div className="reg-container" style={{ backgroundImage: `url(${bikeImage})` }}>
      <div className="reg-overlay">
        <div className="reg-content">
          <div className="reg-left">
            <div className="logo"><span className="t-red">T</span><span className="t-white">R</span></div>
            <h1>Регистрация</h1>
            <span className="sub-text">Шаг 1 из 2</span>

            <form onSubmit={handleSubmit} className="reg-form">
              <div className="reg-field">
                <span className="reg-label">Имя</span>
                <input 
                  type="text" 
                  className="reg-input dynamic-input" 
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  onFocus={() => clearField("firstName", "Андрей")} // Басканда өчүрөт
                  onBlur={() => restoreField("firstName", "Андрей")} // Бош болсо кайтарат
                  required 
                />
              </div>

              <div className="reg-field">
                <span className="reg-label">Фамилия</span>
                <input 
                  type="text" 
                  className="reg-input dynamic-input" 
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  onFocus={() => clearField("lastName", "Вдовин")} // Басканда өчүрөт
                  onBlur={() => restoreField("lastName", "Вдовин")} // Бош болсо кайтарат
                  required 
                />
              </div>

              {/* ... калган код (Дата рождения, Пол) өзгөрүүсүз калат ... */}
              <div className="reg-input-group">
                <div className="reg-field" style={{ flex: 2 }}>
                  <span className="reg-label">Дата рождения</span>
                  <input 
                    type="text" 
                    placeholder="ДД/ММ/ГГ"
                    className="reg-input" 
                    value={formData.birthDate}
                    onChange={(e) => setFormData({...formData, birthDate: e.target.value})}
                    required 
                  />
                </div>
                <div className="reg-field" style={{ flex: 1 }}>
                  <span className="reg-label">Пол</span>
                  <div className="gender-group">
                    <label className="gender-option"><input type="radio" name="gender" checked={formData.gender === "M"} onChange={() => setFormData({...formData, gender: "M"})} /> М</label>
                    <label className="gender-option"><input type="radio" name="gender" checked={formData.gender === "Ж"} onChange={() => setFormData({...formData, gender: "Ж"})} /> Ж</label>
                  </div>
                </div>
              </div>

              <button type="submit" className="reg-button" style={{ marginTop: "15px" }}>Продолжить</button>
            </form>
          </div>
          {/* ... оң жагы өзгөрүүсүз ... */}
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

export default RegistrationData;