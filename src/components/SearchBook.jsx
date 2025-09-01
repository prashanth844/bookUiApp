import { useState } from 'react'
import { getBookById } from '../api/bookApi'

export default function SearchBook({ onError }) {
  const [id, setId] = useState('')
  const [book, setBook] = useState(null)

  const handleSearch = async () => {
    try {
      if (!id.trim()) return
      const result = await getBookById(id)
   
      setBook({ ...result, publishedDate: new Date(result.publishedDate).toISOString().split('T')[0] })
    } catch (err) {
      setBook(null)
      onError?.('Book not found')
    }
  }

  return (
    <div className="space-y-2">
      <input className="input" placeholder="Search by ID" value={id} onChange={(e) => setId(e.target.value)} />
      <button className="btn btn-primary" onClick={handleSearch}>Search</button>

      {book && (
        <div className="card p-2 mt-2">
          <p><strong>ID:</strong> {book.id}</p>
          <p><strong>Name:</strong> {book.name}</p>
          <p><strong>Author:</strong> {book.author}</p>
          <p><strong>Price:</strong> {book.price}</p>
          <p><strong>Published:</strong> {book.publishedDate}</p>
        </div>
      )}
    </div>
  )
}
