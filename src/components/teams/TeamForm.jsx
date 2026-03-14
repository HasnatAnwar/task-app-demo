import { useState, useEffect } from 'react'
import { FormActions } from '../ui'


export default function TeamForm({ initial = {}, onSubmit, onCancel, isLoading }) {
    const [form, setForm] = useState({ name: '', description: '', ...initial })
    const [errors, setErrors] = useState({})

    // Re-hydrate when `initial` changes (switching between create / edit)
    useEffect(() => {
        setForm({ name: '', description: '', ...initial })
        setErrors({})
    }, [initial])

    function handleChange(e) {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
    }

    async function handleSubmit(e) {
        e.preventDefault()
        if (!form.name.trim()) {
            setErrors({ name: 'Team name is required' })
            return
        }
        await onSubmit(form)
    }

    return (
        <form onSubmit={handleSubmit} noValidate>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1.5">
                        Team Name <span className="text-red-400">*</span>
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="e.g. Frontend Team"
                        className={`input-field ${errors.name ? 'border-red-400 focus:ring-red-400' : ''}`}
                        autoFocus
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1.5">
                        Description
                    </label>
                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        rows={3}
                        placeholder="What does this team work on?"
                        className="input-field resize-none"
                    />
                </div>
            </div>

            <FormActions
                onCancel={onCancel}
                isLoading={isLoading}
                submitLabel={initial.name ? 'Update Team' : 'Create Team'}
            />
        </form>
    )
}
