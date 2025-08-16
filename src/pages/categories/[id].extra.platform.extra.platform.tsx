import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/router';
import { fetchCategoryById } from '../../redux/actions/categoryActions';
import { RootState } from '../../redux/store';
import CategoryDetail from '../../components/CategoryDetail';

const CategoryDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const dispatch = useDispatch();
  const { category, loading, error } = useSelector((state: RootState) => state.categoryDetail);

  useEffect(() => {
    if (id) {
      dispatch(fetchCategoryById(id as string));
    }
  }, [dispatch, id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className=\