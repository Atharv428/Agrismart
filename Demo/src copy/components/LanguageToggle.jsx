import { useI18n } from '../i18n'

export function LanguageToggle() {
  const { lang, setLang } = useI18n()
  return (
    <select aria-label="Language" value={lang} onChange={e=>setLang(e.target.value)} className="px-2 py-1.5 rounded-md border text-sm bg-transparent">
      <option value="en">EN</option>
      <option value="hi">HI</option>
      <option value="mr">MR</option>
    </select>
  )
}


