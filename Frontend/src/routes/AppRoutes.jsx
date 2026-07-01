import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../modules/Auth/pages/Login";
import Dashboard from "../modules/Dashboard/pages/Dashboard";
import DashboardLayout from "../shared/layouts/DashboardLayout";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<Login />} />

                <Route
                    path="/dashboard"
                    element={
                        <DashboardLayout>
                            <Dashboard />
                        </DashboardLayout>
                    }
                />

            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;