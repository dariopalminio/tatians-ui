/**
 * @license MIT
 * Copyright (c) 2026 Tatians React UI Library
 * 
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './layout/Layout';
import { LayoutPage } from './pages/LayoutPage';
import { ThemePage } from './pages/ThemePage';
import { ButtonPage } from './pages/ButtonPage';
import { ButtonGroupPage } from './pages/ButtonGroupPage';
import { DropdownPage } from './pages/DropdownPage';
import { IconsPage } from './pages/IconsPage';
import { InputPage } from './pages/InputPage';
import { LabelPage } from './pages/LabelPage';
import { NumberInputPage } from './pages/NumberInputPage';
import { TextareaPage } from './pages/TextareaPage';
import { CheckboxPage } from './pages/CheckboxPage';
import { CheckboxGroupPage } from './pages/CheckboxGroupPage';
import { DividerPage } from './pages/DividerPage';
import { ModalPage } from './pages/ModalPage';
import { AlertPage } from './pages/AlertPage';
import { ToastPage } from './pages/ToastPage';
import { BadgePage } from './pages/BadgePage';
import { CardPage } from './pages/CardPage';
import { SkeletonPage } from './pages/SkeletonPage';
import { SpinnerPage } from './pages/SpinnerPage';
import { ProgressBarPage } from './pages/ProgressBarPage';
import { CodePage } from './pages/CodePage';
import { LinkPage } from './pages/LinkPage';
import { SelectPage } from './pages/SelectPage';
import { TooltipPage } from './pages/TooltipPage';
import { RadioPage } from './pages/RadioPage';
import { RadioGroupPage } from './pages/RadioGroupPage';
import { SwitchPage } from './pages/SwitchPage';
import { TabsPage } from './pages/TabsPage';
import { HomePage } from './pages/HomePage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="home" element={<HomePage />} />
          <Route path="layout-page" element={<LayoutPage />} />
          <Route path="layout" element={<LayoutPage />} />
          <Route path="theme" element={<ThemePage />} />
          <Route path="button" element={<ButtonPage />} />
          <Route path="button-group" element={<ButtonGroupPage />} />
          <Route path="dropdown" element={<DropdownPage />} />
          <Route path="icons" element={<IconsPage />} />
          <Route path="input" element={<InputPage />} />
          <Route path="label" element={<LabelPage />} />
          <Route path="number-input" element={<NumberInputPage />} />
          <Route path="textarea" element={<TextareaPage />} />
          <Route path="checkbox" element={<CheckboxPage />} />
          <Route path="checkbox-group" element={<CheckboxGroupPage />} />
          <Route path="divider" element={<DividerPage />} />
          <Route path="modal" element={<ModalPage />} />
          <Route path="alert" element={<AlertPage />} />
          <Route path="toast" element={<ToastPage />} />
          <Route path="badge" element={<BadgePage />} />
          <Route path="card" element={<CardPage />} />
          <Route path="skeleton" element={<SkeletonPage />} />
          <Route path="spinner" element={<SpinnerPage />} />
          <Route path="progress-bar" element={<ProgressBarPage />} />
          <Route path="code" element={<CodePage />} />
          <Route path="link" element={<LinkPage />} />
          <Route path="select" element={<SelectPage />} />
          <Route path="tooltip" element={<TooltipPage />} />
          <Route path="radio" element={<RadioPage />} />
          <Route path="radio-group" element={<RadioGroupPage />} />
          <Route path="switch" element={<SwitchPage />} />
          <Route path="tabs" element={<TabsPage />} />

          {/* Aquí puedes agregar más rutas para nuevas páginas de componentes a medida que los desarrollas */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
