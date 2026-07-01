import { NavLink } from "react-router-dom";
import { menuItems } from "../constants/menu";

function Sidebar() {
    return (
        <div
            className="bg-dark text-white p-3"
            style={{
                width: "250px",
                minHeight: "100vh",
            }}
        >
            <h3 className="mb-4 fw-bold">
                GST System
            </h3>

            <ul className="nav flex-column">
                {menuItems.map((item) => {
                    return (
                        <li
                            className="nav-item mb-2"
                            key={item.name}
                        >
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    `nav-link ${
                                        isActive
                                            ? "bg-primary text-white rounded"
                                            : "text-white"
                                    }`
                                }
                            >
                                <i className={`${item.icon} me-2`}></i>

                                {item.name}
                            </NavLink>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

export default Sidebar;