import axios from 'axios'

const API_URL = 'http://localhost:8080/api/books'

export const getAllBooks = async () => {
  const res = await axios.get(`${API_URL}/getAll`)
  return res.data
}

export const getBookById = async (id) => {
  const res = await axios.get(`${API_URL}/getById/${id}`)
  return res.data
}

export const registerBook = async (book) => {
  const res = await axios.post(`${API_URL}/register`, book)
  return res.data
}

export const updateBook = async (id, book) => {
  const res = await axios.put(`${API_URL}/updateBook/${id}`, book)
  return res.data
}

export const deleteBook = async (id) => {
  const res = await axios.delete(`${API_URL}/deleteBook/${id}`)
  return res.data
}
