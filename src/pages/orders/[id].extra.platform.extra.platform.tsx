import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/router';
import { fetchOrderById } from '../../redux/actions/orderActions';
import { RootState } from '../../redux/store';
import OrderDetail from '../../components/OrderDetail';

const OrderDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const dispatch = useDispatch();
  const { order, loading, error } = useSelector((state: RootState) => state.orderDetail);

  useEffect(() => {
    if (id) {
      dispatch(fetchOrderById(id as string));
    }
  }, [dispatch, id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className=\