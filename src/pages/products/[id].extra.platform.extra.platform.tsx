import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/router';
import { fetchProductById } from '../../redux/actions/productActions';
import { RootState } from '../../redux/store';
import ProductDetail from '../../components/ProductDetail';

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const dispatch = useDispatch();
  const { product, loading, error } = useSelector((state: RootState) => state.productDetail);

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id as string));
    }
  }, [dispatch, id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className=\