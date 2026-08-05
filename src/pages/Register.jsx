import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'

export default function Register() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [alert, setAlert] = useState(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setAlert(null)

    if (!email || !password || !confirmPassword) {
      setAlert({ type: 'error', message: 'Completa todos los campos.' })
      return
    }

    if (password.length < 6) {
      setAlert({
        type: 'error',
        message: 'La contraseña debe tener al menos 6 caracteres.',
      })
      return
    }

    if (password !== confirmPassword) {
      setAlert({ type: 'error', message: 'Las contraseñas no coinciden.' })
      return
    }

    setLoading(true)

    // Crea el usuario en Supabase Auth
    const { error } = await supabase.auth.signUp({ email, password })

    setLoading(false)

    if (error) {
      setAlert({ type: 'error', message: 'No se pudo registrar: ' + error.message })
      return
    }

    setAlert({
      type: 'success',
      message:
        'Cuenta creada. Revisa tu correo para confirmar tu cuenta antes de iniciar sesión.',
    })

    setTimeout(() => navigate('/login'), 2500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-forest-50">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-forest-900/5 p-8 sm:p-10">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-forest-900">
          Crea tu cuenta
        </h1>
        <p className="mt-1 text-sm text-gray-500 mb-8">
          Empieza a controlar tus gastos personales hoy mismo.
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
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 6 caracteres"
              className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm
                         focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-forest-900 mb-1.5">
              Confirmar contraseña
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repite tu contraseña"
              className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm
                         focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-forest-900 text-white font-semibold text-sm py-3
                       hover:bg-forest-700 transition-colors disabled:opacity-60"
          >
            {loading ? 'Creando cuenta...' : 'Crear cuenta'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          ¿Ya tienes una cuenta?{' '}
          <Link
            to="/login"
            className="font-semibold text-forest-600 hover:text-forest-700 hover:underline"
          >
            Inicia sesión aquí
          </Link>
        </p>
      </div>
    </div>
  )
}
