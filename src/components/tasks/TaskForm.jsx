import { useState, useEffect } from 'react'
import { FormActions } from '../ui'

const STATUS_OPTIONS = [
    { value: 'pending', label: 'Pending' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
]


export default function TaskForm({ initial = {}, teams = [], onSubmit, onCancel, isLoading }) {
    const [form, setForm] = useState({
        title: '',
        description: '',
        team: '',
        assigned_to: '',
        status: 'pending',
        due_date: '',
        ...initial,
        // Normalise FK fields to string for <select> / <input>
        team: initial.team ? String(initial.team) : '',
        assigned_to: initial.assigned_to ? String(initial.assigned_to) : '',
    })
    const [errors, setErrors] = useState({})

    useEffect(() => {
        setForm({
            title: '', description: '', team: '', assigned_to: '', status: 'pending', due_date: '',
            ...initial,
            team: initial.team ? String(initial.team) : '',
            assigned_to: initial.assigned_to ? String(initial.assigned_to) : '',
        })
        setErrors({})
    }, [initial])

    function handleChange(e) {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
    }

    function validate() {
        const errs = {}
        if (!form.title.trim()) errs.title = 'Title is required'
        if (!form.team) errs.team = 'Please select a team'
        return errs
    }

    async function handleSubmit(e) {
        e.preventDefault()
        const errs = validate()
        if (Object.keys(errs).length) { setErrors(errs); return }

        // Build payload — convert numeric strings back to numbers / null
        const payload = {
            title: form.title.trim(),
            description: form.description.trim(),
            team: Number(form.team),
            assigned_to: form.assigned_to ? Number(form.assigned_to) : null,
            status: form.status,
            due_date: form.due_date || null,
        }
        await onSubmit(payload)
    }

    return (
        <form onSubmit={handleSubmit} noValidate>
            <div className="space-y-4">
                {/* Title */}
                <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1.5">
                        Title <span className="text-red-400">*</span>
                    </label>
                    <input
                        type="text"
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        placeholder="e.g. Fix login bug"
                        className={`input-field ${errors.title ? 'border-red-400 focus:ring-red-400' : ''}`}
                        autoFocus
                    />
                    {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title}</p>}
                </div>

                {/* Description */}
                <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1.5">Description</label>
                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        rows={3}
                        placeholder="What needs to be done?"
                        className="input-field resize-none"
                    />
                </div>

                {/* Team + Status row */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-surface-700 mb-1.5">
                            Team <span className="text-red-400">*</span>
                        </label>
                        <select
                            name="team"
                            value={form.team}
                            onChange={handleChange}
                            className={`input-field ${errors.team ? 'border-red-400 focus:ring-red-400' : ''}`}
                        >
                            <option value="">Select team…</option>
                            {teams.map((t) => (
                                <option key={t.id} value={t.id}>{t.name}</option>
                            ))}
                        </select>
                        {errors.team && <p className="mt-1 text-xs text-red-500">{errors.team}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-surface-700 mb-1.5">Status</label>
                        <select name="status" value={form.status} onChange={handleChange} className="input-field">
                            {STATUS_OPTIONS.map((o) => (
                                <option key={o.value} value={o.value}>{o.label}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Assigned to + Due date row */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-surface-700 mb-1.5">Assign to (User ID)</label>
                        <input
                            type="number"
                            name="assigned_to"
                            value={form.assigned_to}
                            onChange={handleChange}
                            placeholder="e.g. 2"
                            className="input-field"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-surface-700 mb-1.5">Due Date</label>
                        <input
                            type="date"
                            name="due_date"
                            value={form.due_date}
                            onChange={handleChange}
                            className="input-field"
                        />
                    </div>
                </div>
            </div>

            <FormActions
                onCancel={onCancel}
                isLoading={isLoading}
                submitLabel={initial.title ? 'Update Task' : 'Create Task'}
            />
        </form>
    )
}
