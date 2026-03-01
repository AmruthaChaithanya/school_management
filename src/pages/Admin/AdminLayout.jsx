import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const AdminLayout = () => {
  return (
    <div className="flex">
      <Sidebar />
      <div className="content p-3">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
