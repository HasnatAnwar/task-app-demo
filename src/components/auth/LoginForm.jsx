import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'
import { Spinner } from '../ui'

export default function LoginForm() {
    const { login } = useAuth()

    const [form, setForm] = useState({ username: '', password: '' })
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
        if (!form.password) errs.password = 'Password is required'
        return errs
    }

    async function handleSubmit(e) {
        e.preventDefault()
        const errs = validate()
        if (Object.keys(errs).length) { setErrors(errs); return }

        setIsLoading(true)
        try {
            await login(form)
            toast.success('Welcome back!')
        } catch (err) {
            const detail = err?.response?.data?.detail || err?.response?.data?.non_field_errors?.[0]
            toast.error(detail ?? 'Invalid credentials')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Username */}
            <div>
                <label className="block text-sm font-medium text-surface-700 mb-1.5">
                    Username
                </label>
                <input
                    type="text"
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    placeholder="your_username"
                    className={`input-field ${errors.username ? 'border-red-400 focus:ring-red-400' : ''}`}
                    autoComplete="username"
                    autoFocus
                />
                {errors.username && (
                    <p className="mt-1 text-xs text-red-500">{errors.username}</p>
                )}
            </div>

            {/* Password */}
            <div>
                <label className="block text-sm font-medium text-surface-700 mb-1.5">
                    Password
                </label>
                <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className={`input-field ${errors.password ? 'border-red-400 focus:ring-red-400' : ''}`}
                    autoComplete="current-password"
                />
                {errors.password && (
                    <p className="mt-1 text-xs text-red-500">{errors.password}</p>
                )}
            </div>

            <button type="submit" disabled={isLoading} className="btn-primary w-full justify-center flex items-center gap-2 mt-2">
                {isLoading ? <><Spinner size="sm" /> Signing in…</> : 'Sign in'}
            </button>

            <p className="text-center text-sm text-surface-500 mt-4">
                Don&apos;t have an account?{' '}
                <Link to="/register" className="text-brand-600 hover:underline font-medium">
                    Register
                </Link>
            </p>
        </form>
    )
}
