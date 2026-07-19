import { useEffect, useState } from 'react';

export function useGitHubProfile(username) {
  const [state, setState] = useState({
    data: null,
    loading: true,
    error: null
  });

  useEffect(() => {
    if (!username) {
      setState({ data: null, loading: false, error: 'Missing GitHub username.' });
      return;
    }

    const controller = new AbortController();

    async function loadProfile() {
      try {
        setState({ data: null, loading: true, error: null });
        const response = await fetch(`https://api.github.com/users/${username}`, {
          signal: controller.signal,
          headers: {
            Accept: 'application/vnd.github+json'
          }
        });

        if (!response.ok) {
          throw new Error(`GitHub request failed with status ${response.status}`);
        }

        const data = await response.json();
        setState({ data, loading: false, error: null });
      } catch (error) {
        if (error.name === 'AbortError') {
          return;
        }

        setState({
          data: null,
          loading: false,
          error: 'Unable to load GitHub profile summary right now.'
        });
      }
    }

    loadProfile();

    return () => controller.abort();
  }, [username]);

  return state;
}
