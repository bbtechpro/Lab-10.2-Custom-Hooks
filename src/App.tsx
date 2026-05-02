import { useState } from 'react'
import { useDebounce } from './components/UseDebounce'
import { usePagination } from './components/usePagination'
import './App.css'

function App() {
  const items = Array.from({ length: 100 }, (_, i) => `Item ${i + 1}`)
  usePagination(items, 10)
  const [searchTerm] = useState('')
  useDebounce(searchTerm, 500)
  return (
    <>
      <h1>Custom Hooks</h1>
      <p>Search Term: {searchTerm}</p>
      <p>Debounced Search Term: {useDebounce(searchTerm, 500)}</p>
      <p>Current Page: {usePagination(items, 10).currentPage}</p>
      <p>Total Pages: {usePagination(items, 10).totalPages}</p>
      <p>Start Index: {(usePagination(items, 10).currentPage - 1) * 10}</p>
      <p>End Index: {usePagination(items, 10).currentPage * 10 - 1}</p>
      <p>Items on Current Page: {usePagination(items, 10).currentItems.length}</p>
      <p>Can Next Page: {usePagination(items, 10).currentPage < usePagination(items, 10).totalPages ? 'Yes' : 'No'}</p>
      <p>Can Previous Page: {usePagination(items, 10).currentPage > 1 ? 'Yes' : 'No'}</p>
      <p>Go to Page 2: <button onClick={() => usePagination(items, 10).setCurrentPage(2)}>Go</button></p>
      <p>Next Page: <button onClick={() => usePagination(items, 10).setCurrentPage(usePagination(items, 10).currentPage + 1)}>Next</button></p>
      <p>Previous Page: <button onClick={() => usePagination(items, 10).setCurrentPage(usePagination(items, 10).currentPage - 1)}>Previous</button></p>
      <ul>
        {usePagination(items, 10).currentItems.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  )
}

export default App
// currentPage: The current active page number.
// totalPages: The total number of pages calculated based on totalItems and itemsPerPage.
// startIndex: The starting index of items for the current page (0-based).
// endIndex: The ending index of items for the current page (0-based).
// itemsOnCurrentPage: The actual number of items on the current page (useful for the last page).
// setPage(pageNumber): A function to jump to a specific page number.
// nextPage(): A function to go to the next page.
// prevPage(): A function to go to the previous page.
// canNextPage: Boolean indicating if there is a next page.
// canPrevPage: Boolean indicating if there is a previous page.
