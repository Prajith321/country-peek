import { useState } from 'react'

function Home() {
  const [search, setSearch] = useState('')

  return (
    <div className="page">
      <h2>Search Countries</h2>

      <input
        type="text"
        placeholder="Search for a country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <p>Searching for: {search || 'Nothing yet'}</p>
    </div>
  )
}

export default Home
