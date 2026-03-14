import { StatusBadge } from '../ui'
import { format, isPast, parseISO } from 'date-fns'


export default function TaskCard({ task, onEdit, onDelete }) {
    const isOverdue =
        task.due_date && task.status !== 'completed' && isPast(parseISO(task.due_date))

    return (
        <div
            className={`card p-4 hover:shadow-card-hover transition-all duration-200 group animate-fade-in
                  ${isOverdue ? 'border-red-100' : ''}`}
        >
            <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                    <p className="font-medium text-surface-900 text-sm truncate">{task.title}</p>
                    {task.description && (
                        <p className="text-xs text-surface-400 mt-0.5 line-clamp-2">{task.description}</p>
                    )}
                </div>

                {/* Action buttons */}
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                    <button
                        onClick={() => onEdit(task)}
                        className="p-1.5 rounded-lg text-surface-400 hover:text-brand-600 hover:bg-brand-50 transition-all"
                        title="Edit task"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 11l6-6 3 3-6 6H9v-3z" />
                        </svg>
                    </button>
                    <button
                        onClick={() => onDelete(task.id)}
                        className="p-1.5 rounded-lg text-surface-400 hover:text-red-500 hover:bg-red-50 transition-all"
                        title="Delete task"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5-4h4m-4 0a1 1 0 00-1 1v1h6V4a1 1 0 00-1-1m-4 0h4" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Metadata row */}
            <div className="mt-3 flex items-center flex-wrap gap-2">
                <StatusBadge status={task.status} />

                {task.due_date && (
                    <span
                        className={`badge ${isOverdue
                                ? 'bg-red-50 text-red-600 border border-red-100'
                                : 'bg-surface-100 text-surface-500 border border-surface-200'
                            }`}
                    >
                        <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {format(parseISO(task.due_date), 'MMM d, yyyy')}
                    </span>
                )}

                {task.assigned_to && (
                    <span className="badge bg-surface-100 text-surface-500 border border-surface-200">
                        <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        {task.username}
                    </span>
                )}

                {task.team && (
                    <span className="badge bg-brand-50 text-brand-600 border border-brand-100">
                        Team -- {task.teamname}
                    </span>
                )}
            </div>
        </div>
    )
}
