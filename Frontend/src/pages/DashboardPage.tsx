import { useUser } from '../context/UserContext'
import AdminDashboard from './AdminDashboard'
import ManagerDashboard from './ManagerDashboard'

export default function DashboardPage() {
    const { user } = useUser()
    return user?.role === 'Admin' ? <AdminDashboard /> : <ManagerDashboard />
}