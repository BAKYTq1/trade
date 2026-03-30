import React, { useState, useEffect } from "react";
import "./Settings.css";

interface SettingsProps {
  onBack: () => void;
  userName: string;
  onLogout?: () => void;
}

// ========== ТИЛДЕР ҮЧҮН ТЕКСТТЕР ==========
const translations = {
  ky: {
    // Header
    settings: "Жөндөөлөр",
    // Profile
    role: "Башкы машыктыруучу",
    joined: "Кошулган",
    edit: "Түзөтүү",
    // Stats
    achievements: "Жетишкендик",
    progress: "Прогресс",
    total: "Жалпы",
    // Sections
    account: "Аккаунт",
    personalInfo: "Жеке маалымат",
    email: "Email дарек",
    phone: "Телефон номер",
    app: "Колдонмо",
    notifications: "Билдирүүлөр",
    notificationsDesc: "Жаңылыктар, эскертүүлөр",
    language: "Тил",
    languageDesc: "Колдонмо тили",
    theme: "Тема",
    themeDesc: "Колдонмонун көрүнүшү",
    security: "Коопсуздук",
    password: "Купуя сөз",
    passwordDesc: "Өзгөртүү",
    twoFactor: "Эки факторлуу аутентификация",
    twoFactorDesc: "Коопсуздукту күчөтүү",
    info: "Маалымат",
    help: "Жардам",
    helpDesc: "Көп берилүүчү суроолор",
    rating: "Баа берүү",
    ratingDesc: "Бизге жардам бериңиз",
    achievementsTitle: "Жетишкендиктер",
    version: "Версия",
    // Buttons
    logout: "Чыгуу",
    cancel: "Жокко чыгаруу",
    save: "Сактоо",
    yes: "Ооба",
    no: "Жок",
    confirmLogout: "Чын эле системадан чыккыңыз келеби?",
    // Modals
    editPersonalInfo: "Жеке маалыматты түзөтүү",
    fullName: "Аты-жөнү",
    changePassword: "Купуя сөз өзгөртүү",
    currentPassword: "Учурдагы купуя сөз",
    newPassword: "Жаңы купуя сөз",
    confirmPassword: "Жаңы купуя сөздү кайталаңыз",
    demoPassword: "Демо: 123456",
    helpTitle: "Жардам",
    faq1: "Аккаунтты кантип өчүрөм?",
    faq1Answer: "Аккаунтты өчүрүү үчүн support@fit.kg дарегине кайрылыңыз.",
    faq2: "Купуя сөзүмдү унутсам?",
    faq2Answer: "Купуя сөзүңүздү унутсаңыз, 'Купуя сөзүмдү унуттум' баскычын басыңыз же бизге кайрылыңыз.",
    faq3: "Колдонмо жаңырбай жатат?",
    faq3Answer: "App Store же Play Market аркылуу жаңыртыңыз.",
    contact: "Байланыш",
    ratingTitle: "Баа берүү",
    ratingComment: "Комментарий (милдеттүү эмес)",
    send: "Жөнөтүү",
    later: "Кийин",
    // Toast
    saved: "Сакталды!",
    emailUpdated: "Email жаңыртылды!",
    phoneUpdated: "Телефон жаңыртылды!",
    passwordChanged: "Купуя сөз өзгөртүлдү!",
    notificationsOn: "Билдирүүлөр күйгүзүлдү",
    notificationsOff: "Билдирүүлөр өчүрүлдү",
    twoFactorOn: "Эки факторлуу күйгүзүлдү",
    twoFactorOff: "Эки факторлуу өчүрүлдү",
    languageChanged: "тилине өттүңүз",
    themeChanged: "темасына өттүңүз",
    ratingThanks: "Бааңыз үчүн рахмат!",
    logoutSuccess: "Системадан чыктыңыз!",
    errorRequired: "Толтуруңуз!",
    errorEmail: "Туура email жазыңыз!",
    errorPhone: "Туура телефон жазыңыз!",
    errorPassword: "Купуя сөз туура эмес!",
    errorPasswordLength: "Жаңы сөз кеминде 4 символ!",
    errorPasswordMatch: "Купуя сөздөр дал келбейт!",
    errorRating: "Баа бериңиз!",
    // Achievements
    achievement1: "Биринчи кирүү",
    achievement2: "Профиль толтуруу",
    achievement3: "Билдирүүлөр",
    achievement4: "2FA күйгүзүү",
    achievement5: "100 күн"
  },
  ru: {
    // Header
    settings: "Настройки",
    // Profile
    role: "Главный тренер",
    joined: "Присоединился",
    edit: "Редактировать",
    // Stats
    achievements: "Достижения",
    progress: "Прогресс",
    total: "Всего",
    // Sections
    account: "Аккаунт",
    personalInfo: "Личные данные",
    email: "Email адрес",
    phone: "Номер телефона",
    app: "Приложение",
    notifications: "Уведомления",
    notificationsDesc: "Новости, оповещения",
    language: "Язык",
    languageDesc: "Язык приложения",
    theme: "Тема",
    themeDesc: "Внешний вид",
    security: "Безопасность",
    password: "Пароль",
    passwordDesc: "Изменить",
    twoFactor: "Двухфакторная аутентификация",
    twoFactorDesc: "Повысить безопасность",
    info: "Информация",
    help: "Помощь",
    helpDesc: "Часто задаваемые вопросы",
    rating: "Оценить",
    ratingDesc: "Помогите нам",
    achievementsTitle: "Достижения",
    version: "Версия",
    // Buttons
    logout: "Выйти",
    cancel: "Отмена",
    save: "Сохранить",
    yes: "Да",
    no: "Нет",
    confirmLogout: "Вы действительно хотите выйти?",
    // Modals
    editPersonalInfo: "Редактировать личные данные",
    fullName: "ФИО",
    changePassword: "Изменить пароль",
    currentPassword: "Текущий пароль",
    newPassword: "Новый пароль",
    confirmPassword: "Подтвердите новый пароль",
    demoPassword: "Демо: 123456",
    helpTitle: "Помощь",
    faq1: "Как удалить аккаунт?",
    faq1Answer: "Для удаления аккаунта обратитесь на support@fit.kg",
    faq2: "Забыл пароль?",
    faq2Answer: "Если забыли пароль, нажмите 'Забыли пароль' или обратитесь к нам.",
    faq3: "Приложение не обновляется?",
    faq3Answer: "Обновите через App Store или Play Market.",
    contact: "Контакты",
    ratingTitle: "Оцените приложение",
    ratingComment: "Комментарий (необязательно)",
    send: "Отправить",
    later: "Позже",
    // Toast
    saved: "Сохранено!",
    emailUpdated: "Email обновлен!",
    phoneUpdated: "Телефон обновлен!",
    passwordChanged: "Пароль изменен!",
    notificationsOn: "Уведомления включены",
    notificationsOff: "Уведомления выключены",
    twoFactorOn: "Двухфакторная аутентификация включена",
    twoFactorOff: "Двухфакторная аутентификация выключена",
    languageChanged: "язык выбран",
    themeChanged: "тема выбрана",
    ratingThanks: "Спасибо за оценку!",
    logoutSuccess: "Вы вышли из системы!",
    errorRequired: "Заполните поле!",
    errorEmail: "Введите корректный email!",
    errorPhone: "Введите корректный телефон!",
    errorPassword: "Неверный пароль!",
    errorPasswordLength: "Новый пароль должен быть не менее 4 символов!",
    errorPasswordMatch: "Пароли не совпадают!",
    errorRating: "Поставьте оценку!",
    // Achievements
    achievement1: "Первый вход",
    achievement2: "Заполнение профиля",
    achievement3: "Уведомления",
    achievement4: "Включение 2FA",
    achievement5: "100 дней"
  },
  en: {
    // Header
    settings: "Settings",
    // Profile
    role: "Head Coach",
    joined: "Joined",
    edit: "Edit",
    // Stats
    achievements: "Achievements",
    progress: "Progress",
    total: "Total",
    // Sections
    account: "Account",
    personalInfo: "Personal Info",
    email: "Email address",
    phone: "Phone number",
    app: "App",
    notifications: "Notifications",
    notificationsDesc: "News, alerts",
    language: "Language",
    languageDesc: "App language",
    theme: "Theme",
    themeDesc: "Appearance",
    security: "Security",
    password: "Password",
    passwordDesc: "Change",
    twoFactor: "Two-factor authentication",
    twoFactorDesc: "Enhance security",
    info: "Info",
    help: "Help",
    helpDesc: "FAQ",
    rating: "Rate",
    ratingDesc: "Help us improve",
    achievementsTitle: "Achievements",
    version: "Version",
    // Buttons
    logout: "Logout",
    cancel: "Cancel",
    save: "Save",
    yes: "Yes",
    no: "No",
    confirmLogout: "Are you sure you want to logout?",
    // Modals
    editPersonalInfo: "Edit Personal Info",
    fullName: "Full Name",
    changePassword: "Change Password",
    currentPassword: "Current Password",
    newPassword: "New Password",
    confirmPassword: "Confirm New Password",
    demoPassword: "Demo: 123456",
    helpTitle: "Help",
    faq1: "How to delete account?",
    faq1Answer: "To delete your account, contact support@fit.kg",
    faq2: "Forgot password?",
    faq2Answer: "If you forgot your password, click 'Forgot password' or contact us.",
    faq3: "App not updating?",
    faq3Answer: "Update via App Store or Play Market.",
    contact: "Contact",
    ratingTitle: "Rate the app",
    ratingComment: "Comment (optional)",
    send: "Send",
    later: "Later",
    // Toast
    saved: "Saved!",
    emailUpdated: "Email updated!",
    phoneUpdated: "Phone updated!",
    passwordChanged: "Password changed!",
    notificationsOn: "Notifications on",
    notificationsOff: "Notifications off",
    twoFactorOn: "2FA enabled",
    twoFactorOff: "2FA disabled",
    languageChanged: "language changed",
    themeChanged: "theme changed",
    ratingThanks: "Thanks for rating!",
    logoutSuccess: "Logged out!",
    errorRequired: "Required field!",
    errorEmail: "Enter valid email!",
    errorPhone: "Enter valid phone!",
    errorPassword: "Invalid password!",
    errorPasswordLength: "Password must be at least 4 characters!",
    errorPasswordMatch: "Passwords don't match!",
    errorRating: "Please rate!",
    // Achievements
    achievement1: "First login",
    achievement2: "Profile complete",
    achievement3: "Notifications",
    achievement4: "2FA enabled",
    achievement5: "100 days"
  }
};

