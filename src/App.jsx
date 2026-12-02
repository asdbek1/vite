import React from 'react'
import { Route, Routes } from 'react-router-dom'
import DetailPage from './pages/DetailPage'
import Books from './pages/Books'

const App = () => {
  return (
    <>
    <Routes>
      <Route path="/" element={<Books/>}  />
      <Route path="/books/:id" element={<DetailPage/>}  />
    </Routes>
    </>
  )
}

export default App;