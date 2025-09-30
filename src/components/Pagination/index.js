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
      {pageNumbers.map(num => (
        <button
          type="button"
          key={num}
          onClick={() => onPageChange(num)}
          className={num === currentPage ? 'active' : ''}
        >
          {num}
        </button>
      ))}
    </div>
  )
}

export default Pagination