const Settings: React.FC<SettingsProps> = ({ onBack, userName, onLogout }) => {
  // ========== STATE'ЛЕР ==========
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem("notifications");
    return saved !== null ? JSON.parse(saved) : true;
  });
  
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem("language");
    return saved || "ky";
  });
  
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved || "dark";
  });
  
  const [twoFactor, setTwoFactor] = useState(() => {
    const saved = localStorage.getItem("twoFactor");
    return saved !== null ? JSON.parse(saved) : false;
  });
  
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState<"success" | "error" | "info">("success");

  // Жеке маалыматтар
  const [personalInfo, setPersonalInfo] = useState(() => {
    const saved = localStorage.getItem("personalInfo");
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      fullName: userName || "Эмил Мырзабеков",
      email: "emil@fit.kg",
      phone: "+996 700 123 456",
      role: "Башкы машыктыруучу",
      joinDate: "2024-01-15"
    };
  });

  // Отзывдар (рейтингдер)
  const [ratings, setRatings] = useState<any[]>(() => {
    const saved = localStorage.getItem("ratings");
    return saved ? JSON.parse(saved) : [];
  });

  // Жеке маалыматты түзөтүү модалы
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState({
    fullName: personalInfo.fullName,
    email: personalInfo.email,
    phone: personalInfo.phone
  });

  // Купуя сөз модалы
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  // Жардам модалы
  const [showHelpModal, setShowHelpModal] = useState(false);
  
  // Баа берүү модалы
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [rating, setRating] = useState(0);
  const [ratingComment, setRatingComment] = useState("");

  // Тилди которуу үчүн тексттер
  const t = translations[language as keyof typeof translations] || translations.ky;

  // ========== EFFECT'TER ==========
  useEffect(() => {
    localStorage.setItem("notifications", JSON.stringify(notifications));
    localStorage.setItem("language", language);
    localStorage.setItem("theme", theme);
    localStorage.setItem("twoFactor", JSON.stringify(twoFactor));
    localStorage.setItem("personalInfo", JSON.stringify(personalInfo));
    localStorage.setItem("ratings", JSON.stringify(ratings));
    
    document.body.setAttribute("data-theme", theme);
  }, [notifications, language, theme, twoFactor, personalInfo, ratings]);

  // Жетишкендиктер (тилге жараша өзгөрөт)
  const achievements = [
    { id: 1, title: t.achievement1, completed: true, date: "2024-01-15" },
    { id: 2, title: t.achievement2, completed: true, date: "2024-01-16" },
    { id: 3, title: t.achievement3, completed: notifications, date: notifications ? "2024-01-20" : "" },
    { id: 4, title: t.achievement4, completed: twoFactor, date: twoFactor ? "2024-02-01" : "" },
    { id: 5, title: t.achievement5, completed: false, date: "" }
  ];

  // ========== TOAST ==========
  const showToast = (message: string, type: "success" | "error" | "info" = "success") => {
    setToastMessage(message);
    setToastType(type);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 2000);
  };

  // ========== ПРОФИЛЬ ==========
  const handleSavePersonalInfo = () => {
    if (!editForm.fullName.trim()) {
      showToast(t.errorRequired, "error");
      return;
    }
    if (!editForm.email.includes("@")) {
      showToast(t.errorEmail, "error");
      return;
    }
    if (editForm.phone.length < 10) {
      showToast(t.errorPhone, "error");
      return;
    }
    
    setPersonalInfo({
      ...personalInfo,
      fullName: editForm.fullName,
      email: editForm.email,
      phone: editForm.phone
    });
    setShowEditModal(false);
    showToast(t.saved, "success");
  };

  const handleChangeEmail = () => {
    const newEmail = prompt(t.email + ":", personalInfo.email);
    if (newEmail && newEmail.includes("@")) {
      setPersonalInfo({ ...personalInfo, email: newEmail });
      showToast(t.emailUpdated, "success");
    } else if (newEmail) {
      showToast(t.errorEmail, "error");
    }
  };

  const handleChangePhone = () => {
    const newPhone = prompt(t.phone + ":", personalInfo.phone);
    if (newPhone && newPhone.length >= 10) {
      let formattedPhone = newPhone;
      if (newPhone.startsWith("+996")) {
        formattedPhone = newPhone.replace(/(\+996)(\d{3})(\d{2})(\d{2})(\d{2})/, "$1 $2 $3 $4 $5");
      }
      setPersonalInfo({ ...personalInfo, phone: formattedPhone });
      showToast(t.phoneUpdated, "success");
    } else if (newPhone) {
      showToast(t.errorPhone, "error");
    }
  };

  // ========== КУПУЯ СӨЗ ==========
  const handleChangePassword = () => {
    if (!passwordForm.currentPassword) {
      showToast(t.errorRequired, "error");
      return;
    }
    if (passwordForm.currentPassword !== "123456") {
      showToast(t.errorPassword, "error");
      return;
    }
    if (passwordForm.newPassword.length < 4) {
      showToast(t.errorPasswordLength, "error");
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showToast(t.errorPasswordMatch, "error");
      return;
    }
    
    localStorage.setItem("password", passwordForm.newPassword);
    setShowPasswordModal(false);
    setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    showToast(t.passwordChanged, "success");
  };

  // ========== БАА БЕРҮҮ ==========
  const handleRatingSubmit = () => {
    if (rating === 0) {
      showToast(t.errorRating, "error");
      return;
    }
    
    const ratingData = {
      id: Date.now(),
      rating,
      comment: ratingComment,
      date: new Date().toLocaleDateString(),
      userName: personalInfo.fullName
    };
    
    const newRatings = [...ratings, ratingData];
    setRatings(newRatings);
    localStorage.setItem("ratings", JSON.stringify(newRatings));
    
    setShowRatingModal(false);
    setRating(0);
    setRatingComment("");
    showToast(`${t.ratingThanks} ${rating}/5 ⭐`, "success");
  };

  // ========== ЧЫГУУ ==========
  const handleLogout = () => {
    setShowLogoutModal(false);
    showToast(t.logoutSuccess, "success");
    setTimeout(() => {
      if (onLogout) {
        onLogout();
      } else {
        onBack();
      }
    }, 800);
  };

  // ========== СТАТИСТИКА ==========
  const getStats = () => {
    const completedAchievements = achievements.filter(a => a.completed).length;
    return {
      total: achievements.length,
      completed: completedAchievements,
      percentage: Math.round((completedAchievements / achievements.length) * 100)
    };
  };

  const stats = getStats();

  // Тилдин атын көрсөтүү үчүн
  const getLanguageName = () => {
    switch(language) {
      case "ky": return "Кыргызча";
      case "ru": return "Русский";
      case "en": return "English";
      default: return "Кыргызча";
    }
  };

  return (
    <div className="modern-settings dark-theme">
      {/* Header */}
      <div className="settings-header">
        <button className="settings-back-btn" onClick={onBack}>←</button>
        <h1 className="settings-title">{t.settings}</h1>
        <div style={{ width: 36 }}></div>
      </div>

      {/* Профиль */}
      <div className="profile-container">
        <div className="profile-card">
          <div className="profile-avatar">
            {personalInfo.fullName.charAt(0).toUpperCase()}
          </div>
          <div className="profile-info">
            <h2 className="profile-name">{personalInfo.fullName}</h2>
            <p className="profile-role">{t.role}</p>
          </div>
          <button className="profile-edit-btn" onClick={() => setShowEditModal(true)}>✎</button>
        </div>
      </div>

      {/* Статистика */}
      <div className="stats-container">
        <div className="stats-card">
          <div className="stat-item">
            <span className="stat-value">{stats.completed}</span>
            <span className="stat-label">{t.achievements}</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-value">{stats.percentage}%</span>
            <span className="stat-label">{t.progress}</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-value">{achievements.length}</span>
            <span className="stat-label">{t.total}</span>
          </div>
        </div>
      </div>

      {/* Жөндөөлөр */}
      <div className="settings-list">
        {/* Аккаунт */}
        <div className="settings-section">
          <div className="section-header">
            <span className="section-icon">👤</span>
            <span className="section-title">{t.account}</span>
          </div>

          <div className="setting-item" onClick={() => setShowEditModal(true)}>
            <div className="setting-left">
              <span className="setting-icon">📝</span>
              <div className="setting-info">
                <p className="setting-name">{t.personalInfo}</p>
                <p className="setting-desc">{personalInfo.fullName}</p>
              </div>
            </div>
            <span className="setting-arrow">→</span>
          </div>

          <div className="setting-item" onClick={handleChangeEmail}>
            <div className="setting-left">
              <span className="setting-icon">📧</span>
              <div className="setting-info">
                <p className="setting-name">{t.email}</p>
                <p className="setting-desc small">{personalInfo.email}</p>
              </div>
            </div>
            <span className="setting-arrow">→</span>
          </div>

          <div className="setting-item" onClick={handleChangePhone}>
            <div className="setting-left">
              <span className="setting-icon">📞</span>
              <div className="setting-info">
                <p className="setting-name">{t.phone}</p>
                <p className="setting-desc phone">{personalInfo.phone}</p>
              </div>
            </div>
            <span className="setting-arrow">→</span>
          </div>
        </div>

        {/* Колдонмо */}
        <div className="settings-section">
          <div className="section-header">
            <span className="section-icon">⚙️</span>
            <span className="section-title">{t.app}</span>
          </div>

          <div className="setting-item">
            <div className="setting-left">
              <span className="setting-icon">🔔</span>
              <div className="setting-info">
                <p className="setting-name">{t.notifications}</p>
                <p className="setting-desc">{t.notificationsDesc}</p>
              </div>
            </div>
            <label className="toggle-switch" onClick={(e) => e.stopPropagation()}>
              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) => {
                  setNotifications(e.target.checked);
                  showToast(e.target.checked ? t.notificationsOn : t.notificationsOff, "info");
                }}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-left">
              <span className="setting-icon">🌐</span>
              <div className="setting-info">
                <p className="setting-name">{t.language}</p>
                <p className="setting-desc">{t.languageDesc}</p>
              </div>
            </div>
            <div className="language-selector" onClick={(e) => e.stopPropagation()}>
              {[
                { code: "ky", name: "Кыр" },
                { code: "ru", name: "Рус" },
                { code: "en", name: "Eng" }
              ].map((lang) => (
                <button
                  key={lang.code}
                  className={`lang-btn ${language === lang.code ? "active" : ""}`}
                  onClick={() => {
                    setLanguage(lang.code);
                    const langName = lang.code === "ky" ? "Кыргызча" : lang.code === "ru" ? "Русский" : "English";
                    showToast(`${langName} ${t.languageChanged}`, "success");
                  }}
                >
                  {lang.name}
                </button>
              ))}
            </div>
          </div>

          <div className="setting-item">
            <div className="setting-left">
              <span className="setting-icon">🎨</span>
              <div className="setting-info">
                <p className="setting-name">{t.theme}</p>
                <p className="setting-desc">{t.themeDesc}</p>
              </div>
            </div>
            <div className="theme-selector" onClick={(e) => e.stopPropagation()}>
              {[
                { value: "dark", icon: "🌙", name: "Кара" },
                { value: "light", icon: "☀️", name: "Ачык" },
                { value: "system", icon: "📱", name: "Сист" },
              ].map((th) => (
                <button
                  key={th.value}
                  className={`theme-btn ${theme === th.value ? "active" : ""}`}
                  onClick={() => {
                    setTheme(th.value);
                    showToast(`${th.name} ${t.themeChanged}`, "success");
                  }}
                >
                  {th.icon}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Коопсуздук */}
        <div className="settings-section">
          <div className="section-header">
            <span className="section-icon">🔒</span>
            <span className="section-title">{t.security}</span>
          </div>

          <div className="setting-item" onClick={() => setShowPasswordModal(true)}>
            <div className="setting-left">
              <span className="setting-icon">🔐</span>
              <div className="setting-info">
                <p className="setting-name">{t.password}</p>
                <p className="setting-desc">{t.passwordDesc}</p>
              </div>
            </div>
            <span className="setting-arrow">→</span>
          </div>

          <div className="setting-item">
            <div className="setting-left">
              <span className="setting-icon">👆</span>
              <div className="setting-info">
                <p className="setting-name">{t.twoFactor}</p>
                <p className="setting-desc">{t.twoFactorDesc}</p>
              </div>
            </div>
            <label className="toggle-switch" onClick={(e) => e.stopPropagation()}>
              <input
                type="checkbox"
                checked={twoFactor}
                onChange={(e) => {
                  setTwoFactor(e.target.checked);
                  showToast(e.target.checked ? t.twoFactorOn : t.twoFactorOff, "info");
                }}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>

        {/* Маалымат */}
        <div className="settings-section">
          <div className="section-header">
            <span className="section-icon">ℹ️</span>
            <span className="section-title">{t.info}</span>
          </div>

          <div className="setting-item" onClick={() => setShowHelpModal(true)}>
            <div className="setting-left">
              <span className="setting-icon">📖</span>
              <div className="setting-info">
                <p className="setting-name">{t.help}</p>
                <p className="setting-desc">{t.helpDesc}</p>
              </div>
            </div>
            <span className="setting-arrow">→</span>
          </div>

          <div className="setting-item" onClick={() => setShowRatingModal(true)}>
            <div className="setting-left">
              <span className="setting-icon">⭐</span>
              <div className="setting-info">
                <p className="setting-name">{t.rating}</p>
                <p className="setting-desc">{t.ratingDesc}</p>
              </div>
            </div>
            <span className="setting-arrow">→</span>
          </div>

          <div className="setting-item">
            <div className="setting-left">
              <span className="setting-icon">🏆</span>
              <div className="setting-info">
                <p className="setting-name">{t.achievementsTitle}</p>
                <p className="setting-desc small">{stats.completed}/{stats.total}</p>
              </div>
            </div>
            <span className="setting-arrow">→</span>
          </div>

          <div className="setting-item">
            <div className="setting-left">
              <span className="setting-icon">📱</span>
              <div className="setting-info">
                <p className="setting-name">{t.version}</p>
              </div>
            </div>
            <span className="setting-version">2.0.4</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="settings-footer">
        <button className="logout-btn" onClick={() => setShowLogoutModal(true)}>
          <span>🚪</span>
          <span>{t.logout}</span>
        </button>
        <p className="copyright">© 2026 FitClub</p>
      </div>

      {/* Модал: Жеке маалымат */}
      {showEditModal && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{t.editPersonalInfo}</h3>
              <button className="modal-close" onClick={() => setShowEditModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>{t.fullName}</label>
                <input type="text" value={editForm.fullName} onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })} />
              </div>
              <div className="form-group">
                <label>{t.email}</label>
                <input type="email" value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} />
              </div>
              <div className="form-group">
                <label>{t.phone}</label>
                <input type="tel" value={editForm.phone} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="modal-cancel" onClick={() => setShowEditModal(false)}>{t.cancel}</button>
              <button className="modal-save" onClick={handleSavePersonalInfo}>{t.save}</button>
            </div>
          </div>
        </div>
      )}

      {/* Модал: Купуя сөз */}
      {showPasswordModal && (
        <div className="modal-overlay" onClick={() => setShowPasswordModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{t.changePassword}</h3>
              <button className="modal-close" onClick={() => setShowPasswordModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>{t.currentPassword}</label>
                <input type="password" value={passwordForm.currentPassword} onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })} />
                <small>{t.demoPassword}</small>
              </div>
              <div className="form-group">
                <label>{t.newPassword}</label>
                <input type="password" value={passwordForm.newPassword} onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })} />
              </div>
              <div className="form-group">
                <label>{t.confirmPassword}</label>
                <input type="password" value={passwordForm.confirmPassword} onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="modal-cancel" onClick={() => setShowPasswordModal(false)}>{t.cancel}</button>
              <button className="modal-save" onClick={handleChangePassword}>{t.save}</button>
            </div>
          </div>
        </div>
      )}

      {/* Модал: Жардам */}
      {showHelpModal && (
        <div className="modal-overlay" onClick={() => setShowHelpModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{t.helpTitle}</h3>
              <button className="modal-close" onClick={() => setShowHelpModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="help-section">
                <div className="faq-item">
                  <strong>❓ {t.faq1}</strong>
                  <p>{t.faq1Answer}</p>
                </div>
                <div className="faq-item">
                  <strong>❓ {t.faq2}</strong>
                  <p>{t.faq2Answer}</p>
                </div>
                <div className="faq-item">
                  <strong>❓ {t.faq3}</strong>
                  <p>{t.faq3Answer}</p>
                </div>
              </div>
              <div className="contact-info">
                <h4>{t.contact}:</h4>
                <p>📞 +996 700 123 456</p>
                <p>📧 support@fit.kg</p>
              </div>
            </div>
            <div className="modal-footer">
              <button className="modal-save" onClick={() => setShowHelpModal(false)}>{t.save}</button>
            </div>
          </div>
        </div>
      )}

      {/* Модал: Баа берүү */}
      {showRatingModal && (
        <div className="modal-overlay" onClick={() => setShowRatingModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{t.ratingTitle}</h3>
              <button className="modal-close" onClick={() => setShowRatingModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="rating-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} className={`star-btn ${rating >= star ? "active" : ""}`} onClick={() => setRating(star)}>★</button>
                ))}
              </div>
              <div className="form-group">
                <textarea value={ratingComment} onChange={(e) => setRatingComment(e.target.value)} placeholder={t.ratingComment} rows={2} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="modal-cancel" onClick={() => setShowRatingModal(false)}>{t.later}</button>
              <button className="modal-save" onClick={handleRatingSubmit}>{t.send}</button>
            </div>
          </div>
        </div>
      )}

      {/* Модал: Чыгуу */}
      {showLogoutModal && (
        <div className="modal-overlay" onClick={() => setShowLogoutModal(false)}>
          <div className="modal-content logout-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>🚪 {t.logout}</h3>
            </div>
            <div className="modal-body">
              <p>{t.confirmLogout}</p>
            </div>
            <div className="modal-footer">
              <button className="modal-cancel" onClick={() => setShowLogoutModal(false)}>{t.no}</button>
              <button className="modal-confirm" onClick={handleLogout}>{t.yes}</button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {showSuccessToast && (
        <div className={`toast-notification ${toastType}`}>
          <span>{toastType === "success" ? "✓" : toastType === "error" ? "✗" : "i"}</span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default Settings;