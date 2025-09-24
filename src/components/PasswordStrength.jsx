import React, { useState } from "react";

const PasswordStrength = () => {
  const [password, setPassword] = useState("");

  const getStrength = () => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    return strength;
  };
  const strength = getStrength();

  const getStrengthLabel = () => {
    switch (strength) {
      case 0:
      case 1:
        return { label: "Weak", color: "bg-red-500 w-1/3" };
      case 2:
      case 3:
        return { label: "Medium", color: "bg-yellow-500 w-2/3" };
      case 4:
        return { label: "Strong", color: "bg-green-500 w-full" };
      default:
        return {
          label: "",
          color: "bg-gray-300 w-0",
        };
    }
  };
  const { label, color } = getStrengthLabel();
  return (
    <div className="bg-gradient-to-br from-slate-900 via-gray-700 to-slate-900 min-h-screen m-15 rounded-lg flex flex-col items-center justify-center">
      <div className=" border-2 border-white text-white w-3xl rounded-lg font-medium font-mono p-15">
        <h2 className="font-bold text-5xl mb-10">Password Strength Meter</h2>
        <input
          className="w-full p-2 border rounded-md mb-4"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          placeholder="Enter Your Password here"
          type="text "
        />

        {/* StrengthBar */}

        <div className="w-full h-2 bg-gray-300 rounded-full mb-2">
          <div className={`h-2 rounded-full transition-all ${color}`}></div>
        </div>

        {/* StrengthLabel */}
        {password && (
          <p>
            Strength:<span className="">{label}</span>
          </p>
        )}
      </div>
    </div>
  );
};

export default PasswordStrength;
