import './About.scss'

function AboutFact(props) {
    return (
        <li className="about__fact">
            <p className="about__fact-title">{props.title}</p>
            <p className="about__fact-text">{props.text}</p>
        </li>
    )
}

export default function About() {
    return (
        <section className="about" id="about">
            <div className="about__company">
                <p className="about__subtitle">03 · О компании</p>
                <h2 className="about__title">Работаем напрямую, без посредников</h2>
                <p className="about__description">
                    «Палеонтология Сибири» работает с бивнем и зубами мамонта с 2007 года.
                    На собственном производстве в Кемерово изготавливаем бусы, чётки и накладки.
                </p>

                <ul className="about__facts">
                    <AboutFact title="С 2007 года" text="Большой опыт оценки материала" />
                    <AboutFact title="Свое производство" text="Покупаем напрямую для изделий" />
                    <AboutFact title="Высокие цены" text="Честно оцениваем каждую партию" />
                    <AboutFact title="Отзывы и фото" text="Покажем примеры приобретений" />
                </ul>
            </div>

            <aside className="about__delivery">
                <h3 className="about__delivery-title">Доставка по всей России</h3>
                <ul className="about__delivery-list">
                    <li>Принимаем отправления через ПЭК, КИТ и ЭНЕРГИЮ.</li>
                    <li>Расходы на доставку оплачиваем мы.</li>
                    <li>Выезд возможен при большом объёме в Кемеровской, Новосибирской и Красноярской областях.</li>
                    <li>Работаем ежедневно, связаться можно в любое удобное время.</li>
                </ul>
            </aside>
        </section>
    )
}
