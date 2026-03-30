import React, { useEffect, useMemo, useState } from 'react'


const API_URL = import.meta.env.VITE_API_URL_COIN
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
    Filler,
    TimeScale,
} from 'chart.js'
import 'chartjs-adapter-date-fns'
import { Line } from 'react-chartjs-2'
import Spinner from './Spinner'

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
    Filler,
    TimeScale
)

const PriceChart = ({ coinId }) => {
    const [chartData, setChartData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [days, setDays] = useState(7)

    useEffect(() => {
        const fetchChartData = async () => {
            setLoading(true)
            setError(null)

            try {
                const res = await fetch(
                    `${API_URL}/${coinId}/market_chart?vs_currency=usd&days=${days}`
                )

                if (!res.ok) {
                    throw new Error(`Failed to fetch chart data: ${res.status}`)
                }

                const data = await res.json()
                setChartData(data.prices || [])
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        if (coinId) {
            fetchChartData()
        }
    }, [coinId, days])

    const isPositive = useMemo(() => {
        if (chartData.length < 2) return true
        const firstPrice = chartData[0][1]
        const lastPrice = chartData[chartData.length - 1][1]
        return lastPrice >= firstPrice
    }, [chartData])

    const data = useMemo(() => {
        return {
            datasets: [
                {
                    label: 'Price (USD)',
                    data: chartData.map(([timestamp, price]) => ({
                        x: timestamp,
                        y: price,
                    })),
                    borderColor: isPositive ? '#16c784' : '#ea3943',
                    backgroundColor: isPositive
                        ? 'rgba(22, 199, 132, 0.12)'
                        : 'rgba(234, 57, 67, 0.12)',
                    fill: true,
                    tension: 0.2,
                    pointRadius: 0,
                    borderWidth: 2,
                },
            ],
        }
    }, [chartData, isPositive])

    const options = useMemo(() => {
        return {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index',
            },
            plugins: {
                legend: {
                    display: false,
                },
                tooltip: {
                    callbacks: {
                        label: (context) => `$${context.parsed.y.toLocaleString()}`,
                    },
                },
            },
            scales: {
                x: {
                    type: 'time',
                    time: {
                        unit: days === 1 ? 'hour' : 'day',
                    },
                    grid: {
                        display: false,
                    },
                    ticks: {
                        color: '#9ca3af',
                    },
                },
                y: {
                    grid: {
                        color: 'rgba(255,255,255,0.08)',
                    },
                    ticks: {
                        color: '#9ca3af',
                        callback: (value) => `$${value.toLocaleString()}`,
                    },
                },
            },
        }
    }, [days])

    if (loading) return <Spinner />
    if (error) return <p>{ error }</p>

    return (
        <div className="chart-wrapper">
            <div className="chart-top">
                <h3>Price Chart</h3>

                <div className="chart-buttons">
                    <button onClick={ () => setDays(1) } className={ days === 1 ? 'active' : '' }>
                        24H
                    </button>
                    <button onClick={ () => setDays(7) } className={ days === 7 ? 'active' : '' }>
                        7D
                    </button>
                    <button onClick={ () => setDays(30) } className={ days === 30 ? 'active' : '' }>
                        30D
                    </button>
                    <button onClick={ () => setDays(90) } className={ days === 90 ? 'active' : '' }>
                        90D
                    </button>
                </div>
            </div>

            <div style={ { height: '400px' } }>
                <Line data={ data } options={ options } />
            </div>
        </div>
    )
}

export default PriceChart