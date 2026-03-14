import { useEffect, useState, useMemo, useCallback } from 'react'
import toast from 'react-hot-toast'
import { useTeams, useTasks } from '../hooks/useData'
import TaskCard from '../components/tasks/TaskCard'
import TaskForm from '../components/tasks/TaskForm'
import TaskFilters from '../components/tasks/TaskFilters'
import Modal from '../components/ui/Modal'
import { EmptyState, Spinner } from '../components/ui'

export default function TasksPage() {
  
  // get the teams
  const { teams, fetchTeams } = useTeams()
  // get the task 
  const { tasks, loading, fetchTasks, createTask, updateTask, deleteTask } = useTasks()

  // basic variables
  const [showModal, setShowModal] = useState(false)
  const [editTask, setEditTask] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Filter state
  const [search, setSearch] = useState('')
  const [teamFilter, setTeamFilter] = useState('')
  const [assigneeFilter, setAssigneeFilter] = useState('')

  // Initial data load
  useEffect(() => {
    fetchTeams()
    fetchTasks()
  }, [fetchTeams, fetchTasks])

  // Re-fetch when backend filters change 
  // for filters usage
  useEffect(() => {
    const params = {}
    if (teamFilter) params.team = teamFilter
    if (assigneeFilter) params.assigned_to = assigneeFilter
    fetchTasks(params)
  }, [teamFilter, assigneeFilter, fetchTasks])

  // Client-side search filter (on top of backend filters)
  const filtered = useMemo(() => {
    if (!search.trim()) return tasks
    const q = search.toLowerCase()
    return tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        (t.description ?? '').toLowerCase().includes(q),
    )
  }, [tasks, search])



  // we are using the modle for update and create new task 

  function openCreate() { setEditTask(null); setShowModal(true) }
  function openEdit(task) { setEditTask(task); setShowModal(true) }
  function closeModal() { setShowModal(false); setEditTask(null) }

  // on submit it will create and update 
  const handleSubmit = useCallback(async (payload) => {
    setIsSubmitting(true)
    try {
      if (editTask) await updateTask(editTask.id, payload)
      else await createTask(payload)
      closeModal()
    } catch (err) {
      toast.error(err?.response?.data?.detail ?? 'Failed to save task')
    } finally {
      setIsSubmitting(false)
    }
  }, [editTask, createTask, updateTask])

  // for deleting the task 
  const handleDelete = useCallback(async (id) => {
    if (!window.confirm('Delete this task?')) return
    try { await deleteTask(id) }
    catch { toast.error('Failed to delete task') }
  }, [deleteTask])



  return (
    <div className="max-w-5xl mx-auto animate-slide-up">
      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 tracking-tight">Tasks</h1>
          <p className="text-sm text-surface-500 mt-1">
            {loading ? 'Loading…' : `${filtered.length} task${filtered.length !== 1 ? 's' : ''}`}
          </p>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          New Task
        </button>
      </div>

      {/* Filters */}
      <div className="mb-5">
        <TaskFilters
          search={search} onSearch={setSearch}
          teamFilter={teamFilter} onTeamFilter={setTeamFilter}
          assigneeFilter={assigneeFilter} onAssigneeFilter={setAssigneeFilter}
          teams={teams}
        />
      </div>

      {/* List */}
      {loading ? (
        <div className="flex justify-center py-20"><Spinner /></div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 012-2h2a2 2 0 012 2M9 5h6" />
            </svg>
          }
          title={search || teamFilter || assigneeFilter ? 'No matching tasks' : 'No tasks yet'}
          description={
            search || teamFilter || assigneeFilter
              ? 'Try adjusting your filters.'
              : 'Create your first task to get started.'
          }
          action={
            !search && !teamFilter && !assigneeFilter
              ? <button onClick={openCreate} className="btn-primary">Create Task</button>
              : null
          }
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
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
        title={editTask ? 'Edit Task' : 'Create Task'}
        size="lg"
      >
        <TaskForm
          key={editTask?.id ?? 'new-task'}
          initial={editTask ?? {}}
          teams={teams}
          onSubmit={handleSubmit}
          onCancel={closeModal}
          isLoading={isSubmitting}
        />
      </Modal>
    </div>
  )
}
