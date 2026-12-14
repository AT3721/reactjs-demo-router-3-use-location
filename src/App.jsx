import Category from './components/Category'
import Product from './components/Product'
import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Category />} />
      <Route path="/product" element={< Product />} />
    </Routes >
  );
}

export default App;
