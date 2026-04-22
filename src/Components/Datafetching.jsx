import React from 'react'
import useFetch from './useFetch'
import './style.css'

export default function Datafetching() {

  const { data, error, isLoading } = useFetch('https://jsonplaceholder.typicode.com/users')


  if (isLoading) return <p>LOading...</p>

  if (error) return <p className='error-styling'>{error}</p>

  return (
    <div>
      <h3 className='api-title'>Data</h3>
      <div className='item-total-main-container'>
        {
          data.map((items) => (
            <div className='main-sub-container' key={items.id}>
              <p className='para-element'><span className='container-heading'>Name : </span>{items.name}</p>
              <p className='para-element'><span className='container-heading'>Email : </span> {items.email}</p>
              <p className='para-element'><span className='container-heading'>Username : </span> {items.username}</p>
              <p className='para-element'><span className='container-heading'>Phone : </span> {items.phone}</p>
              <p className='para-element'><span className='container-heading'>Company : </span> {items.company.name}</p>
              <p className='para-element'><span className='container-heading'>Website : </span> {items.website}</p>
              <p className='para-element'><span className='container-heading'>Address : </span> {items.address.street}{items.address.city}</p>
            </div>
          ))
        }
      </div>
    </div>
  )
}
