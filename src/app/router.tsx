import { useState, useEffect } from "react";

// Каттоо барактары
import Registration from "../pages/auth/Registrtion/Registration";
import Verification from "../pages/auth/Registrtion/Verification";
import RegistrationData from "../pages/auth/Registrtion/RegistrationData";
import RegistrationDataFinal from "../pages/auth/Registrtion/RegistrationDataFinal";

// Негизги барактар
import Home from "../pages/landing/Home";
import Schedule from "../Schedule/Schedule";
import Statistics, { User } from "../pages/statistic/Statistic";
import UserDetail from "../pages/UserDetail/UserDetail";
import WorkoutSession from "../pages/WorkoutSession/WorkoutSession";
import Settings from "../pages/setting/Settings" // Жаңы кошулду

function Router() {
  const [currentPage, setCurrentPage] = useState<string>("registration");
  const [userName, setUserName] = useState<string>("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem("gym_members");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("gym_members", JSON.stringify(users));
  }, [users]);

  const handleFinish = (): void => {
    const newUser: User = {
      id: Date.now(),
      name: userName || "Эмил",
      phone: "+996 (   )",
      visits: 0,
      planned: 0,
      lastVisit: "Жаңы катталды",
      birthDate: "Толтурула элек",
      email: "",
      lastName: "",
      avatar: null,
      gender: "М"
    };
    setUsers((prev: User[]) => [...prev, newUser]);
    setCurrentPage("home");
  };

  const handleUpdateUser = (updatedUser: User): void => {
    setUsers((prev: User[]) =>
      prev.map((u: User) => (u.id === updatedUser.id ? updatedUser : u))
    );
    setSelectedUser(updatedUser);
  };

  const handleDeleteUser = (userId: number): void => {
    setUsers((prev: User[]) => prev.filter((u: User) => u.id !== userId));
    localStorage.removeItem(`user_data_${userId}`);
    setCurrentPage("statistics");
    setSelectedUser(null);
  };

  return (
    <div className="router-wrapper">
      {currentPage === "registration" && (
        <Registration onNext={() => setCurrentPage("verification")} />
      )}

      {currentPage === "verification" && (
        <Verification
          onBack={() => setCurrentPage("registration")}
          onVerified={() => setCurrentPage("registrationData")}
        />
      )}

      {currentPage === "registrationData" && (
        <RegistrationData
          onFinish={(name: string) => {
            setUserName(name);
            setCurrentPage("registrationDataFinal");
          }}
        />
      )}

      {currentPage === "registrationDataFinal" && (
        <RegistrationDataFinal onFinish={handleFinish} onSkip={handleFinish} />
      )}

      {/* Home барагында onOpenSettings кошулду */}
      {currentPage === "home" && (
        <Home
          name={userName}
          onOpenSchedule={() => setCurrentPage("schedule")}
          onOpenStatistics={() => setCurrentPage("statistics")}
          onOpenWorkout={() => setCurrentPage("workout")}
          onOpenSettings={() => setCurrentPage("settings")} 
        />
      )}

      {currentPage === "schedule" && (
        <Schedule
          onBack={() => setCurrentPage("home")}
          onStartWorkout={() => setCurrentPage("workout")}
        />
      )}

      {currentPage === "workout" && (
        <WorkoutSession onStop={() => setCurrentPage("schedule")} />
      )}

      {currentPage === "statistics" && (
        <Statistics
          users={users}
          onBack={() => setCurrentPage("home")}
          onUserSelect={(user: User) => {
            setSelectedUser(user);
            setCurrentPage("userDetail");
          }}
        />
      )}

      {currentPage === "userDetail" && selectedUser && (
        <UserDetail
          user={selectedUser}
          onBack={() => setCurrentPage("statistics")}
          onSave={handleUpdateUser}
          onDelete={handleDeleteUser}
        />
      )}

      {/* --- НАСТРОЙКИ БАРАГЫ --- */}
      {currentPage === "settings" && (
        <Settings 
          onBack={() => setCurrentPage("home")} 
          userName={userName} 
        />
      )}
    </div>
  );
}

export default Router;