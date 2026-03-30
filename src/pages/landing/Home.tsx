import React from "react";
import "./index.css";

import calen from "../../assets/Calendar.png";
import trai from "../../assets/Activity.png";
import clie from "../../assets/Chart.png";
import stat from "../../assets/Profile.png";
import sett from "../../assets/Setting.png";
import logo from "../../assets/Logo (1).png";

interface HomeProps {
  name: string;
  onOpenSchedule: () => void;
  onOpenStatistics: () => void;
  onOpenWorkout: () => void;
  onOpenSettings: () => void; // Жаңы: Настройка үчүн функция
}

const Home: React.FC<HomeProps> = ({ 
  name, 
  onOpenSchedule, 
  onOpenStatistics, 
  onOpenWorkout,
  onOpenSettings // Props катары кабыл алабыз
}) => {
  return (
    <div className="home-container">
      <header className="home-header">
        <button className="menu-btn">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <h1 className="welcome-text">Доброе утро, {name || "эмил"}!</h1>

        <div className="home-logo-mini">
          <img src={logo} alt="Logo" />
        </div>
      </header>

      <main className="home-grid">
        <div className="grid-item tall" onClick={onOpenSchedule} style={{ cursor: "pointer" }}>
          <div className="icon-box">
            <img src={calen} alt="Расписание" />
          </div>
          <span className="grid-label">Расписание</span>
        </div>

        <div className="grid-item" onClick={onOpenWorkout} style={{ cursor: "pointer" }}>
          <div className="icon-box">
            <img src={trai} alt="Тренировки" />
          </div>
          <span className="grid-label">Тренировки</span>
        </div>

        <div className="grid-item">
          <div className="icon-box">
            <img src={clie} alt="Клиенты" />
          </div>
          <span className="grid-label">Клиенты</span>
        </div>

        <div className="grid-item" onClick={onOpenStatistics} style={{ cursor: "pointer" }}>
          <div className="icon-box">
            <img src={stat} alt="Статистика" />
          </div>
          <span className="grid-label">Статистика</span>
        </div>

        {/* НАСТРОЙКИ - Эми бул баскыч да иштейт */}
        <div 
          className="grid-item" 
          onClick={onOpenSettings} 
          style={{ cursor: "pointer" }}
        >
          <div className="icon-box">
            <img src={sett} alt="Настройки" />
          </div>
          <span className="grid-label">Настройки</span>
        </div>
      </main>
    </div>
  );
};

export default Home;