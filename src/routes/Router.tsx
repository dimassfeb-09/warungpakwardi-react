import { Routes, Route } from 'react-router-dom'
import PrivacyPolicy from '../pages/PrivacyPolicy'
import DeleteAccount from '../pages/DeleteAccount'

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/delete-account" element={<DeleteAccount />} />
        </Routes>
    )
}

export default AppRoutes
