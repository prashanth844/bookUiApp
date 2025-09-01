import { useState } from 'react'
import BookForm from './components/BookForm'
import BookTable from './components/BookTable'
import SearchBook from './components/SearchBook'
import Toast from './components/Toast'

export default function App() {
  const [selectedBook, setSelectedBook] = useState(null)
  const [toast, setToast] = useState(null)

 
  const showToast = (message, type = 'success') => {
    setToast({ message, type })
  }

  
  const closeToast = () => setToast(null)

  const handleSaved = (message) => {
    showToast(message, 'success')
    setSelectedBook(null)
  }

 
  const handleError = (message) => showToast(message, 'error')

  return (
    <div className="bg-gray-100 min-h-screen p-8 font-sans antialiased">
      <div className="max-w-7xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold text-center text-gray-800">
          Book Management App
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Book Form */}
          <div className="md:col-span-1 bg-white p-6 rounded-lg shadow-md h-fit">
            <h2 className="text-2xl font-semibold mb-4 text-center text-blue-600">
              {selectedBook?.id ? 'Update Book' : 'Register New Book'}
            </h2>
            <BookForm
              initial={selectedBook || {}}
              onSaved={handleSaved}
              onCancel={() => setSelectedBook(null)}
              onError={handleError}
            />
          </div>

          {/* Book Table & Search */}
          <div className="md:col-span-2 bg-white p-6 rounded-lg shadow-md">
            <div className="flex flex-col sm:flex-row items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-blue-600 mb-2 sm:mb-0">
                All Books
              </h2>
              <div className="w-full sm:w-60">
                <SearchBook
                  onError={handleError}
                  onEdit={(book) => setSelectedBook(book)}
                />
              </div>
            </div>

            {/* Book Table */}
            <BookTable
              onEdit={(book) => setSelectedBook(book)}
              onError={handleError}
              onChanged={() => showToast('Table refreshed')}
            />
          </div>
        </div>
      </div>

      {/* Toast */}
      <Toast toast={toast} onClose={closeToast} />
    </div>
  )
}
