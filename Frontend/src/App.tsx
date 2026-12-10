import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import { ToastContainer } from 'react-toastify'
import type { User } from './types/Users'
import { UserContext } from './context/UserContext'
import ProtectedRoute from './components/ProtectedRoute'
import UserSigninPage from './pages/SigninPage'
import DashboardPage from './pages/DashboardPage'
import Layout from './components/Layout'
import ComingSoon from './pages/ComingSoon'
import CategoryPage from './pages/CategoryPage'
import TransactionPage from './pages/TransactionPage'
import ProductPage from './pages/ProductPage'
import ProfilePage from './pages/ProfilePage'
import TransactionHistoryPage from './pages/TransactionHistoryPage'
import SuppliersPage from './pages/SuppliersPage'
import PurchasePage from './pages/PurchasePage'
import SellPage from './pages/SellPage'

export default function App() {
    const [user, setUser] = useState<User>()

    return (
        <UserContext value={{ user, setUser }}>
            <BrowserRouter>
                <Routes>
                    <Route
                        path="/login"
                        element={user ? <Navigate to="/dashboard" replace /> : <UserSigninPage />}
                    />
                    <Route element={<ProtectedRoute />}>
                        <Route element={<Layout />}>
                            <Route path="/dashboard" element={<DashboardPage />} />
                            <Route path="/transactions" element={<TransactionPage />} />
                            <Route path="/transactions-history" element={<TransactionHistoryPage />} />
                           <Route path="/category" element={<CategoryPage />} />
                           <Route path="/product" element={<ProductPage />} />
                            <Route path="/supplier" element={<SuppliersPage/>} />
                            <Route path="/purchase" element={<ComingSoon title="Purchase" />} />
                            <Route path="/sell" element={<ComingSoon title="Sell" />} />
                           <Route path="/category" element={<CategoryPage />} />
                           <Route path="/product" element={<ProductPage />} />
                            <Route path="/supplier" element={<ComingSoon title="Supplier" />} />
                            <Route path="/purchase" element={<PurchasePage />} />
                           <Route path="/sell" element={<SellPage />} />
                           <Route path="/profile" element={<ProfilePage />} />
                        </Route>
                    </Route>
                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
            </BrowserRouter>
            <ToastContainer />
        </UserContext>
    )
}