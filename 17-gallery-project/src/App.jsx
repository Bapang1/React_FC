
import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [userData, setUserData] = useState([])
  const [page, setPage] = useState(1)

  const getData = async () => {
    try {
      const resp = await axios.get(
        `https://picsum.photos/v2/list?page=${page}&limit=12`
      )
      setUserData(resp.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getData()
  }, )

  return (
    <div className='min-h-screen bg-black p-5 text-white'>

      {/* Images */}
      <div className='flex flex-wrap gap-8 justify-center'>

        {userData.map((elm) => {
          return (
            <div key={elm.id} className='w-40'>

              <a href={elm.url} target='_blank' rel='noreferrer'>
                <div className='h-40 w-full overflow-hidden rounded-2xl'>
                  <img
                    className='h-full w-full object-cover'
                    src={elm.download_url}
                    alt={elm.author}
                  />
                </div>

                <h2 className='text-xl font-bold mt-2'>
                  {elm.author}
                </h2>
              </a>

            </div>
          )
        })}

      </div>

      {/* Previous and Next Buttons */}
      <div className='flex justify-center gap-10 mt-10'>

        <button
          onClick={() => {
            if (page > 1) {
              setPage(page - 1)
            }
          }}
          disabled={page === 1}
          className='bg-yellow-500 text-black text-2xl font-bold px-8 py-4 rounded-lg active:scale-95 disabled:opacity-50'
        >
          Prev
        </button>
            
        <button
          onClick={() => setPage(page + 1)}
          className='bg-yellow-500 text-black text-2xl font-bold px-8 py-4 rounded-lg active:scale-95'
        >
          Next
        </button>

      </div>

    </div>
  )
}

export default App
