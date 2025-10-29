import { Routes, Route, NavLink } from 'react-router-dom'
import { ThemeProvider } from './components/ThemeProvider'
import { I18nProvider, useI18n } from './i18n'
import { ThemeToggle } from './components/ThemeToggle'
import { LanguageToggle } from './components/LanguageToggle'
import { NewsTicker } from './components/NewsTicker'
import { Home } from './pages/Home'
import { Planner } from './pages/Planner'
import { Advisory } from './pages/Advisory'
import { Roi } from './pages/Roi'
import { Schemes } from './pages/Schemes'
import { Community } from './pages/Community'
import { Login } from './pages/Login'
import { Dashboard } from './pages/Dashboard'
import { Contact } from './pages/Contact'

export default function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <div className="min-h-screen flex flex-col">
          <Header />
          <NewsTicker />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/planner" element={<Planner />} />
              <Route path="/advisory" element={<Advisory />} />
              <Route path="/roi" element={<Roi />} />
              <Route path="/schemes" element={<Schemes />} />
              <Route path="/community" element={<Community />} />
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </I18nProvider>
    </ThemeProvider>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/70 dark:bg-gray-950/60 border-b border-gray-200/60 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-4">
        <NavLink to="/" className="flex items-center gap-2">
          <span className="text-2xl">🌾</span>
          <span className="font-semibold tracking-tight">AgriSmart</span>
        </NavLink>
        <nav className="ml-auto hidden md:flex gap-6 text-sm">
          <NavLink to="/planner" className={({isActive})=>`hover:text-primary-600 ${isActive?'text-primary-600':''}`}>Planner</NavLink>
          <NavLink to="/advisory" className={({isActive})=>`hover:text-primary-600 ${isActive?'text-primary-600':''}`}>Advisory</NavLink>
          <NavLink to="/roi" className={({isActive})=>`hover:text-primary-600 ${isActive?'text-primary-600':''}`}>ROI</NavLink>
          <NavLink to="/schemes" className={({isActive})=>`hover:text-primary-600 ${isActive?'text-primary-600':''}`}>Schemes</NavLink>
          <NavLink to="/community" className={({isActive})=>`hover:text-primary-600 ${isActive?'text-primary-600':''}`}>Community</NavLink>
          <NavLink to="/contact" className={({isActive})=>`hover:text-primary-600 ${isActive?'text-primary-600':''}`}>Contact</NavLink>
        </nav>
        <div className="ml-auto md:ml-0 flex items-center gap-2">
          <NavLink to="/login" className="px-3 py-1.5 rounded-md border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900">Login</NavLink>
          <NavLink to="/planner" className="px-3 py-1.5 rounded-md ag-gradient text-white shadow">Start</NavLink>
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 py-10 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid gap-6 md:grid-cols-3">
        <div>
          <div className="font-semibold mb-2">AgriSmart</div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Helping farmers with tech: planning, advisory, ROI, and schemes.</p>
        </div>
        <div className="text-sm">
          <div className="font-medium mb-2">Quick Links</div>
          <div className="flex flex-col gap-1">
            <NavLink to="/planner" className="hover:text-primary-600">Crop Planner</NavLink>
            <NavLink to="/advisory" className="hover:text-primary-600">Eco Advisory</NavLink>
            <NavLink to="/schemes" className="hover:text-primary-600">Govt Schemes</NavLink>
          </div>
        </div>
        <div className="text-sm">
          <div className="font-medium mb-2">Contact</div>
          <div>support@agrismart.example</div>
          <div className="text-gray-600 dark:text-gray-400">© {new Date().getFullYear()} AgriSmart</div>
        </div>
      </div>
    </footer>
  )
}


