import { useEffect, useState, useCallback } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import { useTeams } from '../hooks/useData'
import TeamCard from '../components/teams/TeamCard'
import TeamForm from '../components/teams/TeamForm'
import Modal from '../components/ui/Modal'
import { EmptyState, Spinner } from '../components/ui'

export default function TeamsPage() {
    const { user } = useAuth()
    const { teams, loading, fetchTeams, createTeam, updateTeam, deleteTeam } = useTeams()

    const [showModal, setShowModal] = useState(false)
    const [editTarget, setEditTarget] = useState(null)   // Team object when editing
    const [isSubmitting, setIsSubmitting] = useState(false)

    useEffect(() => { fetchTeams() }, [fetchTeams])


    // model for create and update

    function openCreate() { setEditTarget(null); setShowModal(true) }
    function openEdit(team) { setEditTarget(team); setShowModal(true) }
    function closeModal() { setShowModal(false); setEditTarget(null) }

    const handleSubmit = useCallback(async (payload) => {
        setIsSubmitting(true)
        try {
            if (editTarget) {
                await updateTeam(editTarget.id, payload)
            } else {
                await createTeam(payload)
            }
            closeModal()
        } catch (err) {
            const msg = err?.response?.data?.name?.[0] ?? err?.response?.data?.detail ?? 'An error occurred'
            toast.error(msg)
        } finally {
            setIsSubmitting(false)
        }
    }, [editTarget, createTeam, updateTeam])

    // to delte the tems
    const handleDelete = useCallback(async (id) => {
        if (!window.confirm('Delete this team and all its tasks?')) return
        try {
            await deleteTeam(id)
        } catch {
            toast.error('Failed to delete team')
        }
    }, [deleteTeam])


    return (
        <div className="max-w-5xl mx-auto animate-slide-up">
            {/* Page header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-surface-900 tracking-tight">Teams</h1>
                    <p className="text-sm text-surface-500 mt-1">Manage your teams and members.</p>
                </div>
                <button onClick={openCreate} className="btn-primary flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                    New Team
                </button>
            </div>

            {/* Content */}
            {loading ? (
                <div className="flex justify-center py-20"><Spinner /></div>
            ) : teams.length === 0 ? (
                <EmptyState
                    icon={
                        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-5-3.87M9 20H4v-2a4 4 0 015-3.87m6-4.13a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                    }
                    title="No teams yet"
                    description="Create your first team to start collaborating."
                    action={
                        <button onClick={openCreate} className="btn-primary">Create Team</button>
                    }
                />
            ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {teams.map((team) => (
                        <TeamCard
                            key={team.id}
                            team={team}
                            currentUserId={user?.id}
                            onEdit={openEdit}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            )}

            {/* Create / Edit modal */}
            <Modal
                isOpen={showModal}
                onClose={closeModal}
                title={editTarget ? 'Edit Team' : 'Create Team'}
            >
                <TeamForm
                    key={editTarget?.id ?? 'new'}
                    initial={editTarget ?? {}}
                    onSubmit={handleSubmit}
                    onCancel={closeModal}
                    isLoading={isSubmitting}
                />
            </Modal>
        </div>
    )
}
