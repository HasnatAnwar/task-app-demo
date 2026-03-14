import { useLocation, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

const ROUTE_LABELS = {
    '/dashboard': 'Dashboard',
    '/teams': 'Teams',
    '/tasks': 'Tasks',
}

export default function TopBar() {
    const { logout, user } = useAuth()
    const { pathname } = useLocation()

    const label = ROUTE_LABELS[pathname] ?? 'Page'

    async function handleLogout() {
        try {
            await logout()
            toast.success('Logged out successfully')
        } catch {
            toast.error('Logout failed')
        }
    }

    return (
        <header className="h-14 shrink-0 flex items-center justify-between px-6 border-b border-surface-100 bg-white">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm">
                <Link to="/dashboard" className="text-surface-400 hover:text-surface-600 transition-colors">
                    Home
                </Link>
                <span className="text-surface-300">/</span>
                <span className="font-medium text-surface-800">{label}</span>
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-3">
                {/* Mobile user avatar */}
                <div className="md:hidden w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center">
                    <span className="text-xs font-semibold text-brand-700">
                        {user?.username?.[0]?.toUpperCase() ?? 'U'}
                    </span>
                </div>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-sm text-surface-500 hover:text-surface-800
                     px-3 py-1.5 rounded-lg hover:bg-surface-50 transition-all duration-150"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1" />
                    </svg>
                    <span className="hidden sm:inline">Logout</span>
                </button>
            </div>
        </header>
    )
}
