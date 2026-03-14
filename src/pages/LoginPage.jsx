import AuthLayout from '../components/auth/AuthLayout'
import LoginForm  from '../components/auth/LoginForm'

// authentication pages have background and forms 

export default function LoginPage() {
  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your TeamFlow account"
    >
      <LoginForm />
    </AuthLayout>
  )
}
