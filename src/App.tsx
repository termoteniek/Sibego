import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Design1 } from './pages/Design1'
import { Design2 } from './pages/Design2'
import { Design3 } from './pages/Design3'
import { Design4 } from './pages/Design4'
import { Design5 } from './pages/Design5'
import { Design6 } from './pages/Design6'
import { Design7 } from './pages/Design7'
import { Design8 } from './pages/Design8'
import { Design9 } from './pages/Design9'
import { Home } from './pages/Home'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/design/1" element={<Design1 />} />
        <Route path="/design/2" element={<Design2 />} />
        <Route path="/design/3" element={<Design3 />} />
        <Route path="/design/4" element={<Design4 />} />
        <Route path="/design/5" element={<Design5 />} />
        <Route path="/design/6" element={<Design6 />} />
        <Route path="/design/7" element={<Design7 />} />
        <Route path="/design/8" element={<Design8 />} />
        <Route path="/design/9" element={<Design9 />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
