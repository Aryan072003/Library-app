import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, registerUser } from "../store/slice/loginSlice";

export default function AuthScreen({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const loading = useSelector((state) => state.auth.loading);
  const error = useSelector((state) => state.auth.error);
  const dispatch = useDispatch();

  const resetForm = () => {
    setUsername("");
    setPassword("");
  };

  const handleToggle = () => {
    setIsLogin((prev) => !prev);
    resetForm();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!isLogin) {
        // Register
        await dispatch(registerUser({ username, password })).unwrap();
      }

      // Login
      const loginRes = await dispatch(
        loginUser({ username, password }),
      ).unwrap();

      localStorage.setItem("token", loginRes.access);
      onLoginSuccess();
    } catch (err) {
      console.log("Error:", err);
    }
  };

  const inputClass =
    "w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-warm-brown text-sm placeholder-gray-400 transition bg-warm-surface";

  return (
    <div className="min-h-screen flex items-center justify-center bg-warm-bg px-4">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          {/* Header banner */}
          <div className="bg-gradient-to-r from-warm-brown to-warm-brown-light px-8 py-7 text-center text-white">
            <span className="text-4xl">📚</span>
            <h1 className="text-2xl font-extrabold mt-2 tracking-tight">
              Book Library
            </h1>
            <p className="text-amber-100 text-sm mt-1">
              {isLogin
                ? "Welcome back! Sign in to continue."
                : "Create your account to get started."}
            </p>
          </div>

          {/* Form */}
          <div className="px-8 py-7 bg-warm-surface">
            <h2 className="text-lg font-bold text-gray-900 mb-5">
              {isLogin ? "Sign In" : "Create Account"}
            </h2>

            {/* Error message */}
            {error && (
              <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3 mb-4">
                <span className="mt-0.5">⚠️</span>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Username */}
              <div>
                <label className="block text-xs font-semibold text-warm-brown uppercase tracking-widest mb-1">
                  Username
                </label>
                <input
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className={inputClass}
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-semibold text-warm-brown uppercase tracking-widest mb-1">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className={inputClass}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full cursor-pointer bg-gradient-to-r from-warm-brown to-warm-brown-light text-white font-semibold py-3 rounded-xl hover:opacity-90 transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
              >
                {loading && (
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                )}
                {isLogin ? "Sign In" : "Create Account"}
              </button>
            </form>

            {/* Toggle link */}
            <p className="text-center mt-5 text-sm text-gray-500">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button
                type="button"
                onClick={handleToggle}
                className="text-warm-brown font-semibold ml-1 hover:underline cursor-pointer"
              >
                {isLogin ? "Register" : "Sign In"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
