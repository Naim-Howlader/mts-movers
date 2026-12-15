import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ConfigProvider, Spin } from 'antd'
import bnBD from 'antd/locale/bn_BD'
import { HelmetProvider } from 'react-helmet-async'
import MainLayout from './layouts/MainLayout'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Services = lazy(() => import('./pages/Services'))
const Contact = lazy(() => import('./pages/Contact'))
const MovingActivities = lazy(() => import('./pages/MovingActivities'))
const GetEstimate = lazy(() => import('./pages/GetEstimate'))
const NotFound = lazy(() => import('./pages/NotFound'))

const theme = {
  token: {
    colorPrimary: '#008F87',
    colorInfo: '#008F87',
    colorWarning: '#FF8A34',
    colorText: '#172B2A',
    colorTextSecondary: '#5F6F6D',
    borderRadius: 12,
    fontFamily: '"Hind Siliguri", system-ui, sans-serif',
  },
  components: {
    Collapse: {
      headerPadding: '16px 20px',
      contentPadding: '0 20px 16px',
    },
    Button: {
      controlHeightLG: 48,
    },
  },
}

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center pt-24">
      <Spin size="large" tip="লোড হচ্ছে..." />
    </div>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <ConfigProvider theme={theme} locale={bnBD}>
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="about" element={<About />} />
                <Route path="services" element={<Services />} />
                <Route path="contact" element={<Contact />} />
                <Route path="moving-activities" element={<MovingActivities />} />
                <Route path="get-estimate" element={<GetEstimate />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </ConfigProvider>
    </HelmetProvider>
  )
}
