import wholeTusk from '../../../assets/imagens/gallery-whole.jpg';
import trunkTusk from '../../../assets/imagens/gallery-trunk.jpg';
import assortedTusks from '../../../assets/imagens/gallery-assortment.jpg';
import whiteMaterial from '../../../assets/imagens/gallery-white.jpg';
import tuskFragments from '../../../assets/imagens/gallery-fragments.jpg';
import brownMaterial from '../../../assets/imagens/gallery-brown.jpg';

const galleryColumns = [
    {
        id: 'left',
        photos: [
            {
                id: 'whole',
                src: wholeTusk,
                title: 'Цельный бивень',
                description: 'Крупное приобретение',
                alt: 'Цельный бивень мамонта',
                width: 1280,
                height: 720
            },
            {
                id: 'trunk',
                src: trunkTusk,
                title: 'Крупные экземпляры',
                description: 'Выезжаем при большом объёме',
                alt: 'Крупный бивень мамонта в багажнике автомобиля',
                width: 960,
                height: 1280
            }
        ]
    },
    {
        id: 'center',
        photos: [
            {
                id: 'assortment',
                src: assortedTusks,
                title: 'Разный размер и цвет',
                description: 'Рассматриваем любое качество',
                alt: 'Несколько бивней мамонта разного размера и цвета',
                width: 960,
                height: 1280
            },
            {
                id: 'white',
                src: whiteMaterial,
                title: 'Белый цвет',
                description: 'Оцениваем состояние и качество материала',
                alt: 'Два светлых среза бивня мамонта, один с рулеткой',
                width: 472,
                height: 284
            }
        ]
    },
    {
        id: 'right',
        photos: [
            {
                id: 'fragments',
                src: tuskFragments,
                title: 'Партии и фрагменты',
                description: 'Покупаем материал любого веса',
                alt: 'Партия фрагментов бивней мамонта на рабочем столе',
                width: 1280,
                height: 960
            },
            {
                id: 'brown',
                src: brownMaterial,
                title: 'Коричневый материал',
                description: 'Покупаем материал любого цвета и состояния',
                alt: 'Два коричневых среза бивня мамонта',
                width: 347,
                height: 448
            }
        ]
    }
];

export default galleryColumns;
