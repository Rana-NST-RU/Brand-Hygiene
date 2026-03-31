import { useState } from 'react';
import { getBrandByName } from '../api/brandApi';

const useBrand = () => {
  const [brand, setBrand] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchBrand = async (name) => {
    setLoading(true);
    try {
      const res = await getBrandByName(name);
      setBrand(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  console.log(brand)
  return { brand, loading, error, fetchBrand };
};

export default useBrand;
