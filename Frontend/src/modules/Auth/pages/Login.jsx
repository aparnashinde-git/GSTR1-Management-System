import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const user = await login(formData);

            console.log(user);

            localStorage.setItem("user", JSON.stringify(user));

            navigate("/dashboard");

        }
        catch (err) {
            setError("Invalid Email or Password");
        }
    };

    return (
        <div
            className="d-flex justify-content-center align-items-center"
            style={{ height: "100vh", background: "#f5f5f5" }}
        >
            <div className="card p-4 shadow" style={{ width: "400px" }}>

                <h2 className="text-center mb-4">
                    GST Login
                </h2>

                {
                    error &&
                    <div className="alert alert-danger">
                        {error}
                    </div>
                }

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label>Email</label>

                        <input
                            type="email"
                            className="form-control"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Password</label>

                        <input
                            type="password"
                            className="form-control"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        className="btn btn-primary w-100"
                        type="submit"
                    >
                        Login
                    </button>

                </form>

            </div>
        </div>
    );
}

export default Login;