import { useState, useCallback } from 'react';
import { BASE_URL } from '../constants';
import { getAuthToken } from '../utils/auth';

export const useProjectMapAPI = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const buildHeaders = () => {
    const token = getAuthToken();
    return {
      'Content-Type': 'application/json',
      ...(token && { Authorization: token }),
    };
  };

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(BASE_URL + 'projectIdAndName', {
        headers: buildHeaders(),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Failed to fetch projects');
      }

      return result.data;
    } catch (err) {
      console.error('fetchProjects error:', err);
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchMapItemsByProjectId = useCallback(async (projectId) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${BASE_URL}maps/${projectId}`, {
        headers: buildHeaders(),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || `Failed to fetch map items for project ${projectId}`);
      }

      return result.data;
    } catch (err) {
      console.error('fetchMapItemsByProjectId error:', err);
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const addMap = useCallback(async ({ name, project_id, coordinates, map_type_id }) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(BASE_URL + 'addMap', {
        method: 'POST',
        headers: buildHeaders(),
        body: JSON.stringify({
          name,
          project_id,
          coordinates,
          map_type_id,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Failed to add map');
      }

      return result;
    } catch (err) {
      console.error('addMap error:', err);
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    fetchProjects,
    fetchMapItemsByProjectId,
    addMap,
  };
};