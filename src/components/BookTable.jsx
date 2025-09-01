import { useEffect, useState } from 'react'
import { getAllBooks, deleteBook } from '../api/bookApi'

export default function BookTable({ onEdit, onError, onChanged }) {
  const [books, setBooks] = useState([])
  const [sortBy, setSortBy] = useState('name')
  const [sortDir, setSortDir] = useState('asc')

  const fetchBooks = async () => {
    try {
      const data = await getAllBooks() 
      let normalized = data.map(b => ({ ...b, publishedDate: new Date(b.publishedDate).toISOString().split('T')[0] }))
      
      normalized.sort((a, b) => {
        if(a[sortBy] < b[sortBy]) return sortDir === 'asc' ? -1 : 1
        if(a[sortBy] > b[sortBy]) return sortDir === 'asc' ? 1 : -1
        return 0
      })
      
      setBooks(normalized)
    } catch (err) {
      console.error(err)
      onError?.('Failed to load books')
    }
  }

  useEffect(() => {
    fetchBooks()
  }, [sortBy, sortDir])

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this book?')) return
    try {
      await deleteBook(id)
      onChanged?.()
      fetchBooks()
    } catch (err) {
      console.error(err)
      onError?.('Failed to delete book')
    }
  }

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(field)
      setSortDir('asc')
    }
  }

  return (
    <table className="table-auto w-full border-collapse border border-gray-200">
      <thead>
        <tr className="bg-gray-100 cursor-pointer">
          <th className="border px-2 py-1" onClick={() => handleSort('id')}>ID</th>
          <th className="border px-2 py-1" onClick={() => handleSort('name')}>Name</th>
          <th className="border px-2 py-1" onClick={() => handleSort('author')}>Author</th>
          <th className="border px-2 py-1" onClick={() => handleSort('price')}>Price</th>
          <th className="border px-2 py-1" onClick={() => handleSort('publishedDate')}>Published Date</th>
          <th className="border px-2 py-1">Actions</th>
        </tr>
      </thead>
      <tbody>
        {books.map((book) => (
          <tr key={book.id}>
            <td className="border px-2 py-1">{book.id}</td>
            <td className="border px-2 py-1">{book.name}</td>
            <td className="border px-2 py-1">{book.author}</td>
            <td className="border px-2 py-1">{book.price}</td>
            <td className="border px-2 py-1">{book.publishedDate}</td>
            <td className="border px-2 py-1 flex gap-2">
              <button className="btn btn-sm btn-primary" onClick={() => onEdit(book)}>Edit</button>
              <button className="btn btn-sm btn-danger" onClick={() => handleDelete(book.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
