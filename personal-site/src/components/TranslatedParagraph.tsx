import { useTranslation } from 'react-i18next'
import { languages, type TranslationKey } from '../i18n'

// Stack translations in one grid cell so the longest one sets the height at any width.
function TranslatedParagraph({ textKey }: { textKey: TranslationKey }) {
  const { t, i18n } = useTranslation()

  return (
    <p className="translation">
      {languages.map(({ code }) => (
        <span key={code} lang={code} aria-hidden={i18n.resolvedLanguage !== code}>
          {t(textKey, { lng: code })}
        </span>
      ))}
    </p>
  )
}

export default TranslatedParagraph
