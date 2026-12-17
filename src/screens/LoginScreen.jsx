import { useState } from "react";
import "./LoginScreen.css";
import SignInScreen from "./SignInScreen";

function LoginScreen() {
  const [signIn, setSignIn] = useState(false);
  const [email, setEmail] = useState("");

  const handleStart = (e) => {
    e.preventDefault();
    setSignIn(true);
  };

  return (
    <div className="loginScreen">
      <div className="loginScreen__background">
        <img
          className="loginScreen__logo"
          src={`${import.meta.env.BASE_URL}assets/logo.png`}
          alt="Netflix Logo"
          onClick={() => setSignIn(false)}
        />
        <button className="loginScreen__button" onClick={() => setSignIn(true)}>
          Entrar
        </button>
        <div className="loginScreen__gradient" />
      </div>

      <div className="loginScreen__body">
        {signIn ? (
          <SignInScreen initialEmail={email} />
        ) : (
          <>
            <h1>Filmes, séries e muito mais, sem limites.</h1>
            <h2>Assista onde quiser. Cancele quando quiser.</h2>
            <h3>
              Pronto para assistir? Informe seu email para criar ou reiniciar sua assinatura.
            </h3>

            <div className="loginScreen__input">
              <form onSubmit={handleStart}>
                <input
                  type="email"
                  placeholder="Endereço de email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="loginScreen__getStarted">
                  Vamos lá
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default LoginScreen;
