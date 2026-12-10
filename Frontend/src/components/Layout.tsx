import { Outlet } from 'react-router'
import Sidebar from './Sidebar'

export default function Layout() {
    return (
        <div className="flex">
            <Sidebar />
            <main className="min-h-screen flex-1 bg-gray-50 p-6">
                <Outlet />
            </main>
        </div>
    )
}