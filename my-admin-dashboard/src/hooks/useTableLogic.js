import { useState, useMemo } from 'react';

export function useTableLogic(initialData, options = { searchField: 'name', itemsPerPage: 5 }) {
  const [search, setSearch] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [filters, setFilters] = useState({ category: 'All', minPrice: '', maxPrice: '' });
  const [currentPage, setCurrentPage] = useState(1);

 
  const filteredData = useMemo(() => {
    return initialData.filter(item => {
      const matchSearch = item[options.searchField]?.toLowerCase().includes(search.toLowerCase());
      const matchCategory = filters.category === 'All' || item.category === filters.category;
      const matchMinPrice = filters.minPrice === '' || item.price >= Number(filters.minPrice);
      const matchMaxPrice = filters.maxPrice === '' || item.price <= Number(filters.maxPrice);
      
      return matchSearch && matchCategory && matchMinPrice && matchMaxPrice;
    });
  }, [initialData, search, filters, options.searchField]);

  
  const sortedData = useMemo(() => {
    const sortableItems = [...filteredData];
    if (sortConfig.key) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return sortableItems;
  }, [filteredData, sortConfig]);

 
  const totalPages = Math.max(1, Math.ceil(sortedData.length / options.itemsPerPage));
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * options.itemsPerPage;
    return sortedData.slice(start, start + options.itemsPerPage);
  }, [sortedData, currentPage, options.itemsPerPage]);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSearch('');
    setFilters({ category: 'All', minPrice: '', maxPrice: '' });
    setSortConfig({ key: null, direction: 'asc' });
    setCurrentPage(1);
  };

  return {
    search, setSearch,
    filters, setFilters,
    currentPage, setCurrentPage,
    totalPages,
    data: paginatedData,
    handleSort, sortConfig,
    resetFilters
  };
}