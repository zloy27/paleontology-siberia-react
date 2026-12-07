import { useEffect, useRef, useState } from 'react'
import logo from '../../../assets/imagens/logo.svg'
import './Header.scss'

const menuItems = [
    { label: 'Что покупаем', href: '#buy' },
    { label: 'Как продать', href: '#process' },
    { label: 'О компании', href: '#about' },
    { label: 'Галерея', href: '#gallery' },
]
export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const menuButtonRef = useRef(null)
    const closeButtonRef = useRef(null)

    useEffect(() => {
        if (!isMenuOpen) return

        const mobileViewport = window.matchMedia('(max-width: 62rem)')
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        closeButtonRef.current?.focus({ preventScroll: true })

        function handleViewportChange(event) {
            if (!event.matches) setIsMenuOpen(false)
        }

        mobileViewport.addEventListener('change', handleViewportChange)

        return () => {
            document.body.style.overflow = previousOverflow
            mobileViewport.removeEventListener('change', handleViewportChange)
        }
    }, [isMenuOpen])

    function closeMenu() {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus({ preventScroll: true })
    }

    function handleMenuKeyDown(event) {
        if (!isMenuOpen) return

        if (event.key === 'Escape') {
            event.preventDefault()
            closeMenu()
        }

        if (event.key !== 'Tab') return

        const controls = event.currentTarget.querySelectorAll('button, a[href]')
        const first = controls[0]
        const last = controls[controls.length - 1]

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault()
            last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first.focus()
        }
    }

    function handleSectionClick(event) {
        if (!isMenuOpen) return

        setIsMenuOpen(false)
        const section = document.getElementById(event.currentTarget.hash.slice(1))
        if (!section) return

        if (!section.hasAttribute('tabindex')) {
            section.setAttribute('tabindex', '-1')
            section.addEventListener('blur', () => section.removeAttribute('tabindex'), { once: true })
        }

        section.focus({ preventScroll: true })
    }

    return (
        <header className="header" data-menu-open={isMenuOpen}>
            <div className="header__inner">
                <div className="header__info">
                    <img src={logo} alt="" className="header__logo" />
                    <div className="header__info--text">
                        <p className="header__info--name">Палеонтология Сибири</p>
                        <p className="header__info--place">
                            Кемерово · Работаем по всей России
                        </p>
                    </div>
                </div>
                <button
                    className="header__menu-toggle"
                    type="button"
                    ref={menuButtonRef}
                    aria-label="Открыть меню"
                    aria-controls="header-menu"
                    aria-expanded={isMenuOpen}
                    aria-haspopup="dialog"
                    onClick={() => setIsMenuOpen(true)}
                >
                    <span className="header__menu-icon" aria-hidden="true" />
                </button>
                <div className="header__backdrop" aria-hidden="true" onClick={closeMenu} />
                <div
                    className="header__menu"
                    id="header-menu"
                    role={isMenuOpen ? 'dialog' : undefined}
                    aria-modal={isMenuOpen || undefined}
                    aria-labelledby={isMenuOpen ? 'header-menu-title' : undefined}
                    onKeyDown={handleMenuKeyDown}
                >
                    <div className="header__menu-top">
                        <span id="header-menu-title">Меню</span>
                        <button
                            className="header__menu-close"
                            type="button"
                            ref={closeButtonRef}
                            aria-label="Закрыть меню"
                            onClick={closeMenu}
                        >
                            <span aria-hidden="true">×</span>
                        </button>
                    </div>
                    <nav aria-label="Основная навигация">
                        <ul className="header__contacts--ul">
                            {menuItems.map((item) => (
                                <li key={item.href} className="header__contacts--li">
                                    <a href={item.href} onClick={handleSectionClick}>{item.label}</a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className="header__contacts">
                        <a href="tel:+79609344546" className="header__contacts--phone">
                            +7 960 934-45-46
                        </a>
                        <a href="https://wa.me/79609344546" className="header__contacts--towrite">
                            Написать
                        </a>
                    </div>
                </div>
            </div>
        </header>
    )
}
