import { useMemo } from 'react';


export function useFilter(data, searchTerm) {
  return useMemo(() => {
    if (!data) return [];
    if (!searchTerm) return data;
    return data.filter(item => 
      item.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);
}


export function useDataManager(data, { search, category, minPrice, maxPrice, sort }) {
  return useMemo(() => {
    let result = data ? [...data] : [];

    if (search) {
      result = result.filter(item => item.name.toLowerCase().includes(search.toLowerCase()));
    }
    if (category && category !== 'All') {
      result = result.filter(item => item.category === category || item.department === category);
    }
    
    if (sort && sort.key) {
      result.sort((a, b) => {
        const vA = a[sort.key], vB = b[sort.key];
        return sort.dir === 'asc' ? (vA > vB ? 1 : -1) : (vA < vB ? 1 : -1);
      });
    }
    return result;
  }, [data, search, category, minPrice, maxPrice, sort]);
}