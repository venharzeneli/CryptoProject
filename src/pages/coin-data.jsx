import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Spinner from '../components/Spinner'
const API_URL = import.meta.env.VITE_API_URL_COIN
import { FaArrowLeft } from "react-icons/fa";
import PriceChart from '../components/PriceChart';
const CoinDataPage = () => {
    const { id } = useParams()

    const [coin, setCoin] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchCoin = async () => {
            try {
                const res = await fetch(`${API_URL}/${id}`)

                if (!res.ok) throw new Error('Failed to fetch. Try again later.')

                const data = await res.json()
                setCoin(data)
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }

        fetchCoin()
    }, [id])

    const cleanDescription = coin?.description?.en
        ?.replace(/<[^>]+>/g, '')
        ?.trim()

    const shortDescription = cleanDescription
        ? cleanDescription.split('.').slice(0, 2).join('.') + '.'
        : 'No description available.'

    const homepageLink = coin?.links?.homepage?.[0]

    const priceChange = coin?.market_data?.price_change_percentage_24h ?? 0

    return (
        <div className="coin-details-page">
            <div className="coin-details-container">
                <Link to="/" className="back-button">

                    <span> <FaArrowLeft style={ { marginRight: '20px' } } />
                        Back to Home
                    </span>
                </Link>

                { loading && <Spinner /> }
                { error && <div className="coin-error">{ error }</div> }

                { !loading && !error && coin && (
                    <div className="coin-details-card">
                        <div className="coin-details-header">
                            <div className="coin-title-wrap">
                                <img
                                    src={ coin.image.large }
                                    alt={ coin.name }
                                    className="coin-details-image"
                                />

                                <div>
                                    <h1 className="coin-details-title">
                                        { coin.name }
                                    </h1>
                                    <p className="coin-details-symbol">
                                        { coin.symbol.toUpperCase() }
                                    </p>
                                </div>
                            </div>

                            { homepageLink && (
                                <a
                                    href={ homepageLink }
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="official-site-btn"
                                >

                                    <span>Official Website</span>
                                </a>
                            ) }
                        </div>

                        <p className="coin-description">
                            { shortDescription }
                        </p>

                        <div className="coin-stats-grid">
                            <div className="stat-card">
                                <div className="stat-label">

                                    <span>Current Price</span>
                                </div>
                                <p className="stat-value">
                                    ${ coin.market_data.current_price.usd.toLocaleString() }
                                </p>
                            </div>

                            <div className="stat-card">
                                <div className="stat-label">

                                    <span>Market Cap</span>
                                </div>
                                <p className="stat-value">
                                    ${ coin.market_data.market_cap.usd.toLocaleString() }
                                </p>
                            </div>

                            <div className="stat-card">
                                <div className="stat-label">

                                    <span>Market Cap Rank</span>
                                </div>
                                <p className="stat-value">
                                    #{ coin.market_cap_rank }
                                </p>
                            </div>

                            <div className="stat-card">
                                <div className="stat-label">

                                    <span>Genesis Date</span>
                                </div>
                                <p className="stat-value">
                                    { coin.genesis_date
                                        ? new Date(coin.genesis_date).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })
                                        : 'Unknown' }
                                </p>
                            </div>
                        </div>

                        <div className="coin-extra-info">
                            <p className="extra-info-text">
                                <strong>24h High:</strong>{ ' ' }
                                ${ coin.market_data.high_24h.usd.toLocaleString() }
                            </p>

                            <p className="extra-info-text">
                                <strong>24h Low:</strong>{ ' ' }
                                ${ coin.market_data.low_24h.usd.toLocaleString() }
                            </p>

                            <p className="extra-info-text">
                                <strong>24h Change:</strong>{ ' ' }
                                <span className={ priceChange >= 0 ? 'positive' : 'negative' }>
                                    { priceChange >= 0 ? '+' : '' }
                                    { priceChange.toFixed(2) }%
                                </span>
                            </p>
                        </div>

                        { coin.categories?.length > 0 && (
                            <div className="categories-box">
                                <p className="categories-title">
                                    <span>Categories</span>
                                </p>

                                <div className="categories-list">
                                    { coin.categories.slice(0, 5).map((category, index) => (
                                        <span key={ index } className="category-badge">
                                            { category }
                                        </span>
                                    )) }
                                </div>
                            </div>
                        ) }
                        <PriceChart coinId={ coin.id } />

                    </div>
                ) }
            </div>
        </div>
    )
}

export default CoinDataPage