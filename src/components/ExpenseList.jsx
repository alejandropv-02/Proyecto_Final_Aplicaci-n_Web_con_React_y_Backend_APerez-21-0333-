import { supabase } from '../supabaseClient'

const CATEGORY_COLORS = {
  Comida: 'bg-gold-500/15 text-gold-600',
  Transporte: 'bg-forest-100 text-forest-700',
  Vivienda: 'bg-blue-50 text-blue-600',
  Entretenimiento: 'bg-purple-50 text-purple-600',
  Salud: 'bg-red-50 text-red-600',
  Educación: 'bg-indigo-50 text-indigo-600',
  Otros: 'bg-gray-100 text-gray-600',
}

const currencyFormatter = new Intl.NumberFormat('es-DO', {
  style: 'currency',
  currency: 'DOP',
})

export default function ExpenseList({ expenses, onExpenseDeleted, loading }) {
  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0)

  async function handleDelete(id) {
    const { error } = await supabase.from('expenses').delete().eq('id', id)
    if (!error) {
      onExpenseDeleted(id)
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-semibold text-lg text-forest-900">
          Tus gastos
        </h2>
        <span className="text-sm font-semibold text-forest-900">
          Total: {currencyFormatter.format(total)}
        </span>
      </div>

      {loading && <p className="text-sm text-gray-500">Cargando gastos...</p>}

      {!loading && expenses.length === 0 && (
        <p className="text-sm text-gray-500">
          Todavía no has registrado ningún gasto. Agrega el primero arriba.
        </p>
      )}

      <ul className="divide-y divide-gray-100">
        {expenses.map((expense) => (
          <li
            key={expense.id}
            className="py-3 flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <p className="text-sm font-medium text-forest-900 truncate">
                {expense.description}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span
                  className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                    CATEGORY_COLORS[expense.category] || CATEGORY_COLORS.Otros
                  }`}
                >
                  {expense.category}
                </span>
                <span className="text-xs text-gray-400">
                  {new Date(expense.expense_date).toLocaleDateString('es-DO')}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              <span className="text-sm font-semibold text-forest-900">
                {currencyFormatter.format(expense.amount)}
              </span>
              <button
                onClick={() => handleDelete(expense.id)}
                aria-label="Eliminar gasto"
                className="text-gray-400 hover:text-red-600 transition"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
