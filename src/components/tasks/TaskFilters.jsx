
export default function TaskFilters({
    search, onSearch,
    teamFilter, onTeamFilter,
    assigneeFilter, onAssigneeFilter,
    teams,
}) {
    return (
        <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
                <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400 pointer-events-none"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 105 11a6 6 0 0012 0z" />
                </svg>
                <input
                    type="text"
                    value={search}
                    onChange={(e) => onSearch(e.target.value)}
                    placeholder="Search tasks…"
                    className="input-field pl-9"
                />
            </div>

            {/* Team filter */}
            <select
                value={teamFilter}
                onChange={(e) => onTeamFilter(e.target.value)}
                className="input-field sm:w-44"
            >
                <option value="">All teams</option>
                {teams.map((t) => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                ))}
            </select>

            {/* Assignee filter */}
            <input
                type="number"
                value={assigneeFilter}
                onChange={(e) => onAssigneeFilter(e.target.value)}
                placeholder="User ID…"
                className="input-field sm:w-32"
                min={1}
            />
        </div>
    )
}
