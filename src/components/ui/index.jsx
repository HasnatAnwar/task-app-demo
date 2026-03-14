/** Inline loading spinner */
export function Spinner({ size = 'md' }) {
    const sizes = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8' }
    return (
        <svg
            className={`${sizes[size]} animate-spin text-brand-500`}
            fill="none"
            viewBox="0 0 24 24"
        >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3V4a10 10 0 100 20v-4l-3 3 3 3v-4a8 8 0 01-8-8z" />
        </svg>
    )
}

/** Empty state illustration + message */
export function EmptyState({ icon, title, description, action }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-14 h-14 rounded-2xl bg-surface-100 flex items-center justify-center mb-4 text-surface-400">
                {icon}
            </div>
            <h3 className="text-base font-semibold text-surface-700 mb-1">{title}</h3>
            {description && <p className="text-sm text-surface-400 max-w-xs">{description}</p>}
            {action && <div className="mt-5">{action}</div>}
        </div>
    )
}

/** Coloured pill for task status */
export function StatusBadge({ status }) {
    const styles = {
        pending: 'bg-amber-50 text-amber-700 border border-amber-100',
        in_progress: 'bg-blue-50 text-blue-700 border border-blue-100',
        completed: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
    }
    const labels = {
        pending: 'Pending',
        in_progress: 'In Progress',
        completed: 'Completed',
    }

    return (
        <span className={`badge ${styles[status] ?? 'bg-surface-100 text-surface-600'}`}>
            {labels[status] ?? status}
        </span>
    )
}

/** Coloured pill for team member role */
export function RoleBadge({ role }) {
    return (
        <span
            className={`badge ${role === 'admin'
                ? 'bg-brand-50 text-brand-700 border border-brand-100'
                : 'bg-surface-100 text-surface-600 border border-surface-200'
                }`}
        >
            {role}
        </span>
    )
}

/** Generic confirmation button row */
export function FormActions({ onCancel, isLoading, submitLabel = 'Save', danger = false }) {
    return (
        <div className="flex items-center justify-end gap-3 mt-6 pt-5 border-t border-surface-100">
            <button type="button" onClick={onCancel} className="btn-secondary">
                Cancel
            </button>
            <button
                type="submit"
                disabled={isLoading}
                className={danger ? 'btn-danger' : 'btn-primary'}
            >
                {isLoading ? <Spinner size="sm" /> : submitLabel}
            </button>
        </div>
    )
}
