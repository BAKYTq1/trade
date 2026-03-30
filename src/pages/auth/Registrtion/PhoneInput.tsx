// import React, { useState } from "react";
// import Verification from "./Verification";

// const PhoneInput: React.FC = () => {
//   const [phone, setPhone] = useState("");
//   const [showVerification, setShowVerification] = useState(false);

//   return (
//     <>
//       {!showVerification ? (
//         <div>
//           <h2>Введите номер телефона</h2>
//           <input
//             type="tel"
//             placeholder="+996700000000"
//             value={phone}
//             onChange={(e) => setPhone(e.target.value)}
//           />
//           <button onClick={() => setShowVerification(true)}>Отправить код</button>
//         </div>
//       ) : (
//         <Verification
//           phoneNumber={phone}
//           onBack={() => setShowVerification(false)}
//           onVerified={() => alert("Ийгиликтүү авторизация!")}
//         />
//       )}
//     </>
//   );
// };

// export default PhoneInput;
