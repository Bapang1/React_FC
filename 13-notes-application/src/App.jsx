
import React, { useState } from 'react'

const App = () => {
  const [first, setfirst] = useState('')
  const [second, setsecond] = useState('')
  const [task, settask] = useState([])

  // Add Notes
  const submited = (e) => {
    e.preventDefault()

    if (!first.trim() || !second.trim()) return

    settask(prev => [...prev, { first, second }])

    setfirst('')
    setsecond('')
  }

  // Delete Notes
  const deleteNote = (index) => {
    settask(prev => prev.filter((_, idx) => idx !== index))
  }

  return (
    <div className="min-h-screen bg-black text-white lg:flex">

      {/* Add Notes Form */}
      <form
        onSubmit={submited}
        className="flex flex-col items-start gap-4 p-10 lg:w-1/2"
      >
        <h1 className="text-3xl font-bold">Add Notes</h1>

        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="w-full rounded border-2 px-5 py-2 outline-none"
          value={first}
          onChange={(e) => setfirst(e.target.value)}
        />

        <textarea
          placeholder="Enter Details"
          className="h-32 w-full rounded border-2 px-5 py-2 outline-none"
          value={second}
          onChange={(e) => setsecond(e.target.value)}
        />

        <button
          type="submit"
          className="w-full rounded bg-yellow-100 px-5 py-2 text-black hover:bg-yellow-200"
        >
          Add Notes
        </button>
      </form>

      {/* Recent Notes */}
      <div className="flex flex-col gap-6 p-10 lg:w-1/2 lg:border-l-2">

        <h1 className="text-3xl font-bold">Recent Notes</h1>

        <div className="flex flex-wrap gap-6">

          {task.map((elm, idx) => (
            <div
              key={idx}
              className="relative flex h-64 w-56 flex-col overflow-hidden rounded-lg bg-[#ffffdc] text-black shadow-xl"
            >

              {/* Spiral Binding */}
              <div className="flex justify-around px-2 pt-1">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                  <div
                    key={item}
                    className="h-5 w-2 rounded-full bg-black"
                  />
                ))}
              </div>

              {/* Note Content */}
              <div className="flex flex-1 flex-col px-3 pt-3">

                <h2 className="border-b-2 border-gray-300 pb-2 text-lg font-bold">
                  {elm.first}
                </h2>

                <p className="mt-2 flex-1 overflow-auto text-sm text-gray-700">
                  {elm.second}
                </p>

                {/* Delete Button */}
                <button
                  onClick={() => deleteNote(idx)}
                  className="mb-2 w-full bg-red-600 py-2 text-sm font-semibold text-white hover:bg-red-700 active:bg-red-800"
                >
                  Delete Note
                </button>

              </div>

            </div>
          ))}

          {task.length === 0 && (
            <p className="text-gray-400">
              No notes available. Add your first note!
            </p>
          )}

        </div>
      </div>

    </div>
  )
}

export default App
