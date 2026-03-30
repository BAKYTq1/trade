import React, { useState, useMemo, useEffect } from "react";
import "./Schedule.css";

// --- ИНТЕРФЕЙСТЕР ---
interface Event {
  id: number;
  date: string;
  time: string;
  end: string;
  title: string;
  coach: string;
  color: string;
  intensity?: number[];
  participants?: number;
  maxParticipants?: number;
  type: 'beginner' | 'extended' | 'classic' | 'pro';
}

interface ScheduleProps {
  onBack: () => void;
  onStartWorkout: () => void;
}

const Schedule: React.FC<ScheduleProps> = ({ onBack, onStartWorkout }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(
    new Date().toISOString().split('T')[0]
  );
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tempEvent, setTempEvent] = useState<Event | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCoach, setFilterCoach] = useState<string>('all');
  const [dragEvent, setDragEvent] = useState<{id: number; startX: number; startY: number} | null>(null);

  // Реальные данные событий
  const [events, setEvents] = useState<Event[]>([
    { 
      id: 1, 
      date: new Date().toISOString().split('T')[0], 
      time: "08:00", 
      end: "08:30", 
      title: "CYCLE BEGINNER", 
      coach: "Екатерина Мирославец", 
      color: "#FF7676",
      type: 'beginner',
      participants: 8,
      maxParticipants: 12,
      intensity: [60, 75, 70, 80, 85, 75, 65]
    },
    { 
      id: 2, 
      date: new Date().toISOString().split('T')[0], 
      time: "09:00", 
      end: "10:00", 
      title: "CYCLE EXTENDED", 
      coach: "Екатерина Штрауц", 
      color: "#FFF476",
      type: 'extended',
      participants: 12,
      maxParticipants: 15,
      intensity: [70, 85, 90, 95, 88, 82, 75]
    },
    { 
      id: 3, 
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0], 
      time: "14:00", 
      end: "14:55", 
      title: "CYCLE BEGINNER", 
      coach: "Алексей Щербаков", 
      color: "#FF7676",
      type: 'beginner',
      participants: 5,
      maxParticipants: 12,
      intensity: [50, 65, 70, 75, 70, 68, 60]
    },
    {
      id: 4,
      date: new Date(Date.now() + 172800000).toISOString().split('T')[0],
      time: "18:30",
      end: "19:30",
      title: "CYCLE PRO",
      coach: "Дмитрий Волков",
      color: "#76A5FF",
      type: 'pro',
      participants: 10,
      maxParticipants: 10,
      intensity: [80, 90, 95, 100, 98, 92, 88]
    }
  ]);

  const hours = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"];

  const coaches = useMemo(() => {
    const unique = new Set(events.map(e => e.coach));
    return ['all', ...Array.from(unique)];
  }, [events]);

  const weekDays = useMemo(() => {
    const start = new Date(currentDate);
    const day = start.getDay();
    const diff = start.getDate() - day + (day === 0 ? -6 : 1);
    const tempDate = new Date(start);
    tempDate.setDate(diff);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(tempDate);
      d.setDate(tempDate.getDate() + i);
      return {
        num: d.getDate(),
        name: ["ВС", "ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ"][d.getDay()],
        fullDate: d.toISOString().split('T')[0],
        isToday: d.toDateString() === new Date().toDateString()
      };
    });
  }, [currentDate]);

  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           event.coach.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCoach = filterCoach === 'all' || event.coach === filterCoach;
      return matchesSearch && matchesCoach;
    });
  }, [events, searchQuery, filterCoach]);

  const groupedEvents = filteredEvents.reduce((acc: { [key: string]: Event[] }, event) => {
    if (!acc[event.date]) acc[event.date] = [];
    acc[event.date].push(event);
    return acc;
  }, {});

  const openModal = (event: Event | null = null) => {
    if (event) {
      setTempEvent({ ...event });
    } else {
      const newEvent: Event = {
        id: Date.now(),
        title: "CYCLE BEGINNER",
        coach: "Екатерина Мирославец",
        time: "08:00",
        end: "08:30",
        date: selectedDate || new Date().toISOString().split('T')[0],
        color: "#FF7676",
        type: 'beginner',
        participants: 0,
        maxParticipants: 12,
        intensity: [50, 60, 70, 75, 70, 65, 60]
      };
      setTempEvent(newEvent);
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!tempEvent) return;
    setEvents(prev => {
      const exists = prev.find(e => e.id === tempEvent.id);
      if (exists) return prev.map(e => e.id === tempEvent.id ? tempEvent : e);
      return [...prev, tempEvent];
    });
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (!tempEvent) return;
    setEvents(prev => prev.filter(e => e.id !== tempEvent.id));
    setIsModalOpen(false);
  };

  const handleDragStart = (e: React.MouseEvent, eventId: number) => {
    setDragEvent({
      id: eventId,
      startX: e.clientX,
      startY: e.clientY
    });
  };

  const handleDrop = (date: string, hour: string) => {
    if (!dragEvent) return;
    
    setEvents(prev => prev.map(event => {
      if (event.id === dragEvent.id) {
        return {
          ...event,
          date,
          time: hour,
          end: `${parseInt(hour.split(':')[0]) + 1}:${hour.split(':')[1]}`
        };
      }
      return event;
    }));
    setDragEvent(null);
  };

  const getEventHeight = (start: string, end: string) => {
    const startHour = parseInt(start.split(':')[0]);
    const startMin = parseInt(start.split(':')[1]);
    const endHour = parseInt(end.split(':')[0]);
    const endMin = parseInt(end.split(':')[1]);
    return ((endHour - startHour) * 60 + (endMin - startMin)) / 30 * 30;
  };

  return (
    <div className="sch-wrapper">
      <header className="sch-header">
        <div className="sch-header-left">
          <button className="sch-back-btn" onClick={onBack}>←</button>
          <h1>Расписание тренировок</h1>
        </div>
        
        <div className="sch-header-center">
          <div className="sch-search">
            <span className="search-icon">🔍</span>
            <input 
              type="text" 
              placeholder="Поиск тренировок или тренеров..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <select 
            className="sch-filter"
            value={filterCoach}
            onChange={(e) => setFilterCoach(e.target.value)}
          >
            <option value="all">Все тренеры</option>
            {coaches.slice(1).map(coach => (
              <option key={coach} value={coach}>{coach}</option>
            ))}
          </select>
        </div>

        <div className="sch-header-right">
          <div className="sch-tabs">
            <button 
              className={viewMode === 'list' ? 'active' : ''} 
              onClick={() => setViewMode('list')}
            >
              Список
            </button>
            <button 
              className={viewMode === 'grid' ? 'active' : ''} 
              onClick={() => setViewMode('grid')}
            >
              Неделя
            </button>
          </div>
          <button className="sch-icon-btn">⚙️</button>
          <button className="sch-add-btn" onClick={() => openModal()}>+</button>
        </div>
      </header>

      <div className="sch-content">
        {viewMode === 'grid' ? (
          <div className="grid-view">
            <div className="sch-month-nav">
              <button className="month-nav-btn" onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))}>←</button>
              <span className="current-month">
                {currentDate.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })}
              </span>
              <button className="month-nav-btn" onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)))}>→</button>
              <button className="today-btn" onClick={() => setCurrentDate(new Date())}>Сегодня</button>
            </div>

            <div className="sch-days-header">
              {weekDays.map((d) => (
                <div 
                  key={d.fullDate} 
                  className={`sch-day-col ${selectedDate === d.fullDate ? 'active-day' : ''} ${d.isToday ? 'today' : ''}`} 
                  onClick={() => setSelectedDate(d.fullDate)}
                >
                  <span className="sch-day-num">{d.num}</span>
                  <span className="sch-day-name">{d.name}</span>
                  {d.isToday && <span className="today-badge">сегодня</span>}
                </div>
              ))}
            </div>

            <div className="sch-grid-body">
              {hours.map((hour) => (
                <div key={hour} className="sch-grid-row">
                  <div className="sch-time-label">{hour}</div>
                  <div className="sch-cells">
                    {weekDays.map((d) => (
                      <div 
                        key={d.fullDate} 
                        className="sch-cell"
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => handleDrop(d.fullDate, hour)}
                      >
                        {filteredEvents
                          .filter(e => e.date === d.fullDate && e.time.split(':')[0] === hour.split(':')[0])
                          .map(e => {
                            const height = getEventHeight(e.time, e.end);
                            const isFull = e.participants && e.maxParticipants && e.participants >= e.maxParticipants;
                            
                            return (
                              <div 
                                key={e.id} 
                                className={`sch-mini-event ${isFull ? 'full' : ''}`} 
                                style={{ 
                                  backgroundColor: e.color + '20',
                                  borderLeft: `4px solid ${e.color}`,
                                  height: `${height}px`
                                }}
                                onClick={() => openModal(e)}
                                onMouseDown={(ev) => handleDragStart(ev, e.id)}
                                draggable
                              >
                                <div className="event-content">
                                  <span className="event-time">{e.time}</span>
                                  <span className="event-title">{e.title}</span>
                                  {e.participants !== undefined && (
                                    <span className="event-participants">
                                      {e.participants}/{e.maxParticipants}
                                    </span>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="list-view">
            <div className="list-filters">
              <button className="list-filter-btn active">Все</button>
              <button className="list-filter-btn">Сегодня</button>
              <button className="list-filter-btn">Завтра</button>
              <button className="list-filter-btn">Эта неделя</button>
            </div>

            {Object.keys(groupedEvents).length > 0 ? (
              Object.keys(groupedEvents).sort().map(date => (
                <div key={date} className="list-date-block">
                  <div className="list-date-title">
                    {new Date(date).toLocaleDateString('ru-RU', { 
                      day: 'numeric', 
                      month: 'long', 
                      weekday: 'long' 
                    })}
                    {new Date(date).toDateString() === new Date().toDateString() && 
                      <span className="today-chip">Сегодня</span>
                    }
                  </div>
                  
                  <div className="list-events-container">
                    {groupedEvents[date]
                      .sort((a, b) => a.time.localeCompare(b.time))
                      .map((e: Event) => {
                        const isFull = e.participants && e.maxParticipants && e.participants >= e.maxParticipants;
                        
                        return (
                          <div 
                            key={e.id} 
                            className={`list-event-row ${isFull ? 'full-event' : ''}`}
                            onClick={() => openModal(e)}
                          >
                            <div className="list-time-block">
                              <span className="list-time">{e.time}</span>
                              <span className="list-duration">
                                {Math.round((new Date(`2000-01-01T${e.end}`).getTime() - 
                                           new Date(`2000-01-01T${e.time}`).getTime()) / 60000)} мин
                              </span>
                            </div>
                            
                            <div className="list-info">
                              <div className="list-color-strip" style={{ backgroundColor: e.color }}></div>
                              <div className="list-title-box">
                                <span className="list-title-text">{e.title}</span>
                                <span className="list-coach-name">{e.coach}</span>
                              </div>
                              
                              {e.participants !== undefined && (
                                <div className="participants-progress">
                                  <div className="progress-bar">
                                    <div 
                                      className="progress-fill"
                                      style={{ 
                                        width: `${(e.participants / (e.maxParticipants || 1)) * 100}%`,
                                        backgroundColor: isFull ? '#D32F2F' : '#4CAF50'
                                      }}
                                    />
                                  </div>
                                  <span className="participants-count">
                                    {e.participants}/{e.maxParticipants}
                                  </span>
                                </div>
                              )}
                            </div>
                            
                            <button className="quick-start-btn" onClick={(stop) => {
                              stop.stopPropagation();
                              onStartWorkout();
                            }}>
                              ▶
                            </button>
                          </div>
                        );
                      })}
                  </div>
                </div>
              ))
            ) : (
              <div className="list-empty">
                <div className="empty-icon">📅</div>
                <p>Нет тренировок для отображения</p>
                <button className="create-first-btn" onClick={() => openModal()}>
                  Создать первую тренировку
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {isModalOpen && tempEvent && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-top">
              <button className="modal-close-btn" onClick={() => setIsModalOpen(false)}>←</button>
              <div className="modal-title">
                <span className="status-strip" style={{ backgroundColor: tempEvent.color }}></span>
                {tempEvent.title}
                <span className="modal-subtitle">
                  {new Date(tempEvent.date).toLocaleDateString('ru-RU', { 
                    day: 'numeric', 
                    month: 'long'
                  })} {tempEvent.time}–{tempEvent.end}
                </span>
              </div>
            </div>

            <div className="modal-form-grid">
              <div className="form-column">
                <div className="form-group">
                  <label>Тип тренировки</label>
                  <select 
                    value={tempEvent.type}
                    onChange={e => setTempEvent({...tempEvent, type: e.target.value as any})}
                  >
                    <option value="beginner">CYCLE BEGINNER</option>
                    <option value="extended">CYCLE EXTENDED</option>
                    <option value="classic">CYCLE CLASSIC</option>
                    <option value="pro">CYCLE PRO</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Тренер</label>
                  <select 
                    value={tempEvent.coach}
                    onChange={e => setTempEvent({...tempEvent, coach: e.target.value})}
                  >
                    <option>Екатерина Мирославец</option>
                    <option>Екатерина Штрауц</option>
                    <option>Алексей Щербаков</option>
                    <option>Дмитрий Волков</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Макс. участников</label>
                  <input 
                    type="number" 
                    value={tempEvent.maxParticipants}
                    onChange={e => setTempEvent({...tempEvent, maxParticipants: parseInt(e.target.value)})}
                  />
                </div>
              </div>

              <div className="form-column">
                <div className="form-group">
                  <label>Дата</label>
                  <input 
                    type="date" 
                    value={tempEvent.date} 
                    onChange={e => setTempEvent({...tempEvent, date: e.target.value})} 
                  />
                </div>

                <div className="form-row-inner">
                  <div className="form-group">
                    <label>Начало</label>
                    <input 
                      type="time" 
                      value={tempEvent.time} 
                      onChange={e => setTempEvent({...tempEvent, time: e.target.value})} 
                    />
                  </div>
                  <div className="form-group">
                    <label>Конец</label>
                    <input 
                      type="time" 
                      value={tempEvent.end} 
                      onChange={e => setTempEvent({...tempEvent, end: e.target.value})} 
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Зона</label>
                  <select>
                    <option>Cycle Studio</option>
                    <option>Cardio Zone</option>
                    <option>Power Room</option>
                  </select>
                </div>
              </div>

              <div className="form-column">
                <div className="intensity-preview">
                  <label>Профиль интенсивности</label>
                  <div className="mini-graph">
                    {tempEvent.intensity?.map((value, i) => (
                      <div 
                        key={i} 
                        className="graph-bar"
                        style={{ 
                          height: `${value}%`,
                          backgroundColor: tempEvent.color
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="color-picker-group">
                  <label>Цвет события</label>
                  <div className="color-selector">
                    {['#FF7676', '#FFF476', '#76A5FF', '#76FF9E', '#FF76E5'].map(color => (
                      <div 
                        key={color}
                        className={`color-option ${tempEvent.color === color ? 'active' : ''}`}
                        style={{ backgroundColor: color }}
                        onClick={() => setTempEvent({...tempEvent, color})}
                      />
                    ))}
                    <input 
                      type="color" 
                      value={tempEvent.color}
                      onChange={e => setTempEvent({...tempEvent, color: e.target.value})}
                    />
                  </div>
                </div>

                <div className="auto-start-row">
                  <label>Автоматический старт</label>
                  <label className="switch">
                    <input type="checkbox" />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>
            </div>

            <div className="intensity-graph-container">
              <svg className="graph-svg" viewBox="0 0 800 150" preserveAspectRatio="none">
                <path d="M0,100 Q50,20 100,80 T200,60 T300,90 T400,40 T500,70 T600,30 T700,80 T800,50 L800,150 L0,150 Z" 
                      fill="url(#grad1)" 
                      opacity="0.6"/>
                <defs>
                  <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ff4444" />
                    <stop offset="50%" stopColor="#33b5e5" />
                    <stop offset="100%" stopColor="#ff4444" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className="modal-footer">
              <div className="footer-left">
                <button className="btn-secondary-outline" onClick={handleDelete}>Удалить</button>
                <button className="btn-secondary-fill" onClick={handleSave}>Сохранить</button>
              </div>
              <button className="btn-primary-red" onClick={onStartWorkout}>
                Начать тренировку
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Schedule;