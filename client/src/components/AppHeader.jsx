import { useUser } from "../context/UserContext.jsx";

function AppHeader() {
  const { username, level } = useUser();
  
  return (
    <div className="app-header-container">
      <h1 className="app-title">Products</h1>
      <h2>สวัสดีคุณ {username}</h2>
      <p>คุณคือสมาชิกในระดับ {level} ...</p>
    </div>
  );
}

export default AppHeader;
