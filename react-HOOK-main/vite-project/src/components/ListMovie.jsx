import { useCallback, useEffect, useState } from "react"
import http from "../api/apiClient"

export default function ListMovie() {
    const [isLoading, setLoading] = useState(false)
    const [movies, setMovies] = useState([])
    const fetchMovies = useCallback(async () => {
        try {
            setLoading(true)

            const response = await http.get("/movies")

            console.log(response.data.data)

            setMovies(response.data.data)
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchMovies()
    },[fetchMovies])
  return (
    <div>
        <h1>List Movie</h1>
        <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Judul</th>
            <th>Director</th>
            <th>Release Year</th>
          </tr>
        </thead>
        <tbody>
          {
            movies.map((item, index) =>{
              return <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.title}</td>
                <td>{item.director}</td>
                <td>{item.release_year}</td>
              </tr>
            })
          }
        </tbody>
      </table>
    </div>
  )
}
