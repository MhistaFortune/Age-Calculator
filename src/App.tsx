import { useState } from 'react'
import './App.css'
import AgeForm from './components/AgeForm'
import AgeDisplay from './components/AgeDisplay'
import { calculateAge, type AgeResult } from './utils'

function App() {
  const [age, setAge] = useState<AgeResult>({
    years: null,
    months: null,
    days: null,
  })

  const handleCalculate = (day: number, month: number, year: number) => {
    const result = calculateAge(day, month, year)
    setAge(result)
  }

  return (
    <main className="app-container">
      <AgeForm onCalculate={handleCalculate} />
      <AgeDisplay {...age} />
    </main>
  )
}

export default App


