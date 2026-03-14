export default function LoadingScreen() {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-surface-50 z-50">
            <div className="flex flex-col items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center animate-pulse">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                </div>
                <p className="text-sm text-surface-400 font-medium">Loading…</p>
            </div>
        </div>
    )
}
