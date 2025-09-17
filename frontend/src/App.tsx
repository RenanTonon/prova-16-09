
import { Route, Routes } from 'react-router'
import { HomePage } from './routes/HomePage'

function App() {
 

  return (
    <Routes>
      <Route path='/home' element={<HomePage/>}></Route>
    </Routes>
  )
}

export default App
