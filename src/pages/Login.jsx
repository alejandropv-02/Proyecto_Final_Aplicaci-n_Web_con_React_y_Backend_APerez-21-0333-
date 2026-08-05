import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { supabase } from '../supabaseClient'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [alert, setAlert] = useState(null) // { type: 'error' | 'success', message }
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setAlert(null)

    if (!email || !password) {
      setAlert({ type: 'error', message: 'Completa correo y contraseña.' })
      return
    }

    setLoading(true)

    // Autenticación real contra Supabase
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    setLoading(false)

    if (error) {
      setAlert({
        type: 'error',
        message: 'Credenciales incorrectas. Verifica tu correo y contraseña.',
      })
      return
    }

    setAlert({ type: 'success', message: '¡Bienvenido de nuevo!' })
    const redirectTo = location.state?.from?.pathname || '/dashboard'
    navigate(redirectTo, { replace: true })
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-forest-50">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl shadow-forest-900/5 overflow-hidden grid lg:grid-cols-2">
        {/* Panel de marca (solo desktop) */}
        <div className="hidden lg:flex flex-col justify-between bg-forest-900 text-white p-10">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-gold-500 flex items-center justify-center font-display font-bold text-forest-900">
              $
            </span>
            <span className="font-display font-semibold text-lg tracking-tight">
              Gestor de Finanzas
            </span>
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold leading-tight mb-3">
              Cada gasto,
              <br />
              bajo control.
            </h2>
            <p className="text-forest-100/80 text-sm max-w-xs">
              Registra, clasifica y visualiza tus gastos personales desde un
              solo lugar.
            </p>
          </div>
          <p className="text-xs text-forest-100/50">
            © 2026 Gestor de Finanzas
          </p>
        </div>

        {/* Formulario */}
        <div className="p-8 sm:p-12 flex flex-col justify-center">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-forest-900">
            ¡Gestor de Finanzas!
          </h1>
          <p className="mt-1 text-sm text-gray-500 mb-8">
            Ingresa a tu cuenta para continuar administrando tus gastos.
          </p>

          {alert && (
            <div
              className={`mb-5 rounded-xl px-4 py-3 text-sm font-medium ${
                alert.type === 'error'
                  ? 'bg-red-50 text-red-700'
                  : 'bg-green-50 text-green-700'
              }`}
              role="alert"
            >
              {alert.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-forest-900 mb-1.5">
                Correo electrónico
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tucorreo@ejemplo.com"
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm
                           focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-forest-900 mb-1.5">
                Contraseña
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-gray-200 pl-4 pr-11 py-2.5 text-sm
                             focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-gray-400 hover:text-forest-600"
                >
                  {showPassword ? 'Ocultar' : 'Mostrar'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-forest-900 text-white font-semibold text-sm py-3
                         hover:bg-forest-700 transition-colors disabled:opacity-60"
            >
              {loading ? 'Ingresando...' : 'Iniciar sesión'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            ¿No tienes una cuenta?{' '}
            <Link
              to="/registro"
              className="font-semibold text-forest-600 hover:text-forest-700 hover:underline"
            >
              Regístrate aquí
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
