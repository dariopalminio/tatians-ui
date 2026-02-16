import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LayoutPage } from './pages/LayoutPage';
import { ThemePage } from './pages/ThemePage';
import { ButtonPage } from './pages/ButtonPage';
import { ButtonGroupPage } from './pages/ButtonGroupPage';
import { IconsPage } from './pages/IconsPage';
import { InputPage } from './pages/InputPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<LayoutPage />} />
          <Route path="theme" element={<ThemePage />} />
          <Route path="button" element={<ButtonPage />} />
          <Route path="button-group" element={<ButtonGroupPage />} />
          <Route path="icons" element={<IconsPage />} />
          <Route path="input" element={<InputPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
