import { useState } from 'react'
import { supabase } from '../supabaseClient'
import { useAuth } from '../context/AuthContext'

const CATEGORIES = [
  'Comida',
  'Transporte',
  'Vivienda',
  'Entretenimiento',
  'Salud',
  'Educación',
  'Otros',
]

export default function ExpenseForm({ onExpenseAdded }) {
  const { user } = useAuth()

  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0])
  const [expenseDate, setExpenseDate] = useState(
    new Date().toISOString().slice(0, 10)
  )
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!description.trim() || !amount) {
      setError('Completa la descripción y el monto.')
      return
    }

    setSaving(true)

    // Inserta el gasto asociado al usuario autenticado.
    // La política de RLS exige que user_id coincida con auth.uid().
    const { data, error: insertError } = await supabase
      .from('expenses')
      .insert({
        user_id: user.id,
        description: description.trim(),
        amount: Number(amount),
        category,
        expense_date: expenseDate,
      })
      .select()
      .single()

    setSaving(false)

    if (insertError) {
      setError('No se pudo guardar el gasto: ' + insertError.message)
      return
    }

    setDescription('')
    setAmount('')
    setCategory(CATEGORIES[0])
    onExpenseAdded(data)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6 space-y-4"
    >
      <h2 className="font-display font-semibold text-lg text-forest-900">
        Registrar nuevo gasto
      </h2>

      {error && (
        <div className="rounded-xl bg-red-50 text-red-700 text-sm px-4 py-2.5">
          {error}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-forest-900 mb-1.5">
            Descripción
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ej. Supermercado semanal"
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm
                       focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-forest-900 mb-1.5">
            Monto (RD$)
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm
                       focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-forest-900 mb-1.5">
            Categoría
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm bg-white
                       focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-forest-900 mb-1.5">
            Fecha
          </label>
          <input
            type="date"
            value={expenseDate}
            onChange={(e) => setExpenseDate(e.target.value)}
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm
                       focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="w-full rounded-xl bg-forest-900 text-white font-semibold text-sm py-2.5
                   hover:bg-forest-700 transition-colors disabled:opacity-60"
      >
        {saving ? 'Guardando...' : 'Agregar gasto'}
      </button>
    </form>
  )
}
