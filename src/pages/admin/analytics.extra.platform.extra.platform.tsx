import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAnalyticsData } from '../../redux/actions/adminActions';
import { RootState } from '../../redux/store';
import AnalyticsDashboard from '../../components/AnalyticsDashboard';

const AdminAnalyticsPage: React.FC = () => {
  const dispatch = useDispatch();
  const { analytics, loading, error } = useSelector((state: RootState) => state.adminAnalytics);

  useEffect(() => {
    dispatch(fetchAnalyticsData());
  }, [dispatch]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className=\