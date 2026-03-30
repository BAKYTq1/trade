import React, { useState, useRef, useEffect } from "react";
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import "./UserDetail.css";

export interface User {
  id: number;
  name: string;
  phone: string;
  visits: number;
  planned: number;
  lastVisit: string;
  birthDate: string;
  email?: string;
  lastName?: string;
  avatar?: string | null;
  gender?: string;
}

interface UserDetailProps {
  user: User;
  onBack: () => void;
  onSave: (updatedUser: User) => void;
  onDelete?: (userId: number) => void;
}

const UserDetail: React.FC<UserDetailProps> = ({ user, onBack, onSave, onDelete }) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const getInitialData = () => {
    const saved = localStorage.getItem(`user_data_${user?.id}`);
    if (saved) return JSON.parse(saved);
    return {
      name: user?.name || "",
      lastName: user?.lastName || "",
      phone: user?.phone || "",
      email: user?.email || "",
      birthDate: user?.birthDate || "",
      gender: user?.gender || "М",
      avatar: user?.avatar || null,
      visits: user?.visits || 0,
      planned: user?.planned || 0,
      lastVisit: user?.lastVisit || "Көрсөтүлө элек",
    };
  };

  const [formData, setFormData] = useState(getInitialData);

  useEffect(() => {
    setFormData(getInitialData());
  }, [user?.id]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 2000);
  };

  const saveToLocal = () => {
    localStorage.setItem(`user_data_${user?.id}`, JSON.stringify(formData));
    
    const updatedUser: User = {
      ...user,
      name: formData.name,
      lastName: formData.lastName,
      phone: formData.phone,
      email: formData.email,
      birthDate: formData.birthDate,
      gender: formData.gender,
      avatar: formData.avatar,
      visits: formData.visits,
      planned: formData.planned,
      lastVisit: formData.lastVisit,
    };
    
    onSave(updatedUser);
    showToastMessage("✅ Маалыматтар сакталды!");
  };

  const confirmDelete = () => {
    localStorage.removeItem(`user_data_${user?.id}`);
    if (onDelete) {
      onDelete(user.id);
    }
    setShowDeleteModal(false);
    showToastMessage("🗑️ Пользователь удален!");
    setTimeout(() => {
      onBack();
    }, 1500);
  };

  const chartData = [
    { day: '20 ПН', val: 179 }, 
    { day: '21 ВТ', val: 320 },
    { day: '22 СР', val: 640 }, 
    { day: '23 ЧТ', val: 100 },
    { day: '24 ПТ', val: 110 }, 
    { day: '25 СБ', val: 400 },
    { day: '26 ВС', val: 50 },
  ];

  const stats = {
    visits: formData.visits || 2847,
    planned: formData.planned || 128,
    revenue: 34280,
    conversion: 4.5
  };

  return (
    <div className="real-detail-page">
      {showToast && (
        <div className="toast-success">
          {toastMessage}
        </div>
      )}

      <header className="real-header">
        <button className="back-square-btn" onClick={onBack}>←</button>
        <h2 className="user-full-name">{formData.name} {formData.lastName}</h2>
        <div style={{ marginLeft: "auto", display: "flex", gap: "12px" }}>
          <button className="real-delete-btn" onClick={() => setShowDeleteModal(true)}>
            🗑️ Удалить
          </button>
          <button className="real-save-btn" onClick={saveToLocal}>
            💾 Сохранить
          </button>
        </div>
      </header>

      <main className="scrollable-body">
        <section className="real-card">
          <h3 className="real-card-label">👤 Профиль</h3>
          <div className="profile-flex-container">
            <div className="avatar-side" onClick={() => fileInputRef.current?.click()}>
              <div className="avatar-box">
                {formData.avatar ? (
                  <img src={formData.avatar} alt="User" />
                ) : (
                  <span className="user-icon">👤</span>
                )}
              </div>
              <div className="avatar-hint">Нажмите чтобы изменить</div>
              <input 
                type="file" 
                ref={fileInputRef} 
                hidden 
                accept="image/*" 
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => setFormData({ ...formData, avatar: reader.result });
                    reader.readAsDataURL(file);
                  }
                }} 
              />
            </div>

            <div className="inputs-grid">
              <div className="real-input-group">
                <label>Имя</label>
                <input 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  placeholder="Аскар"
                />
              </div>
              <div className="real-input-group">
                <label>Фамилия</label>
                <input 
                  value={formData.lastName} 
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})} 
                  placeholder="Аскаров"
                />
              </div>
              <div className="real-input-group">
                <label>Телефон</label>
                <input 
                  value={formData.phone} 
                  onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                  placeholder="+996 700 123 456"
                />
              </div>
              <div className="real-input-group">
                <label>E-mail</label>
                <input 
                  value={formData.email} 
                  onChange={(e) => setFormData({...formData, email: e.target.value})} 
                  placeholder="askar@example.com"
                />
              </div>
              <div className="real-input-group">
                <label>Дата рождения</label>
                <input 
                  value={formData.birthDate} 
                  onChange={(e) => setFormData({...formData, birthDate: e.target.value})} 
                  placeholder="01.01.1990"
                />
              </div>
            </div>
          </div>

          <div className="radio-row">
            <label className="radio-item">
              <input 
                type="radio" 
                name="gender" 
                value="М" 
                checked={formData.gender === "М"} 
                onChange={() => setFormData({...formData, gender: "М"})} 
              />
              <span>Мужской</span>
            </label>
            <label className="radio-item">
              <input 
                type="radio" 
                name="gender" 
                value="Ж" 
                checked={formData.gender === "Ж"} 
                onChange={() => setFormData({...formData, gender: "Ж"})} 
              />
              <span>Женский</span>
            </label>
          </div>
        </section>

        <section className="real-card">
          <div className="card-header-flex">
            <h3 className="real-card-label" style={{ marginBottom: 0 }}>📊 Активность</h3>
            <div className="chart-controls">
              <select className="dark-sel">
                <option>Последние 7 дней</option>
                <option>Последние 30 дней</option>
                <option>Последние 90 дней</option>
              </select>
            </div>
          </div>

          <div className="chart-container-real">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d32f2f" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#d32f2f" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#666" fontSize={11} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e1e1e', border: '1px solid #333', borderRadius: 12 }}
                  labelStyle={{ color: '#fff' }}
                  itemStyle={{ color: '#d32f2f' }}
                />
                <Area type="monotone" dataKey="val" stroke="#d32f2f" strokeWidth={2} fill="url(#colorVal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="stats-row">
            <div className="stat-box">
              <span>Посещения</span>
              <strong>{stats.visits}</strong>
            </div>
            <div className="stat-box">
              <span>Запланировано</span>
              <strong>{stats.planned}</strong>
            </div>
            <div className="stat-box">
              <span>Последний визит</span>
              <strong style={{ fontSize: '16px' }}>{formData.lastVisit}</strong>
            </div>
            <div className="stat-box">
              <span>Конверсия</span>
              <strong>{stats.conversion}%</strong>
            </div>
          </div>
        </section>

        <section className="real-card">
          <h3 className="real-card-label">📈 Детальная статистика</h3>
          <div className="stats-grid-footer">
            <div className="stat-card">
              <span className="stat-label">Средний чек</span>
              <span className="stat-value">2,680 ₽</span>
              <span className="stat-trend">↑ +12%</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Время на сайте</span>
              <span className="stat-value">4:32</span>
              <span className="stat-trend">↑ +8%</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Отказы</span>
              <span className="stat-value">23%</span>
              <span className="stat-trend">↓ -5%</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Лояльность</span>
              <span className="stat-value">87%</span>
              <span className="stat-trend">↑ +3%</span>
            </div>
          </div>
        </section>
      </main>

      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="delete-modal">
            <div className="trash-icon-circle">🗑️</div>
            <h2 className="modal-title">Удалить пользователя?</h2>
            <p className="modal-text">
              Вы уверены, что хотите удалить этого пользователя?<br/>
              Это действие нельзя будет отменить.
            </p>
            
            <div className="user-info-card">
              <div className="info-name">{formData.name} {formData.lastName}</div>
              <div className="info-phone">{formData.phone || "Номер не указан"}</div>
              <div className="info-email">{formData.email || "Email не указан"}</div>
            </div>

            <div className="modal-actions">
              <button className="confirm-delete-btn" onClick={confirmDelete}>
                Да, удалить
              </button>
              <button className="cancel-btn" onClick={() => setShowDeleteModal(false)}>
                Отмена
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDetail;