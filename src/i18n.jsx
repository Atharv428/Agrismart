import { createContext, useContext, useMemo, useState } from 'react'

const STRINGS = {
  en: {
    title: 'Smart Farming Starts with AgriSmart',
    subtitle: 'Plan crops, get eco-advisory, calculate ROI, and track government schemes — all in one place.',
    startPlanning: 'Start Planning',
    exploreSchemes: 'Explore Schemes',
    login: 'Login / Register',
  },
  hi: {
    title: 'स्मार्ट खेती की शुरुआत एग्रीस्मार्ट से',
    subtitle: 'फसल योजना, पर्यावरण सलाह, आरओआई और सरकारी योजनाएँ — सब एक जगह।',
    startPlanning: 'योजना शुरू करें',
    exploreSchemes: 'योजनाएँ देखें',
    login: 'लॉगिन / रजिस्टर',
  },
  mr: {
    title: 'स্মार्ट शेतीची सुरुवात अ‍ॅग्रीस्मार्टपासून',
    subtitle: 'पीक नियोजन, पर्यावरण सल्ला, आरओआय आणि सरकारी योजना — सर्व एकाच ठिकाणी.',
    startPlanning: 'योजना सुरू करा',
    exploreSchemes: 'योजना पहा',
    login: 'लॉगिन / नोंदणी',
  },
}

const I18nContext = createContext({ lang: 'en', setLang: () => {}, t: STRINGS.en })

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('ag_lang') || 'en')
  const t = useMemo(() => STRINGS[lang] || STRINGS.en, [lang])
  const value = useMemo(() => ({ lang, setLang: (l) => { localStorage.setItem('ag_lang', l); return setLang(l) }, t }), [lang, t])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  return useContext(I18nContext)
}


