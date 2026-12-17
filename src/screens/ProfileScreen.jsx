import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../features/firebase";
import { selectUser } from "../features/userSlice";
import Nav from "../Nav";
import "./ProfileScreen.css";

// Planos apenas ilustrativos: não há cobrança real neste projeto de estudo.
const PLANS = [
  { id: "basic", name: "Básico", quality: "720p" },
  { id: "standard", name: "Padrão", quality: "1080p" },
  { id: "premium", name: "Premium", quality: "4K + HDR" },
];

function ProfileScreen() {
  const user = useSelector(selectUser);
  const navigate = useNavigate();
  const [currentPlan, setCurrentPlan] = useState(
    () => localStorage.getItem("plan") ?? "standard"
  );

  const choosePlan = (id) => {
    localStorage.setItem("plan", id);
    setCurrentPlan(id);
  };

  return (
    <div className="profileScreen">
      <Nav />
      <div className="profileScreen__body">
        <h1>Editar perfil</h1>
        <div className="profileScreen__info">
          <img
            src="https://loodibee.com/wp-content/uploads/Netflix-avatar-6.png"
            alt="Avatar"
          />
          <div className="profileScreen__details">
            <h2>{user?.email}</h2>

            <div className="profileScreen__plans">
              <h3>Planos</h3>
              {PLANS.map((plan) => (
                <div key={plan.id} className="profileScreen__plan">
                  <div>
                    <h5>{plan.name}</h5>
                    <h6>{plan.quality}</h6>
                  </div>
                  <button
                    className={currentPlan === plan.id ? "is-current" : ""}
                    onClick={() => choosePlan(plan.id)}
                    disabled={currentPlan === plan.id}
                  >
                    {currentPlan === plan.id ? "Plano atual" : "Assinar"}
                  </button>
                </div>
              ))}

              <button
                className="profileScreen__signOut"
                onClick={() => {
                  navigate("/", { replace: true });
                  signOut(auth);
                }}
              >
                Sair
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileScreen;
