
export default function AuthLayout({ title, subtitle, children }) {
    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-sm animate-slide-up">
                {/* Brand mark */}
                <div className="flex flex-col items-center mb-8">
                    <div className="w-12 h-12 rounded-xl bg-brand-600 flex items-center justify-center mb-4 shadow-lg shadow-brand-200">
                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    <h1 className="text-xl font-bold text-surface-900 tracking-tight">TeamFlow</h1>
                </div>

                {/* Card */}
                <div className="card p-8">
                    <div className="mb-6">
                        <h2 className="text-lg font-semibold text-surface-900">{title}</h2>
                        {subtitle && <p className="text-sm text-surface-500 mt-1">{subtitle}</p>}
                    </div>
                    {children}
                </div>
            </div>
        </div>
    )
}
