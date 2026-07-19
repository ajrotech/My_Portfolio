import { useGitHubProfile } from '../hooks/useGitHubProfile';
import { profile } from '../data';
import { IconGithub } from './Icons';

export default function GitHubSummary() {
  const { data, loading, error } = useGitHubProfile(profile.githubUsername);

  return (
    <div className="github-panel">
      <div className="section-label"><IconGithub className="section-icon" />GitHub Profile</div>
      {loading && <p className="muted">Loading live profile summary...</p>}
      {!loading && error && <p className="error-text">{error}</p>}
      {!loading && data && (
        <div className="github-summary">
          <img className="github-avatar" src={data.avatar_url} alt={`${data.login} avatar`} />
          <div>
            <h3>{data.name || data.login}</h3>
            <p className="muted">{data.bio || 'Building and sharing projects on GitHub.'}</p>
          </div>
          <div className="github-stats">
            <div>
              <strong>{data.public_repos}</strong>
              <span>Repos</span>
            </div>
            <div>
              <strong>{data.followers}</strong>
              <span>Followers</span>
            </div>
            <div>
              <strong>{data.following}</strong>
              <span>Following</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
