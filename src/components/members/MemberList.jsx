import { RoleBadge, EmptyState } from '../ui'

/**
 * Renders a list of TeamMember records.
 *
 * Props:
 *  - members        : TeamMember[]
 *  - onRemove       : (memberId) => void
 *  - canManage      : boolean — show remove button if true
 */
export default function MemberList({ members, onRemove, canManage }) {

  console.log(members)
  if (!members.length) {
    return (
      <EmptyState
        icon={
          <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-5-3.87M9 20H4v-2a4 4 0 015-3.87m6-4.13a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        }
        title="No members yet"
        description="Add people to collaborate in this team."
      />
    )
  }

  return (
    <ul className="space-y-2">
      {members.map((member) => (
        <li
          key={member.id}
          className="flex items-center justify-between px-4 py-3 rounded-xl
                     border border-surface-100 bg-white hover:border-surface-200
                     transition-all duration-150 group"
        >
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center shrink-0">
              <span className="text-xs font-semibold text-brand-700">
                {String(member.username).charAt(0)}
              </span>
            </div>
            <div>
              <p className="text-xs font-medium text-surface-400">User #{member.user}</p>
              <p className="text-sm font-medium text-surface-800">{member.username}</p>
              <p className="text-xs text-surface-400">
                Joined {new Date(member.joined_at).toLocaleDateString()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <RoleBadge role={member.role} />
            {canManage && (
              <button
                onClick={() => onRemove(member.id)}
                className="p-1.5 rounded-lg text-surface-300 hover:text-red-500
                           hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100"
                title="Remove member"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
