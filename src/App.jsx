import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ProductDetail from './pages/ProductDetail'
import CategoryPage from './pages/CategoryPage' // 1. הוספתי את הייבוא הזה

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* 2. הוספתי את השורה הזו כדי שהקטגוריות יעבדו */}
        <Route path="/category/:id" element={<CategoryPage />} /> 
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </Router>
  )
}

export default App