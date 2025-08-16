import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserDashboardData } from '../redux/actions/dashboardActions';
import { RootState } from '../redux/store';
import UserActivity from '../components/UserActivity';
import UserCommunities from '../components/UserCommunities';

const DashboardPage: React.FC = () => {
  const dispatch = useDispatch();
  const { activity, communities, loading, error } = useSelector((state: RootState) => state.dashboard);

  useEffect(() => {
    dispatch(fetchUserDashboardData());
  }, [dispatch]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className=\