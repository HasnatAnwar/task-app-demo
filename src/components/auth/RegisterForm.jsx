import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'
import { Spinner } from '../ui'

export default function RegisterForm() {
    const { register } = useAuth()

    const [form, setForm] = useState({ username: '', email: '', password: '' })
    const [errors, setErrors] = useState({})
    const [isLoading, setIsLoading] = useState(false)

    function handleChange(e) {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
    }

    function validate() {
        const errs = {}
        if (!form.username.trim()) errs.username = 'Username is required'
        if (!form.email.trim()) errs.email = 'Email is required'
        else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email'
        if (!form.password) errs.password = 'Password is required'
        else if (form.password.length < 8) errs.password = 'Password must be at least 8 characters'
        return errs
    }

    async function handleSubmit(e) {
        e.preventDefault()
        const errs = validate()
        if (Object.keys(errs).length) { setErrors(errs); return }

        setIsLoading(true)
        try {
            await register(form)
            toast.success('Account created! Welcome aboard 🎉')
        } catch (err) {
            // Surface Django field-level errors
            const data = err?.response?.data ?? {}
            const fieldErrors = {}
            for (const key of ['username', 'email', 'password']) {
                if (data[key]) fieldErrors[key] = Array.isArray(data[key]) ? data[key][0] : data[key]
            }
            if (Object.keys(fieldErrors).length) setErrors(fieldErrors)
            else toast.error(data?.detail ?? 'Registration failed. Please try again.')
        } finally {
            setIsLoading(false)
        }
    }

    const fields = [
        { name: 'username', label: 'Username', type: 'text', placeholder: 'your_username', autoComplete: 'username' },
        { name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com', autoComplete: 'email' },
        { name: 'password', label: 'Password', type: 'password', placeholder: '••••••••', autoComplete: 'new-password' },
    ]

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {fields.map(({ name, label, type, placeholder, autoComplete }) => (
                <div key={name}>
                    <label className="block text-sm font-medium text-surface-700 mb-1.5">
                        {label}
                    </label>
                    <input
                        type={type}
                        name={name}
                        value={form[name]}
                        onChange={handleChange}
                        placeholder={placeholder}
                        autoComplete={autoComplete}
                        className={`input-field ${errors[name] ? 'border-red-400 focus:ring-red-400' : ''}`}
                    />
                    {errors[name] && (
                        <p className="mt-1 text-xs text-red-500">{errors[name]}</p>
                    )}
                </div>
            ))}

            <button type="submit" disabled={isLoading} className="btn-primary w-full justify-center flex items-center gap-2 mt-2">
                {isLoading ? <><Spinner size="sm" /> Creating account…</> : 'Create account'}
            </button>

            <p className="text-center text-sm text-surface-500 mt-4">
                Already have an account?{' '}
                <Link to="/login" className="text-brand-600 hover:underline font-medium">
                    Sign in
                </Link>
            </p>
        </form>
    )
}
