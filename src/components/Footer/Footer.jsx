import './Footer.scss'

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="site-footer__grid">
                <div>
                    <h2 className="site-footer__label">Компания</h2>
                    <p className="site-footer__name">Палеонтология Сибири</p>
                    <p className="site-footer__line">
                        Покупка бивня мамонта и фрагментов для собственного производства.
                    </p>
                </div>
                <div>
                    <h2 className="site-footer__label">Связаться</h2>
                    <p className="site-footer__line"><a href="tel:+79609344546">+7 960 934-45-46</a></p>
                    <p className="site-footer__line"><a href="https://wa.me/79609344546">WhatsApp</a></p>
                    <p className="site-footer__line"><a href="https://t.me/odnoceloe21">Telegram</a></p>
                </div>
                <div>
                    <h2 className="site-footer__label">Почта</h2>
                    <p className="site-footer__line">
                        <a href="mailto:nailgunprk@mail.ru">nailgunprk@mail.ru</a>
                    </p>
                    <p className="site-footer__line">На связи в любое время</p>
                </div>
                <div>
                    <h2 className="site-footer__label">География</h2>
                    <p className="site-footer__line">Кемерово</p>
                    <p className="site-footer__line">Работаем по всей России</p>
                </div>
            </div>
            <p className="site-footer__copyright">© 2007–2026 Палеонтология Сибири</p>
        </footer>
    )
}
