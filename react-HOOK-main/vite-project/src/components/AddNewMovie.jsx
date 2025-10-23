import React, { useState } from 'react'
import http from '../api/apiClient'

export default function AddNewMovie() {
  const [isLoading, setLoading] = useState(false)
  const [form, setForm] = useState({
    title: "",
    director: "",
    release_year: ""
  })

  const handlerOnChange = (event) => {
    const { name, value } = event.target
    setForm({
      ...form,
      [name]: value
    })
  }

  const submit = async (event) => {
    event.preventDefault()
    try {
      setLoading(true)
      const response = await http.post("/movies", form)
      console.log(response.data)
      alert("Movie berhasil ditambahkan!")
      setForm({
        title: "",
        director: "",
        release_year: ""
      })
    } catch (error) {
      console.error(error)
      alert("Gagal menambahkan movie!")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1>Add New Movie</h1>
      <form onSubmit={submit}>
        <div>
          <label>Title :</label>
          <input
            type="text"
            value={form.title}
            onChange={handlerOnChange}
            name="title"
            placeholder="Title"
          />
        </div>

        <div>
          <label>Director :</label>
          <input
            type="text"
            value={form.director}
            onChange={handlerOnChange}
            name="director"
            placeholder="Director"
          />
        </div>

        <div>
          <label>Release Year :</label>
          <input
            type="text"
            value={form.release_year}
            onChange={handlerOnChange}
            name="release_year"
            placeholder="Release Year"
          />
        </div>

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Menyimpan..." : "Simpan"}
        </button>
      </form>
    </div>
  )
}
