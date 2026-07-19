export default function ProjectFilters({ filters, activeFilter, onChange }) {
  return (
    <div className="filter-bar" role="tablist" aria-label="Project categories">
      {filters.map((filter) => (
        <button
          key={filter.value}
          type="button"
          className={`filter-pill ${activeFilter === filter.value ? 'active' : ''}`}
          onClick={() => onChange(filter.value)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
