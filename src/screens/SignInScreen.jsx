import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../features/firebase";
import "./SignInScreen.css";

const ERROR_MESSAGES = {
  "auth/invalid-email": "Email inválido.",
  "auth/missing-password": "Informe a senha.",
  "auth/weak-password": "A senha precisa ter pelo menos 6 caracteres.",
  "auth/email-already-in-use": "Já existe uma conta com este email.",
  "auth/invalid-credential": "Email ou senha incorretos.",
  "auth/user-not-found": "Email ou senha incorretos.",
  "auth/wrong-password": "Email ou senha incorretos.",
  "auth/too-many-requests": "Muitas tentativas. Tente novamente mais tarde.",
  "auth/operation-not-allowed":
    "O login por email/senha não está ativado no Firebase (Authentication → Sign-in method).",
  "auth/configuration-not-found":
    "O Firebase Authentication não está configurado neste projeto Firebase.",
};

function friendlyError(error) {
  return ERROR_MESSAGES[error.code] ?? error.message;
}

function SignInScreen({ initialEmail = "" }) {
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      // O App escuta onAuthStateChanged e troca de tela sozinho.
    } catch (err) {
      setError(friendlyError(err));
      setLoading(false);
    }
  };

  return (
    <div className="signInScreen">
      <form onSubmit={handleSubmit}>
        <h1>{isRegister ? "Criar conta" : "Entrar"}</h1>

        <input
          type="email"
          placeholder="Email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Senha"
          autoComplete={isRegister ? "new-password" : "current-password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="signInScreen__error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Aguarde…" : isRegister ? "Cadastrar" : "Entrar"}
        </button>

        <h4>
          <span className="signInScreen__gray">
            {isRegister ? "Já tem uma conta? " : "Novo por aqui? "}
          </span>
          <span
            className="signInScreen__link"
            onClick={() => {
              setIsRegister(!isRegister);
              setError("");
            }}
          >
            {isRegister ? "Entrar agora." : "Assine agora."}
          </span>
        </h4>
      </form>
    </div>
  );
}

export default SignInScreen;
