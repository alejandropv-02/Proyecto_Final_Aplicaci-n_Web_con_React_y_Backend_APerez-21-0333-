import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import ExpenseForm from '../components/ExpenseForm'
import ExpenseList from '../components/ExpenseList'

export default function Dashboard() {
  const { user } = useAuth()
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return

    async function fetchExpenses() {
      setLoading(true)
      // Gracias a RLS, esta consulta solo devuelve los gastos del usuario actual
      const { data, error } = await supabase
        .from('expenses')
        .select('*')
        .order('expense_date', { ascending: false })

      if (!error) {
        setExpenses(data)
      }
      setLoading(false)
    }

    fetchExpenses()
  }, [user])

  function handleExpenseAdded(newExpense) {
    setExpenses((prev) => [newExpense, ...prev])
  }

  function handleExpenseDeleted(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id))
  }

  return (
    <div className="min-h-screen bg-forest-50">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-2 gap-6 items-start">
        <ExpenseForm onExpenseAdded={handleExpenseAdded} />
        <ExpenseList
          expenses={expenses}
          onExpenseDeleted={handleExpenseDeleted}
          loading={loading}
        />
      </main>
    </div>
  )
}
