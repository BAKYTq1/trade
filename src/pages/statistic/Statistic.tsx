import React, { useState } from "react";
import "./Statistic.css";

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

interface StatisticsProps {
  users: User[];
  onBack: () => void;
  onUserSelect: (user: User) => void;
  onAddUser?: () => void;
  onDeleteUser?: (id: number) => void;
}

const Statistics: React.FC<StatisticsProps> = ({ 
  users, 
  onBack, 
  onUserSelect, 
  onAddUser,
  onDeleteUser 
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [deletingUser, setDeletingUser] = useState<User | null>(null);

  const filteredUsers = users.filter(user => {
    const fullName = `${user.name} ${user.lastName || ''}`.toLowerCase();
    const phone = user.phone.toLowerCase();
    const term = searchTerm.toLowerCase();
    return fullName.includes(term) || phone.includes(term);
  });

  const handleDeleteClick = (user: User, e: React.MouseEvent) => {
    e.stopPropagation();
    setDeletingUser(user);
  };

  const confirmDelete = () => {
    if (deletingUser && onDeleteUser) {
      onDeleteUser(deletingUser.id);
      setDeletingUser(null);
    }
  };

  return (
    <div className="stats-container">
      <div className="stats-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <h2 className="title">Пользователи</h2>
        <button className="add-btn" onClick={onAddUser}>+</button>
      </div>

      <div className="stats-search-wrapper">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input 
            type="text" 
            placeholder="Поиск по имени или телефону" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="filter-btn">
          <div className="filter-lines">
            <span></span><span></span><span></span>
          </div>
        </button>
      </div>

      {deletingUser ? (
        <div className="delete-container">
          <div className="delete-icon">🗑</div>
          <h3>Удалить пользователя?</h3>
          <p className="delete-warning">
            Вы уверены, что хотите удалить этого пользователя? <br />
            Это действие нельзя будет отменить.
          </p>
          
          <div className="delete-user-info">
            <div className="user-name">{deletingUser.name} {deletingUser.lastName}</div>
            <div className="user-phone">{deletingUser.phone}</div>
            <div className="user-detail">{deletingUser.email}</div>
          </div>

          <div className="delete-actions">
            <button className="delete-confirm-btn" onClick={confirmDelete}>
              Да, удалить
            </button>
            <button className="delete-cancel-btn" onClick={() => setDeletingUser(null)}>
              Отмена
            </button>
          </div>
        </div>
      ) : (
        <div className="stats-table-container">
          <table className="stats-table">
            <thead>
              <tr>
                <th>Имя/Фамилия ▿</th>
                <th>Телефон ▿</th>
                <th>Кол-во посещений ▿</th>
                <th>Последн. посещение ▿</th>
                <th>Действия</th>
               </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id} onClick={() => onUserSelect(user)} className="clickable-row">
                    <td className="user-cell">
                      <div className="user-info">
                        <div className="avatar-placeholder">
                          {user.avatar ? <img src={user.avatar} alt="avatar" /> : user.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="user-name">{user.name} {user.lastName || ''}</span>
                      </div>
                      <span className="arrow-right">›</span>
                    </td>
                    <td>{user.phone}</td>
                    <td>
                      <span className="stat-number">{user.visits}</span>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${(user.visits / (user.planned || 1)) * 100}%` }} />
                      </div>
                    </td>
                    <td>{user.lastVisit}</td>
                    <td>
                      <button 
                        className="action-btn delete" 
                        onClick={(e) => handleDeleteClick(user, e)}
                      >
                        🗑
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} style={{ textAlign: "center", padding: "40px", color: "#666" }}>
                    Ничего не найдено!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Statistics;