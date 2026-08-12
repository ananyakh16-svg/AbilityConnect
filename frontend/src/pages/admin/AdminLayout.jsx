import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminTopbar from "../../components/admin/AdminTopbar";

function AdminLayout({ children }) {
    return (
        <div className="admin-layout">

            <AdminSidebar />

            <div className="main-content">
                <AdminTopbar />

                {children}
            </div>

        </div>
    );
}

export default AdminLayout;