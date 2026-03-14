import { useState } from 'react'
import { FormActions } from '../ui'

export default function AddMemberForm({ teamId, onSubmit, onCancel, isLoading }) {
    const [form, setForm] = useState({ user: '', role: 'member' })
    const [errors, setErrors] = useState({})

    function handleChange(e) {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
    }

    async function handleSubmit(e) {
        e.preventDefault()
        if (!form.user) { setErrors({ user: 'User ID is required' }); return }
        if (isNaN(Number(form.user))) { setErrors({ user: 'Must be a valid user ID' }); return }

        await onSubmit({ team: teamId, user: Number(form.user), role: form.role })
    }

    return (
        <form onSubmit={handleSubmit} noValidate>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1.5">
                        User ID <span className="text-red-400">*</span>
                    </label>
                    <input
                        type="number"
                        name="user"
                        value={form.user}
                        onChange={handleChange}
                        placeholder="Enter user ID (e.g. 2)"
                        className={`input-field ${errors.user ? 'border-red-400 focus:ring-red-400' : ''}`}
                        autoFocus
                    />
                    {errors.user && <p className="mt-1 text-xs text-red-500">{errors.user}</p>}
                    <p className="mt-1.5 text-xs text-surface-400">
                        Enter the numeric ID of the user you want to add.
                    </p>
                </div>

                <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1.5">Role</label>
                    <select name="role" value={form.role} onChange={handleChange} className="input-field">
                        <option value="member">Member</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>
            </div>

            <FormActions onCancel={onCancel} isLoading={isLoading} submitLabel="Add Member" />
        </form>
    )
}
