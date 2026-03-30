import React, { useRef, useState, useEffect } from "react";
import "./WorkoutSession.css";

const WorkoutSession: React.FC = () => {
  // Видео жана аудио үчүн
  const [currentTime, setCurrentTime] = useState("00:00");
  const [duration, setDuration] = useState("00:00");
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [videoSource, setVideoSource] = useState("https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4");
  const [audioSource, setAudioSource] = useState("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3");
  
  // Кыргызча тректер жана клиптер
  const kyrgyzMusicList = [
    { title: "Мирбек Атабеков - Сен экенсиң", artist: "Мирбек Атабеков", bpm: "95 BPM", url: "https://archive.org/download/mirbek-atabekov-sen-ekensim/Mirbek%20Atabekov%20-%20Sen%20ekensim.mp3" },
    { title: "Гүлжигит Сатыбеков - Айыл", artist: "Гүлжигит Сатыбеков", bpm: "110 BPM", url: "https://archive.org/download/gulzhigit-satybekov-ayil/Gulzhigit%20Satybekov%20-%20Ayil.mp3" },
    { title: "Нурбек Иманбеков - Кыргыз жери", artist: "Нурбек Иманбеков", bpm: "120 BPM", url: "https://archive.org/download/nurbek-imanbekov-kyrgyz-zheri/Nurbek%20Imanbekov%20-%20Kyrgyz%20zheri.mp3" }
  ];
  
  const kyrgyzVideoList = [
    { title: "Кыргызстан Табияты", location: "Ысык-Көл", url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" },
    { title: "Ала-Тоо Тоолору", location: "Бишкек", url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" },
    { title: "Кыргыз Жер", location: "Нарын", url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" }
  ];
  
  const [currentTrack, setCurrentTrack] = useState(kyrgyzMusicList[0]);
  const [currentVideo, setCurrentVideo] = useState(kyrgyzVideoList[0]);
  const [showVideoSettings, setShowVideoSettings] = useState(false);
  const [showMusicSettings, setShowMusicSettings] = useState(false);
  
  // Тренировка үчүн
  const [isWorkoutActive, setIsWorkoutActive] = useState(false);
  const [workoutDuration, setWorkoutDuration] = useState(0);
  const [intervalTime, setIntervalTime] = useState(178);
  const [currentInterval, setCurrentInterval] = useState(1);
  const [totalIntervals] = useState(5);
  
  // Показателдер үчүн
  const [rpm, setRpm] = useState(78);
  const [watts, setWatts] = useState(67);
  const [distance, setDistance] = useState(13.4);
  const [volume, setVolume] = useState(40);
  
  // Статус убакыттары
  const [currentSegmentTime, setCurrentSegmentTime] = useState(232);
  const [nextSegmentTime, setNextSegmentTime] = useState(300);
  const [totalTime, setTotalTime] = useState(2812);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const workoutIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const dataIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Главный экранга кайтуу функциясы
  const goToMainScreen = () => {
    // Видео жана аудио токтотуу
    if (videoRef.current) {
      videoRef.current.pause();
      setIsVideoPlaying(false);
    }
    if (audioRef.current) {
      audioRef.current.pause();
      setIsAudioPlaying(false);
    }
    
    // Тренировканы токтотуу
    if (isWorkoutActive) {
      if (workoutIntervalRef.current) {
        clearInterval(workoutIntervalRef.current);
        workoutIntervalRef.current = null;
      }
      if (dataIntervalRef.current) {
        clearInterval(dataIntervalRef.current);
        dataIntervalRef.current = null;
      }
      setIsWorkoutActive(false);
    }
    
    // Главный экранга кайтуу
    window.location.href = "/";
  };

  // Убакытты форматтоо
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Видео функциялары
  const handleVideoTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(formatDuration(videoRef.current.currentTime));
      setDuration(formatDuration(videoRef.current.duration));
    }
  };

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  // Аудио функциялары
  const toggleAudio = () => {
    if (audioRef.current) {
      if (isAudioPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsAudioPlaying(!isAudioPlaying);
    }
  };
  
  // Музыканы өзгөртүү
  const changeTrack = (track: typeof kyrgyzMusicList[0]) => {
    setCurrentTrack(track);
    setAudioSource(track.url);
    if (audioRef.current) {
      audioRef.current.load();
      if (isAudioPlaying) {
        audioRef.current.play();
      }
    }
    setShowMusicSettings(false);
  };
  
  // Видеону өзгөртүү
  const changeVideo = (video: typeof kyrgyzVideoList[0]) => {
    setCurrentVideo(video);
    setVideoSource(video.url);
    if (videoRef.current) {
      videoRef.current.load();
      if (isVideoPlaying) {
        videoRef.current.play();
      }
    }
    setShowVideoSettings(false);
  };

  // Үн деңгээлин өзгөртүү
  const handleVolumeChange = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = e.currentTarget;
    const rect = track.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const percentage = (1 - y / rect.height) * 100;
    const newVolume = Math.min(100, Math.max(0, percentage));
    setVolume(newVolume);
    
    if (audioRef.current) {
      audioRef.current.volume = newVolume / 100;
    }
    if (videoRef.current) {
      videoRef.current.volume = newVolume / 100;
    }
  };

  // Тренировканы баштоо/токтотуу
  const toggleWorkout = () => {
    if (isWorkoutActive) {
      if (workoutIntervalRef.current) {
        clearInterval(workoutIntervalRef.current);
        workoutIntervalRef.current = null;
      }
      if (dataIntervalRef.current) {
        clearInterval(dataIntervalRef.current);
        dataIntervalRef.current = null;
      }
      setIsWorkoutActive(false);
    } else {
      setIsWorkoutActive(true);
      
      workoutIntervalRef.current = setInterval(() => {
        setWorkoutDuration(prev => prev + 1);
        setCurrentSegmentTime(prev => {
          if (prev <= 1) {
            setCurrentInterval(prevInterval => prevInterval + 1);
            return nextSegmentTime;
          }
          return prev - 1;
        });
        setTotalTime(prev => prev + 1);
      }, 1000);
      
      dataIntervalRef.current = setInterval(() => {
        setRpm(prev => Math.floor(prev + (Math.random() - 0.5) * 5));
        setWatts(prev => Math.floor(prev + (Math.random() - 0.5) * 3));
        setDistance(prev => Number((prev + Math.random() * 0.05).toFixed(2)));
      }, 2000);
    }
  };

  // Интервалды өткөрүү
  const nextInterval = () => {
    if (currentInterval < totalIntervals) {
      setCurrentInterval(prev => prev + 1);
      setCurrentSegmentTime(nextSegmentTime);
    }
  };

  const prevInterval = () => {
    if (currentInterval > 1) {
      setCurrentInterval(prev => prev - 1);
      setCurrentSegmentTime(nextSegmentTime);
    }
  };

  useEffect(() => {
    return () => {
      if (workoutIntervalRef.current) clearInterval(workoutIntervalRef.current);
      if (dataIntervalRef.current) clearInterval(dataIntervalRef.current);
    };
  }, []);

  useEffect(() => {
    setWatts(Math.floor(rpm * 0.85));
  }, [rpm]);

  return (
    <div className="workout-screen">
      {/* X баскычы - кичинекей */}
      <div className="close-button" onClick={goToMainScreen}>
        ✕
      </div>

      {/* Аудио плеер */}
      <audio ref={audioRef} loop src={audioSource} />

      <div className="main-grid">
        
        {/* --- СОЛ ЖАККЫ БЛОК (Видео, Музыка, Статус) --- */}
        <div className="left-column">
          <div className="card video-card">
            <div className="card-header">
              <span>Видео - {currentVideo.title}</span>
              <span className="settings-icon" onClick={() => setShowVideoSettings(!showVideoSettings)}>⚙️</span>
            </div>
            {showVideoSettings && (
              <div className="settings-dropdown">
                {kyrgyzVideoList.map((video, idx) => (
                  <div key={idx} className="setting-item" onClick={() => changeVideo(video)}>
                    <span>{video.title}</span>
                    <span className="setting-location">{video.location}</span>
                  </div>
                ))}
              </div>
            )}
            <div className="video-preview" style={{ padding: 0, overflow: "hidden", position: "relative" }}>
              <video
                ref={videoRef}
                style={{ 
                  width: "100%", 
                  height: "130px", 
                  objectFit: "cover", 
                  borderRadius: "8px",
                  cursor: "pointer"
                }}
                onTimeUpdate={handleVideoTimeUpdate}
                onClick={toggleVideo}
                src={videoSource}
              />
              <div className="play-btn" style={{ cursor: "pointer" }} onClick={toggleVideo}>
                {isVideoPlaying ? "❚❚" : "►"}
              </div>
              <div className="video-info">
                <span>{currentTime} / {duration || "00:00"}</span>
                <span>{currentVideo.location}</span>
              </div>
            </div>
          </div>

          <div className="card music-card">
            <div className="card-header">
              <span>Музыка - {currentTrack.title}</span>
              <span className="settings-icon" onClick={() => setShowMusicSettings(!showMusicSettings)}>⚙️</span>
            </div>
            {showMusicSettings && (
              <div className="settings-dropdown">
                {kyrgyzMusicList.map((track, idx) => (
                  <div key={idx} className="setting-item" onClick={() => changeTrack(track)}>
                    <span>{track.title}</span>
                    <span className="setting-bpm">{track.bpm}</span>
                  </div>
                ))}
              </div>
            )}
            <div className="music-content">
              <div className="music-icon" style={{ cursor: "pointer" }} onClick={toggleAudio}>
                {isAudioPlaying ? "❚❚" : "►"}
              </div>
              <div className="music-text">
                <p className="song-title">{currentTrack.title}</p>
                <p className="artist">{currentTrack.artist}</p>
                <p className="bpm">{currentTrack.bpm}</p>
              </div>
            </div>
          </div>

          <div className="card status-card">
            <div className="card-header">
              <span>Статус</span>
              <span className="settings-icon">⚙️</span>
            </div>
            <p className="status-time">
              {formatDuration(currentSegmentTime)} / {formatDuration(nextSegmentTime)} / {formatTime(totalTime)}
            </p>
            <p className="status-sub">тек. след. всего</p>
          </div>
        </div>

        {/* --- ОРТОҢКУ БЛОК (Рельеф, График) --- */}
        <div className="center-column">
          <div className="card relief-card">
            <div className="card-header">
              <span>Рельеф - Кыргыз Ала-Тоо</span>
              <span className="settings-icon">⚙️</span>
            </div>
            <div className="relief-graph">
              <div className="relief-labels">
                <span>4000 M</span>
                <span>3500 M</span>
                <span>3000 M</span>
                <span>2500 M</span>
              </div>
              <svg viewBox="0 0 400 120" className="relief-svg">
                <path d="M0,120 L50,100 L80,80 L120,90 L180,40 L240,30 L300,70 L380,20" fill="none" stroke="white" strokeWidth="2" />
                <circle cx="380" cy="20" r="4" fill="white" className="glow-dot" />
                <line x1="380" y1="20" x2="380" y2="120" stroke="white" strokeDasharray="4" />
              </svg>
            </div>
          </div>

          <div className="card zone-card">
            <div className="card-header">
              <span>FTP, % {Math.floor((watts / 200) * 100)} &nbsp; Каденс {rpm}–{rpm + 5}</span>
              <span className="settings-icon">⚙️</span>
            </div>
            <div className="workout-zones">
              <div className="bar red" style={{height: `${Math.min(100, (rpm / 120) * 100)}%`}}></div>
              <div className="bar blue" style={{height: `${Math.min(100, (watts / 250) * 100)}%`}}></div>
              <div className="bar green" style={{height: `${Math.min(100, ((rpm + watts) / 370) * 100)}%`}}></div>
              <div className="bar blue" style={{height: `${Math.min(100, (distance / 30) * 100)}%`}}></div>
              <div className="bar red" style={{height: `${Math.min(100, (currentInterval / totalIntervals) * 100)}%`}}></div>
              <div className="bar white" style={{height: `${Math.min(100, (workoutDuration / 600) * 100)}%`}}></div>
            </div>
          </div>
        </div>

        {/* --- ОҢ ЖАККЫ БЛОК (Индикаторлор) --- */}
        <div className="right-column">
          <div className="card metrics-card">
            <div className="card-header">
              <span>Показатели</span>
              <span className="settings-icon">⚙️</span>
            </div>
            <div className="circle-container">
              <div className="circle-outline" style={{
                borderTop: `8px solid ${isWorkoutActive ? '#4df14d' : '#666'}`,
                boxShadow: isWorkoutActive ? '0 0 10px rgba(77, 241, 77, 0.5)' : 'none'
              }}></div>
              <div className="circle-data">
                <span className="rpm">{rpm} RPM</span>
                <span className="watts">{watts}W</span>
                <span className="dist">{distance.toFixed(2)} KM</span>
              </div>
            </div>
          </div>

          <div className="small-cards">
            <div className="card mini">
              <span>🚴 {currentInterval}/{totalIntervals}</span>
              <span className="settings-icon">⚙️</span>
            </div>
            <div className="card mini">
              <span>📊 {Math.floor((workoutDuration / 3600) * 100)}%</span>
              <span className="settings-icon">⚙️</span>
            </div>
          </div>
        </div>

        {/* Volume Slider Side */}
        <div className="volume-control">
          <span>🔊</span>
          <div className="volume-track" onClick={handleVolumeChange}>
            <div className="volume-thumb" style={{ top: `${100 - volume}%` }}></div>
          </div>
          <span>🔈</span>
        </div>
      </div>

      {/* --- ТӨМӨНКҮ БАШКАРУУ ПАНЕЛИ --- */}
      <footer className="main-footer">
        <button className="nav-btn" onClick={prevInterval}>←</button>
        <div className="time-info">
          <span className="label">Длительность</span>
          <span className="value">{formatDuration(workoutDuration)}</span>
        </div>
        <button 
          className="start-btn" 
          onClick={toggleWorkout}
          style={{ background: isWorkoutActive ? '#4CAF50' : '#cc2b2b' }}
        >
          {isWorkoutActive ? "Стоп" : "Старт"}
        </button>
        <div className="time-info">
          <span className="label">Интервал</span>
          <span className="value">{formatDuration(intervalTime)}</span>
        </div>
        <button className="nav-btn" onClick={nextInterval}>→</button>
      </footer>
    </div>
  );
};

export default WorkoutSession;