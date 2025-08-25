import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { UserDataContext } from "../App";

function ViewProductPage() {
  const navigate = useNavigate();
  const {user} = useContext(UserDataContext)
  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <h2>Product Title</h2>
        <p>Content</p>
      </div>

      <div className="product-promotion-box">
        <h1>สวัสดีคุณ {user.username}</h1>
        <h2>คุณคือสมาชิกในระดับ {user.level} ดังนั้นคุณได้สิทธิพิเศษลด 50%</h2>
        <button onClick={() => alert("🥳🥳🥳🥳")}>กดรับสิทธิ</button>
      </div>

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
