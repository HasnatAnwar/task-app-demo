import AuthLayout   from '../components/auth/AuthLayout'
import RegisterForm from '../components/auth/RegisterForm'

// authentication pages have background and forms 

export default function RegisterPage() {
  return (
    <AuthLayout
      title="Create an account"
      subtitle="Get started with TeamFlow today"
    >
      <RegisterForm />
    </AuthLayout>
  )
}
