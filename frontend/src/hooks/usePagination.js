import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

/**
 * Custom hook for handling pagination
 * @param {number} initialPage - Initial page number (default: 1)
 * @param {number} initialLimit - Items per page (default: 10)
 * @param {number} initialTotal - Total number of items (default: 0)
 * @returns {Object} - Pagination state and handlers
 */
const usePagination = (initialPage = 1, initialLimit = 10, initialTotal = 0) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const pageFromUrl = parseInt(searchParams.get('page')) || initialPage;
  
  const [page, setPage] = useState(pageFromUrl);
  const [limit, setLimit] = useState(initialLimit);
  const [total, setTotal] = useState(initialTotal);
  const [totalPages, setTotalPages] = useState(Math.ceil(initialTotal / initialLimit));

  // Update URL when page changes
  useEffect(() => {
    if (page !== pageFromUrl) {
      searchParams.set('page', page.toString());
      setSearchParams(searchParams);
    }
  }, [page, pageFromUrl, searchParams, setSearchParams]);

  // Calculate total pages when total or limit changes
  useEffect(() => {
    setTotalPages(Math.max(1, Math.ceil(total / limit)));
  }, [total, limit]);

  // Handle page change
  const handlePageChange = (newPage) => {
    // Ensure page is within valid range
    const validPage = Math.max(1, Math.min(newPage, totalPages));
    setPage(validPage);
    
    // Scroll to top of page
    window.scrollTo(0, 0);
  };

  // Go to next page
  const nextPage = () => {
    if (page < totalPages) {
      handlePageChange(page + 1);
    }
  };

  // Go to previous page
  const prevPage = () => {
    if (page > 1) {
      handlePageChange(page - 1);
    }
  };

  // Change items per page
  const changeLimit = (newLimit) => {
    setLimit(newLimit);
    // Reset to first page when changing limit
    setPage(1);
  };

  // Update total items count
  const updateTotal = (newTotal) => {
    setTotal(newTotal);
  };

  return {
    page,
    limit,
    total,
    totalPages,
    handlePageChange,
    nextPage,
    prevPage,
    changeLimit,
    updateTotal
  };
};

export default usePagination;
