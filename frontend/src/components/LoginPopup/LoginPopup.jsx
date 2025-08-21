import React, { useContext, useState } from 'react';
import './LoginPopup.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import Swal from 'sweetalert2'; // <-- import SweetAlert2

const LoginPopup = ({ setShowLogin }) => {
    const { url, setToken, setUserEmail } = useContext(StoreContext);

    const [currtState, setCurrtState] = useState("Login");
    const [data, setData] = useState({
        name: "",
        email: "",
        password: ""
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const onChangeHandler = (event) => {
        const { name, value } = event.target;
        setData(prev => ({ ...prev, [name]: value }));
        setError("");
    };

    const onLogin = async (event) => {
        event.preventDefault();
        setLoading(true);
        setError("");
        let endpoint = currtState === "Login" ? "/api/user/login" : "/api/user/register";
        try {
            const payload = currtState === "Login"
                ? { email: data.email, password: data.password }
                : { name: data.name, email: data.email, password: data.password };
            const response = await axios.post(url + endpoint, payload);
            if (response.data.success && response.data.token) {
                setToken(response.data.token);
                setUserEmail(data.email); // <-- set email
                localStorage.setItem("token", response.data.token);
                Swal.fire({
                    icon: 'success',
                    title: currtState === "Login" ? 'Login Successful!' : 'Account Created!',
                    text: currtState === "Login" ? 'Welcome back!' : 'Your account has been created.',
                    timer: 2000,
                    showConfirmButton: false
                });
                setTimeout(() => setShowLogin(false), 2000);
            } else {
                setError(response.data.message || "Something went wrong");
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: response.data.message || "Something went wrong"
                });
            }
        // eslint-disable-next-line no-unused-vars
        } catch (err) {
            setError("Network error. Please try again.");
            Swal.fire({
                icon: 'error',
                title: 'Network Error',
                text: "Please try again."
            });
        }
        setLoading(false);
    };

    return (
        <div className='Login-Popup'>
            <form onSubmit={onLogin} className="login-popup-container">
                <div className="login-popup-title">
                    <h2>{currtState}</h2>
                    <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="Close" />
                </div>
                <div className="login-popup-inputs">
                    {currtState === "Sign Up" && (
                        <input
                            name='name'
                            onChange={onChangeHandler}
                            value={data.name}
                            type="text"
                            placeholder='Your name'
                            required
                        />
                    )}
                    <input
                        name='email'
                        onChange={onChangeHandler}
                        value={data.email}
                        type="email"
                        placeholder='Your email'
                        required
                    />
                    <div style={{ position: 'relative' }}>
                        <input
                            name='password'
                            onChange={onChangeHandler}
                            value={data.password}
                            type={showPassword ? "text" : "password"}
                            placeholder='Password'
                            required
                            style={{ paddingRight: '35px' }}
                        />
                        <span
                            onClick={() => setShowPassword((prev) => !prev)}
                            style={{
                                position: 'absolute',
                                right: '10px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                cursor: 'pointer'
                            }}
                        >
                            {showPassword ? "👁️" : "🙈"}
                        </span>
                    </div>
                </div>
                {error && (
                    <div style={{ color: 'red', marginBottom: '10px', textAlign: 'center' }}>
                        {error}
                    </div>
                )}
                <button
                    type='submit'
                    className="login-popup-btn"
                    disabled={
                        loading ||
                        data.email === "" ||
                        data.password === "" ||
                        (currtState === "Sign Up" && data.name === "")
                    }
                >
                    {loading ? "Please wait..." : currtState === "Sign Up" ? "Create account" : "Login"}
                </button>
                <div className="login-popup-condition">
                    <input type="checkbox" required />
                    <p>By continuing, I agree to the terms of use & privacy policy.</p>
                </div>
                {currtState === "Login" ? (
                    <p>
                        Create a new account?{" "}
                        <span onClick={() => setCurrtState("Sign Up")}>Click here</span>
                    </p>
                ) : (
                    <p>
                        Already have an account?{" "}
                        <span onClick={() => setCurrtState("Login")}>Login</span>
                    </p>
                )}
            </form>
        </div>
    );
};

export default LoginPopup;