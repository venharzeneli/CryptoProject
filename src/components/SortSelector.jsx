import React from 'react'

const SortSelector = ({ sort, onSortChange }) => {
    return (
        <div className="controls">
            <label htmlFor="sort">Sort:</label>

            <select
                id="sort"
                value={ sort }
                onChange={ (e) => onSortChange(e.target.value) }
            >
                <option value="price-desc">Price High → Low</option>
                <option value="price-asc">Price Low → High</option>
                <option value="change-desc">24h Change High → Low</option>
                <option value="change-asc">24h Change Low → High</option>
            </select>
        </div>
    )
}

export default SortSelector