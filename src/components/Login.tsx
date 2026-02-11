import "./login.css";
import { useState } from "react";
import "../service/auth";
import { authService } from "../service/auth";

export const Login = () => {
  const [formStatus, setFormStatus] = useState<string>("Welcome !");
  const [uncorrect, setUncorrect] = useState<boolean>(false);
  const [inputValues, setInputValues] = useState({ email: "", password: "" });
  const handleSubmit = async () => {
    if (!inputValues.email || !inputValues.password) {
      setFormStatus("Please fill all fields.");
      setUncorrect(true);
      return;
    }
    try {
      const response = await authService.login(inputValues);

      if (response.user) {
        localStorage.setItem("token", response.token);
        setInputValues({
          email: "",
          password: "",
        });
        setFormStatus(response.message);
      } else {
        setFormStatus(response.error);
      }
    } catch (_error: any) {
      setUncorrect(true);
    }
  };
  return (
    <>
      <form>
        <input
          type="email"
          value={inputValues.email}
          onChange={(e) => {
            setInputValues({ ...inputValues, email: e.target.value });
            setUncorrect(false);
          }}
        />
        <input
          type="text"
          value={inputValues.password}
          onChange={(e) => {
            setInputValues({ ...inputValues, password: e.target.value });
            setUncorrect(false);
          }}
        />
        <button
          className={uncorrect ? "uncorrectLoggin" : ""}
          type="submit"
          onClick={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <span>Login</span>
        </button>
      </form>
      <p>{formStatus}</p>
    </>
  );
};
