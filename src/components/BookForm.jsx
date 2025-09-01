import { useEffect, useState } from 'react'
import { registerBook, updateBook } from '../api/bookApi'

const EMPTY = { id: '', name: '', price: '', author: '', publishedDate: '' }

export default function BookForm({ initial = {}, onSaved, onCancel, onError }) {
  const [data, setData] = useState(EMPTY)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setData({ ...EMPTY, ...initial })
  }, [initial])

  const onChange = (e) => {
    const { name, value } = e.target
    setData((d) => ({ ...d, [name]: value }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const payload = {
        ...data,
        price: parseFloat(data.price),
        publishedDate: data.publishedDate 
      }

      if (data.id) {
        
        await updateBook(data.id, payload)
        onSaved?.('Book updated successfully!')
      } else {
        
        const { id, ...newBook } = payload
        await registerBook(newBook)
        onSaved?.('Book registered successfully!')
        setData(EMPTY)
      }
    } catch (err) {
      console.error(err)
      onError?.('Failed to save book')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      {data.id && (
        <div>
          <label className="label">ID</label>
          <input
            className="input"
            name="id"
            value={data.id}
            readOnly
          />
        </div>
      )}
      <div>
        <label className="label">Name</label>
        <input className="input" name="name" value={data.name} onChange={onChange} required />
      </div>
      <div>
        <label className="label">Author</label>
        <input className="input" name="author" value={data.author} onChange={onChange} required />
      </div>
      <div>
        <label className="label">Price</label>
        <input type="number" className="input" name="price" value={data.price} onChange={onChange} step="0.01" required />
      </div>
      <div>
        <label className="label">Published Date</label>
        <input type="date" className="input" name="publishedDate" value={data.publishedDate} onChange={onChange} required />
      </div>
      <div className="flex gap-2 justify-end pt-2">
        <button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving…' : 'Save'}
        </button>
      </div>
    </form>
  )
}
