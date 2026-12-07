import './Materials.scss';

function MaterialCard(props){
    return <div className="materials__card">{props.label}</div>
};

export default function materials(){
    return (
        <section className="materials" id='buy'>
            <div className="materials__information">
                <p className="materials__subtitle">Любой материал имеет ценность</p>
                <h2 className="materials__title">Какие бивни мамонта мы покупаем</h2>{/*рекомендации яндекса*/}
                <p className="materials__p">
                    Покупаем бивни мамонта и фрагменты любого веса.
                    Цена зависит от состояния, цвета, трещин и наличия мелового слоя.
                    </p>
                <p className="materials__subP">
                    Не выбрасывайте материал из-за внешнего вида — 
                    пришлите фотографии, и мы оценим его бесплатно
                </p>
            </div>
            <div className="materials__colors">
                <MaterialCard label="Белый и светлый"/>
                <MaterialCard label="Желтый"/>
                <MaterialCard label="Коричневый"/>
                <MaterialCard label="Треснувший и ломаный"/>
            </div>
        </section>
    ) 
};
