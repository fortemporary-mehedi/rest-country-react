import { useState } from 'react'
import EuCountries from './components/Europe'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <EuCountries></EuCountries>
    </>
  )
}

export default App
