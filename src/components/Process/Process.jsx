import './Process.scss';

function ProcessStep(props){
    return (
        <li className="process__card">
            <span className="process__number" aria-hidden="true" />
            <h3 className="process__card-title">{props.title}</h3>
            <p className="process__card-text">{props.text}</p>
        </li>
    )
};

export default function Process(){
    return (
        <section className="process" id='process'>
            <p className="process__subtitle">02 · Оценка и продажа</p>
            <h2 className="process__title">Узнайте цену по фотографиям</h2>
            <p className="process__p">
                Отправьте материал с нескольких ракурсов — предварительную цену дадим за 10–15 минут.
            </p>
            <ol className="process__steps">
                <ProcessStep
                    title="Общий вид"
                    text="Сделайте фото фрагмента целиком с двух боковых сторон."
                />
                <ProcessStep
                    title="Торцы"
                    text="Сфотографируйте оба торца, чтобы была видна структура материала."
                />
                <ProcessStep
                    title="Размеры"
                    text="Приложите рулетку: нужны длина, диаметр и длина стакана."
                />
                <ProcessStep
                    title="Цена и оплата"
                    text="Сообщим оценку и отправим понятную инструкцию по отправке и оплате."
                />
            </ol>
            <p className="process__time">Среднее время оценки — 10–15 минут</p>
        </section>
    )
};
