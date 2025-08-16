import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTrendingCommunities, fetchTrendingPosts } from '../redux/actions';
import { RootState } from '../redux/store';
import TrendingCommunities from '../components/TrendingCommunities';
import TrendingPosts from '../components/TrendingPosts';

const HomePage: React.FC = () => {
  const dispatch = useDispatch();
  const { communities, posts, loading, error } = useSelector((state: RootState) => state.home);

  useEffect(() => {
    dispatch(fetchTrendingCommunities());
    dispatch(fetchTrendingPosts());
  }, [dispatch]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className=\