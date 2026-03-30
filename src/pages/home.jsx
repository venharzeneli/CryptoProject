import CoinCard from '../components/CoinCard'
import LimitSelector from '../components/LimitSelector'
import FilteredInput from '../components/FilteredInput'
import SortSelector from '../components/SortSelector'
import Spinner from '../components/Spinner'

const HomePage = ({
    coins,
    filter,
    setFilter,
    limit,
    setLimit,
    sort,
    setSort,
    loading,
    error
}) => {
    if (loading) {
        return (
            <div className="spinner-fullscreen">
                <Spinner />
            </div>
        )
    }

    if (error) {
        return <div className="error">{ error }</div>
    }

    const filteredCoins = coins.filter((coin) => {
        return (
            coin.name.toLowerCase().includes(filter.toLowerCase()) ||
            coin.symbol.toLowerCase().includes(filter.toLowerCase())
        )
    })

    const sortedCoins = [...filteredCoins].sort((a, b) => {
        switch (sort) {
            case 'price-desc':
                return b.current_price - a.current_price

            case 'price-asc':
                return a.current_price - b.current_price

            case 'change-desc':
                return b.price_change_percentage_24h - a.price_change_percentage_24h

            case 'change-asc':
                return a.price_change_percentage_24h - b.price_change_percentage_24h

            default:
                return 0
        }
    })

    return (
        <div>
            <div className="top-controls">
                <FilteredInput filter={ filter } onFilterChange={ setFilter } />
                <LimitSelector limit={ limit } onLimitChange={ setLimit } />
                <SortSelector sort={ sort } onSortChange={ setSort } />
            </div>

            <main className="grid">
                { sortedCoins.length > 0 ? (
                    sortedCoins.map((coin) => (
                        <CoinCard key={ coin.id } coin={ coin } />
                    ))
                ) : (
                    <p>No matches found</p>
                ) }
            </main>
        </div>
    )
}

export default HomePage