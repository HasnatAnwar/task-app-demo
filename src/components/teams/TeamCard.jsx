import { Link } from 'react-router-dom'


export default function TeamCard({ team, onEdit, onDelete, currentUserId }) {
    const isOwner = team.created_by === currentUserId

    return (
        <div className="card p-5 hover:shadow-card-hover transition-all duration-200 group animate-fade-in">
            <div className="flex items-start justify-between gap-3">
                {/* Icon + name */}
                <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center shrink-0 mt-0.5">
                        <svg className="w-5 h-5 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-5-3.87M9 20H4v-2a4 4 0 015-3.87m6-4.13a4 4 0 11-8 0 4 4 0 018 0zm6 0a4 4 0 11-2-3.46" />
                        </svg>
                    </div>
                    <div>
                        <Link
                            to={`/teams/${team.id}`}
                            className="font-semibold text-surface-900 hover:text-brand-600 transition-colors text-sm"
                        >
                            {team.name}
                        </Link>
                        {team.description && (
                            <p className="text-xs text-surface-400 mt-0.5 line-clamp-2">{team.description}</p>
                        )}
                    </div>
                </div>

                {/* Actions — visible on hover */}
                {isOwner && (
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                        <button
                            onClick={() => onEdit(team)}
                            className="p-1.5 rounded-lg text-surface-400 hover:text-brand-600 hover:bg-brand-50 transition-all"
                            title="Edit team"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 11l6-6 3 3-6 6H9v-3z" />
                            </svg>
                        </button>
                        <button
                            onClick={() => onDelete(team.id)}
                            className="p-1.5 rounded-lg text-surface-400 hover:text-red-500 hover:bg-red-50 transition-all"
                            title="Delete team"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5-4h4m-4 0a1 1 0 00-1 1v1h6V4a1 1 0 00-1-1m-4 0h4" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>

            <div className="mt-4 flex items-center gap-3">
                <Link
                    to={`/teams/${team.id}`}
                    className="text-xs text-brand-600 hover:underline font-medium"
                >
                    View team →
                </Link>
            </div>
        </div>
    )
}
