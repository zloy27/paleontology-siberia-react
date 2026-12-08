import whiteMaterial from '../../../assets/imagens/gallery-white.jpg';
import yellowMaterial from '../../../assets/imagens/material-yellow.jpg';
import brownMaterial from '../../../assets/imagens/gallery-brown.jpg';
import crackedMaterial from '../../../assets/imagens/material-cracked.jpg';
import './Materials.scss';

function MaterialCard(props){
    return (
        <a className="materials__card" href={props.href} target="_blank" rel="noopener">
            {props.label}
        </a>
    )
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
                <MaterialCard label="Белый и светлый" href={whiteMaterial}/>
                <MaterialCard label="Желтый" href={yellowMaterial}/>
                <MaterialCard label="Коричневый" href={brownMaterial}/>
                <MaterialCard label="Треснувший и ломаный" href={crackedMaterial}/>
            </div>
        </section>
    ) 
};
