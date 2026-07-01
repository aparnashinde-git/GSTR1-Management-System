import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";

function DashboardLayout({ children }) {
    return (
        <div className="d-flex">

            <Sidebar />

            <div className="flex-grow-1">

                <TopNavbar />

                <div className="p-4">
                    {children}
                </div>

            </div>

        </div>
    );
}

export default DashboardLayout;