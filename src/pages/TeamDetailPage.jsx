import { useEffect, useState, useCallback } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../utils/api'
import { useAuth } from '../context/AuthContext'
import { useMembers, useTasks } from '../hooks/useData'
import MemberList from '../components/members/MemberList'
import AddMemberForm from '../components/members/AddMemberForm'
import TaskCard from '../components/tasks/TaskCard'
import TaskForm from '../components/tasks/TaskForm'
import Modal from '../components/ui/Modal'
import { Spinner, EmptyState } from '../components/ui'

export default function TeamDetailPage() {
    const { teamId } = useParams()
    const navigate = useNavigate()
    const { user } = useAuth()

    const [team, setTeam] = useState(null)
    const [teamLoading, setTeamLoading] = useState(true)

    const { members, loading: membersLoading, fetchMembers, addMember, removeMember } = useMembers()
    const { tasks, loading: tasksLoading, fetchTasks, createTask, updateTask, deleteTask } = useTasks()

    // Modal state
    const [showAddMember, setShowAddMember] = useState(false)
    const [showTaskModal, setShowTaskModal] = useState(false)
    const [editTask, setEditTask] = useState(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    // Load team detail
    useEffect(() => {
        async function load() {
            try {
                const { data } = await api.get(`/teams/${teamId}/`)
                setTeam(data)
            } catch {
                toast.error('Team not found')
                navigate('/teams')
            } finally {
                setTeamLoading(false)
            }
        }
        load()
    }, [teamId, navigate])

    useEffect(() => {
        fetchMembers(Number(teamId))
        fetchTasks({ team: teamId })
    }, [teamId, fetchMembers, fetchTasks])

    const isOwner = team?.created_by === user?.id


    // to add teh member in the team
    const handleAddMember = useCallback(async (payload) => {
        setIsSubmitting(true)

        try {
            await addMember(teamId, payload)
            setShowAddMember(false)
        } catch (err) {
            toast.error(err?.response?.data?.detail ?? "Could not add member")
        } finally {
            setIsSubmitting(false)
        }

    }, [addMember, teamId])

    // to remove the member
    const handleRemoveMember = useCallback(async (id) => {
        if (!window.confirm("Remove this member?")) return

        try {
            await removeMember(teamId, id)
        } catch {
            toast.error("Failed to remove member")
        }

    }, [removeMember, teamId])


    // for for the update and create task 
    function openCreateTask() { setEditTask(null); setShowTaskModal(true) }
    function openEditTask(task) { setEditTask(task); setShowTaskModal(true) }
    function closeTaskModal() { setShowTaskModal(false); setEditTask(null) }

    const handleTaskSubmit = useCallback(async (payload) => {
        setIsSubmitting(true)
        try {
            if (editTask) await updateTask(editTask.id, payload)
            else await createTask(payload)
            closeTaskModal()
        } catch (err) {
            toast.error(err?.response?.data?.detail ?? 'Failed to save task')
        } finally {
            setIsSubmitting(false)
        }
    }, [editTask, createTask, updateTask])

    // delete the task function
    const handleDeleteTask = useCallback(async (id) => {
        if (!window.confirm('Delete this task?')) return
        try { await deleteTask(id) }
        catch { toast.error('Failed to delete task') }
    }, [deleteTask])


    if (teamLoading) return <div className="flex justify-center py-20"><Spinner /></div>
    if (!team) return null

    return (
        <div className="max-w-5xl mx-auto animate-slide-up space-y-8">
            {/* Header */}
            <div>
                <Link to="/teams" className="text-sm text-surface-400 hover:text-brand-600 transition-colors">
                    ← Back to teams
                </Link>
                <h1 className="text-2xl font-bold text-surface-900 tracking-tight mt-2">{team.name}</h1>
                {team.description && (
                    <p className="text-sm text-surface-500 mt-1">{team.description}</p>
                )}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Members panel */}
                <div className="lg:col-span-1">
                    <div className="card p-5">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="font-semibold text-surface-900 text-sm">Members ({members.length})</h2>
                            {isOwner && (
                                <button
                                    onClick={() => setShowAddMember(true)}
                                    className="text-xs btn-primary px-3 py-1.5"
                                >
                                    + Add
                                </button>
                            )}
                        </div>
                        {membersLoading
                            ? <div className="flex justify-center py-6"><Spinner /></div>
                            : <MemberList members={members} onRemove={handleRemoveMember} canManage={isOwner} />
                        }
                    </div>
                </div>

                {/* Tasks panel */}
                <div className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="font-semibold text-surface-900">Tasks ({tasks.length})</h2>
                        <button onClick={openCreateTask} className="btn-primary flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                            </svg>
                            New Task
                        </button>
                    </div>

                    {tasksLoading ? (
                        <div className="flex justify-center py-10"><Spinner /></div>
                    ) : tasks.length === 0 ? (
                        <EmptyState
                            icon={
                                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 012-2h2a2 2 0 012 2M9 5h6" />
                                </svg>
                            }
                            title="No tasks yet"
                            description="Create the first task for this team."
                            action={<button onClick={openCreateTask} className="btn-primary">Create Task</button>}
                        />
                    ) : (
                        <div className="space-y-3">
                            {tasks.map((task) => (
                                <TaskCard
                                    key={task.id}
                                    task={task}
                                    onEdit={openEditTask}
                                    onDelete={handleDeleteTask}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Add member modal */}
            <Modal isOpen={showAddMember} onClose={() => setShowAddMember(false)} title="Add Member" size="sm">
                <AddMemberForm
                    teamId={Number(teamId)}
                    onSubmit={handleAddMember}
                    onCancel={() => setShowAddMember(false)}
                    isLoading={isSubmitting}
                />
            </Modal>

            {/* Task modal */}
            <Modal
                isOpen={showTaskModal}
                onClose={closeTaskModal}
                title={editTask ? 'Edit Task' : 'Create Task'}
                size="lg"
            >
                <TaskForm
                    key={editTask?.id ?? 'new-task'}
                    initial={editTask ? { ...editTask, team: team.id } : { team: team.id }}
                    teams={[team]}
                    onSubmit={handleTaskSubmit}
                    onCancel={closeTaskModal}
                    isLoading={isSubmitting}
                />
            </Modal>
        </div>
    )
}
