import { useState, useEffect } from 'react'
import axios from 'axios'

function useFetch(url) {
    const [data, setData] = useState([])
    const [error, setError] = useState(null)
    const [isLoading, setIsloading] = useState(true)

    useEffect(() => {
        const fetchingData = async () => {
            try {
                const response = await axios.get(url)
                setData(response.data)
            }catch (e) {
                setError(e)
            } finally {
                setIsloading(false)
            }
        }
        fetchingData()
    }, [url])

    return {data, error, isLoading}
}

export default useFetch;