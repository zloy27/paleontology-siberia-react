import './Hero.scss'

export default function Hero() {
    return (
        <section className="hero" aria-labelledby="hero-title">
            <div className="hero_block-info">
                <div className="hero__heading">
                    <p className="hero__buy">Покупка и переработка с 2007 года</p>
                    <h1 className="hero__title" id="hero-title">
                        <span className="hero__subtitle">Приобретаем</span>{' '}
                        Бивень мамонта
                    </h1>
                </div>
                <div className="hero__details">
                    <p className="hero__info">
                        Покупаем цельные бивни и фрагменты любого веса и качества.
                        Белые, жёлтые, коричневые, треснувшие и ломаные — оценим по фотографии за 10–15 минут.
                    </p>
                    <div className="hero__links">
                        <a href="https://wa.me/79609344546" className="hero__estimation">
                            Отправить фото на оценку
                        </a>
                        <a href="tel:+79609344546" className="hero__call">Позвонить</a>
                    </div>
                    <ul className="hero__characteristics">
                        <li className="hero__characteristic">Честная оценка</li>
                        <li className="hero__characteristic">Собственное производство</li>
                        <li className="hero__characteristic">Доставку оплачиваем мы</li>
                    </ul>
                </div>
            </div>
            <p className="hero__photo-note">
                <strong>Цельный бивень мамонта</strong>
                <span>Реальная фотография приобретения</span>
            </p>
        </section>
    )
}
