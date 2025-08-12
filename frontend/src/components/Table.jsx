import React, { useState, useMemo } from 'react';

/**
 * Reusable Table component for displaying tabular data
 * @param {Array} columns - Array of column objects with key, header, and render props
 * @param {Array} data - Array of data objects to display in the table
 * @param {boolean} sortable - Whether columns are sortable
 * @param {boolean} selectable - Whether rows are selectable
 * @param {function} onRowClick - Function to call when a row is clicked
 * @param {function} onSelectionChange - Function to call when selection changes
 * @param {string} emptyMessage - Message to display when there's no data
 * @param {string} className - Additional CSS classes
 */
const Table = ({
  columns = [],
  data = [],
  sortable = false,
  selectable = false,
  onRowClick,
  onSelectionChange,
  emptyMessage = 'No data available',
  className = '',
  ...props
}) => {
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: 'asc'
  });
  const [selectedRows, setSelectedRows] = useState([]);
  
  // Handle sort request
  const handleSort = (key) => {
    if (!sortable) return;
    
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    
    setSortConfig({ key, direction });
  };
  
  // Sort data if sortable and sort config is set
  const sortedData = useMemo(() => {
    if (!sortable || !sortConfig.key) {
      return data;
    }
    
    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      
      if (aValue === bValue) return 0;
      
      // Handle different data types
      if (typeof aValue === 'string') {
        const result = aValue.localeCompare(bValue);
        return sortConfig.direction === 'asc' ? result : -result;
      } else {
        const result = aValue < bValue ? -1 : 1;
        return sortConfig.direction === 'asc' ? result : -result;
      }
    });
  }, [data, sortable, sortConfig]);
  
  // Handle row selection
  const handleRowSelect = (id, isChecked) => {
    let newSelectedRows;
    
    if (isChecked) {
      newSelectedRows = [...selectedRows, id];
    } else {
      newSelectedRows = selectedRows.filter(rowId => rowId !== id);
    }
    
    setSelectedRows(newSelectedRows);
    
    if (onSelectionChange) {
      onSelectionChange(newSelectedRows);
    }
  };
  
  // Handle select all rows
  const handleSelectAll = (isChecked) => {
    const newSelectedRows = isChecked ? data.map(row => row.id) : [];
    setSelectedRows(newSelectedRows);
    
    if (onSelectionChange) {
      onSelectionChange(newSelectedRows);
    }
  };
  
  // Check if all rows are selected
  const allRowsSelected = data.length > 0 && selectedRows.length === data.length;
  
  // Check if some rows are selected
  const someRowsSelected = selectedRows.length > 0 && selectedRows.length < data.length;

  return (
    <div className={`table-container ${className}`} {...props}>
      <table className="table">
        <thead>
          <tr>
            {selectable && (
              <th className="table-checkbox-cell">
                <input
                  type="checkbox"
                  checked={allRowsSelected}
                  indeterminate={someRowsSelected}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  aria-label="Select all rows"
                />
              </th>
            )}
            
            {columns.map((column) => (
              <th 
                key={column.key} 
                className={`${sortable ? 'sortable' : ''} ${sortConfig.key === column.key ? `sorted-${sortConfig.direction}` : ''}`}
                onClick={() => sortable && handleSort(column.key)}
              >
                {column.header}
                {sortable && (
                  <span className="sort-icon">
                    {sortConfig.key === column.key && sortConfig.direction === 'asc' && '▲'}
                    {sortConfig.key === column.key && sortConfig.direction === 'desc' && '▼'}
                    {sortConfig.key !== column.key && '⇅'}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        
        <tbody>
          {sortedData.length > 0 ? (
            sortedData.map((row, rowIndex) => (
              <tr 
                key={row.id || rowIndex}
                onClick={() => onRowClick && onRowClick(row)}
                className={`${onRowClick ? 'clickable' : ''} ${selectedRows.includes(row.id) ? 'selected' : ''}`}
              >
                {selectable && (
                  <td className="table-checkbox-cell">
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(row.id)}
                      onChange={(e) => handleRowSelect(row.id, e.target.checked)}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Select row ${rowIndex + 1}`}
                    />
                  </td>
                )}
                
                {columns.map((column) => (
                  <td key={`${row.id || rowIndex}-${column.key}`}>
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr className="table-empty-row">
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="table-empty-cell">
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
