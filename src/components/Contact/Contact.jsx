import './Contact.scss'

export default function Contact() {
    return (
        <section className="contact" id="contact" aria-labelledby="contact-title">
            <div className="contact__panel">
                <div>
                    <h2 className="contact__title" id="contact-title">
                        Покажите находку — назовём цену
                    </h2>
                    <p className="contact__text">
                        Напишите в WhatsApp или Telegram и приложите фотографии.
                    </p>
                </div>
                <a className="contact__action" href="https://t.me/odnoceloe21">
                    Telegram @odnoceloe21
                </a>
            </div>
        </section>
    )
}
