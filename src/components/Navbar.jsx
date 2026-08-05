import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, signOut } = useAuth()

  return (
    <header className="bg-forest-900 text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-gold-500 flex items-center justify-center font-display font-bold text-forest-900">
            $
          </span>
          <span className="font-display font-semibold text-lg tracking-tight">
            Gestor de Finanzas
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden sm:inline text-sm text-forest-100/80">
            {user?.email}
          </span>
          <button
            onClick={signOut}
            className="text-sm font-medium bg-forest-700 hover:bg-forest-600 rounded-lg px-3 py-1.5 transition"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </header>
  )
}
