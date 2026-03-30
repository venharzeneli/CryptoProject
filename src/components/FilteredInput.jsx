import React from 'react'

const FilteredInput = ({ filter, onFilterChange }) => {
    return (
        <div className="filter">
            <input type="text" value={ filter } placeholder='Search with the name or symbol of the coin' onChange={ (e) => onFilterChange(e.target.value) } />
        </div>
    )
}

export default FilteredInput