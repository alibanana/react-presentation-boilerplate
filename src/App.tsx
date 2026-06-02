import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PresentationProvider } from '@/context/PresentationContext';
import { SlideContainer } from '@/components/layout/SlideContainer';
import { NavBar } from '@/components/layout/NavBar';
import { TeleprompterPage } from '@/pages/TeleprompterPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { slides } from '@/slides';

export default function App() {
  return (
    <BrowserRouter>
      <PresentationProvider slides={slides}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <SlideContainer />
                <NavBar />
              </>
            }
          />
          <Route path="/teleprompter" element={<TeleprompterPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </PresentationProvider>
    </BrowserRouter>
  );
}
