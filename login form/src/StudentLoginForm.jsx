import { useState } from "react";

export default function StudentLoginForm() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  function handleLogin() {
    if (!username || !password) {
      setMessage("Please fill in both fields.");
      setIsError(true);
      return;
    }
    setMessage("Login successful!");
    setIsError(false);
  }

  return (
    <div style={{ minHeight:"100vh", backgroundColor:"#111111", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"sans-serif" }}>
      <div style={{ width:"100%", maxWidth:"360px", backgroundColor:"#1a1a1a", border:"2px solid #ff6a00", borderRadius:"14px", padding:"32px 28px", boxSizing:"border-box" }}>

        <div style={{ width:"60px", height:"60px", borderRadius:"50%", backgroundColor:"#ff6a00", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px", fontSize:"28px" }}>
          🎓
        </div>

        <h2 style={{ color:"#ffffff", textAlign:"center", margin:"0 0 4px", fontSize:"20px" }}>Student Login</h2>
        <p style={{ color:"#888888", textAlign:"center", margin:"0 0 24px", fontSize:"13px" }}>Enter your credential</p>

        <div style={{ marginBottom:"16px" }}>
          <label style={{ display:"block", color:"#ff6a00", fontSize:"13px", fontWeight:"600", marginBottom:"6px" }}>Username</label>
          <input
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width:"100%", padding:"10px 12px", fontSize:"14px", border:"1.5px solid #333", borderRadius:"8px", backgroundColor:"#222222", color:"#ffffff", boxSizing:"border-box", outline:"none" }}
          />
        </div>

        <div style={{ marginBottom:"20px" }}>
          <label style={{ display:"block", color:"#ff6a00", fontSize:"13px", fontWeight:"600", marginBottom:"6px" }}>Password</label>
          <div style={{ position:"relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width:"100%", padding:"10px 40px 10px 12px", fontSize:"14px", border:"1.5px solid #333", borderRadius:"8px", backgroundColor:"#222222", color:"#ffffff", boxSizing:"border-box", outline:"none" }}
            />
            <button onClick={() => setShowPassword(!showPassword)} style={{ position:"absolute", right:"10px", top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", fontSize:"18px", color:"#888888", padding:"0" }}>
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>
        </div>

        <button onClick={handleLogin} style={{ width:"100%", padding:"11px", fontSize:"15px", fontWeight:"700", color:"#111111", backgroundColor:"#ff6a00", border:"none", borderRadius:"8px", cursor:"pointer" }}>
          Login
        </button>

        {message && (
          <div style={{ marginTop:"12px", padding:"10px 12px", borderRadius:"8px", fontSize:"13px", textAlign:"center", backgroundColor: isError ? "#2a1010" : "#0f2a10", color: isError ? "#ff4444" : "#44cc66", border:`1px solid ${isError ? "#ff4444" : "#44cc66"}` }}>
            {message}
          </div>
        )}

      </div>
    </div>
  );
}