import React, { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router'
import HomePage from './pages/home'
import NotFoundPage from './pages/not-found'
import AboutPage from './pages/about'
import Header from './components/Header'
import CoinDataPage from './pages/coin-data'

const API_URL = import.meta.env.VITE_API_URL

const App = () => {
  const [coins, setCoins] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [limit, setLimit] = useState(10)
  const [filter, setFilter] = useState('')
  const [sort, setSort] = useState('price-desc')

  useEffect(() => {
    const fetchCoins = async () => {
      setLoading(true)
      setError(null)

      try {
        const res = await fetch(
          `${API_URL}&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`
        )

        if (!res.ok) {
          throw new Error(`Failed to fetch data: ${res.status}`)
        }

        const data = await res.json()
        setCoins(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchCoins()
  }, [limit])



  return (
    <>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              coins={ coins }
              filter={ filter }
              setFilter={ setFilter }
              limit={ limit }
              setLimit={ setLimit }
              sort={ sort }
              setSort={ setSort }
              loading={ loading }
              error={ error }
            />
          }
        />
        <Route
          path='/about'
          element={ <AboutPage /> }
        />
        <Route
          path='/coin/:id'
          element={ <CoinDataPage /> }
        />
        <Route
          path='*'
          element={ <NotFoundPage /> }
        />
      </Routes>
    </>
  )
}

export default App
