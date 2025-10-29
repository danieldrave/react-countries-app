import './Search.scss'

const Search = ({ search, onSearch }) => {
  return (
    <input
      id="search"
      value={search}
      onChange={e => onSearch(e.target.value)}
      type="text"
      placeholder="Search for a country..."
      className="search"
    />
  )
}

export default Search