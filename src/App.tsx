import { useMemo, useState } from 'react'
import { DebounceSearchDemo } from './components/DebounceSearchDemo'
import { usePagination } from './components/UsePagination'
import './App.css'

function App() {
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const allItems = useMemo(() => Array.from({ length: 123 }, (_, i) => `Item ${i + 1}`), [])
  const { currentPage, setCurrentPage, totalPages, currentItems } = usePagination(
    allItems,
    itemsPerPage
  )

  const canPrevPage = currentPage > 1
  const canNextPage = currentPage < totalPages
  const startIndex = (currentPage - 1) * itemsPerPage + 1
  const endIndex = Math.min(currentPage * itemsPerPage, allItems.length)
  const pageButtons = Array.from({ length: totalPages }, (_, i) => i + 1)

  const goToPage = (page: number) => {
    const safePage = Math.max(1, Math.min(page, totalPages))
    setCurrentPage(safePage)
  }

  const handleItemsPerPageChange = (value: number) => {
    setItemsPerPage(value)
    setCurrentPage(1)
  }

  return (
    <div className="app-demo-stack">
    <main className="pagination-shell">
      <h1 className="shell-title">Pagination Demo</h1>

      <section className="pagination-shell__toolbar" aria-label="List settings">
        <label className="pagination-shell__control" htmlFor="items-per-page">
          Items per page:{' '}
          <select
            id="items-per-page"
            className="pagination-shell__select"
            value={itemsPerPage}
            onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={15}>15</option>
            <option value={20}>20</option>
          </select>
        </label>
        <p className="pagination-shell__total">
          <em>Total Items: {allItems.length}</em>
        </p>
      </section>

      <ol className="pagination-shell__list" start={startIndex}>
        {currentItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>

      <section className="pagination-shell__pager" aria-label="Page navigation">
        <div className="pagination-shell__pager-side">
          <button
            type="button"
            className="pagination-shell__link-btn"
            onClick={() => goToPage(currentPage - 1)}
            disabled={!canPrevPage}
          >
            Previous
          </button>
        </div>
        <p className="pagination-shell__pager-center">
          Page {currentPage} of {totalPages}
        </p>
        <div className="pagination-shell__pager-side pagination-shell__pager-side--end">
          <button
            type="button"
            className="pagination-shell__link-btn"
            onClick={() => goToPage(currentPage + 1)}
            disabled={!canNextPage}
          >
            Next
          </button>
        </div>
      </section>

      <p className="pagination-shell__status">
        Showing items {startIndex} – {endIndex} (Total on this page: {currentItems.length})
      </p>

      <nav className="pagination-shell__pages" aria-label="Pages">
        {pageButtons.map((page) => (
          <button
            key={page}
            type="button"
            className={`pagination-shell__page-num ${page === currentPage ? 'pagination-shell__page-num--active' : ''}`}
            onClick={() => goToPage(page)}
            aria-current={page === currentPage ? 'page' : undefined}
          >
            {page}
          </button>
        ))}
      </nav>
    </main>
    <DebounceSearchDemo />
    </div>
  )
}

export default App
