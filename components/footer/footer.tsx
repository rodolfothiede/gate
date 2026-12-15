import Link from 'next/link'
import styles from '../../styles/components/Footer.module.css'
import { useTranslation } from 'next-i18next/pages'
import { useRouter } from 'next/router'
import ThemeToggle from '../theme-toggle/theme-toggle'

// Orden del botón de idioma: cada clic pasa al siguiente. Next pone siempre primero el
// idioma por defecto en router.locales, por eso el orden se fija aquí.
const LANGUAGE_ORDER = ['es', 'en', 'de']

const Footer = () => {
    const { i18n } = useTranslation('common')
    const { t } = useTranslation('navigator')
    const year = new Date().getFullYear()
    const router = useRouter()
    const currentLanguage = i18n.language
    const nextLanguage = LANGUAGE_ORDER[(LANGUAGE_ORDER.indexOf(currentLanguage) + 1) % LANGUAGE_ORDER.length]

    return (
        <footer className={styles.footer}>
            <div className={styles.copyright}>
                © {year} <span className={styles.heart}><i className="fa-solid fa-heart" title="Made with love."></i></span> | <Link href={router.asPath} locale={nextLanguage}><span className={styles.language}><i
                className="fa-solid fa-globe"></i> {currentLanguage}</span></Link> | <ThemeToggle label={t('theme')} light={t('theme_light')} dark={t('theme_dark')} />
            </div>
            <div className={styles.links}>
                <a href="https://gitlab.com/7-7-7-7-7-7" target="_blank" rel="noreferrer noopener"><i className={`${styles.gitlab} fa-brands fa-gitlab`}></i></a>
                <a href="https://github.com/rodolfothiede" target="_blank" rel="noreferrer noopener"><i className={`${styles.github} fa-brands fa-github`}></i></a>
                <a href="https://www.linkedin.com/in/rodolfo-thiede/" target="_blank" rel="noreferrer noopener"><i className={`${styles.linkedIn} fa-brands fa-linkedin`}></i></a>
            </div>
        </footer>
    )
}

export default Footer
