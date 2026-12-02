import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import AccountModal from './components/common/AccountModal';

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <AccountModal />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product" element={<ProductDetailPage />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  );
}
