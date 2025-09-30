import './index.css'

const Pagination = ({currentPage, totalPages, onPageChange}) => {
  const pageNumbers = []
  const start = Math.max(1, currentPage - 2)
  const end = Math.min(totalPages, currentPage + 2)

  for (let i = start; i <= end; i += 1) {
    pageNumbers.push(i)
  }

  return (
    <div className="pagination">
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="pagination-btn"
      >
        Prev
      </button>

      {pageNumbers.map(num => (
        <button
          type="button"
          key={num}
          onClick={() => onPageChange(num)}
          className={`pagination-btn ${num === currentPage ? 'active' : ''}`}
        >
          {num}
        </button>
      ))}

      <button
        type="button"
        data-testid="next-button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="pagination-btn"
      >
        Next
      </button>
    </div>
  )
}

export default Pagination
