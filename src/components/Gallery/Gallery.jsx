import { useRef, useState } from 'react';
import galleryColumns from './galleryPhotos.js';
import './Gallery.scss';

const firstPhoto = galleryColumns[0].photos[0];

function GalleryCard(props){
    const photo = props.photo;

    return (
        <figure className="gallery__card">
            <button
                className="gallery__open"
                type="button"
                onClick={() => props.onOpen(photo)}
                aria-label={'Открыть фотографию — ' + photo.title}
                aria-haspopup="dialog"
                aria-controls="gallery-dialog"
            >
                <img
                    className="gallery__photo"
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                />
            </button>
            <figcaption className="gallery__caption">
                <strong>{photo.title}</strong>
                <p>{photo.description}</p>
            </figcaption>
        </figure>
    )
};

export default function Gallery(){
    const dialogRef = useRef(null)
    const [selectedPhoto, setSelectedPhoto] = useState(firstPhoto)

    function openPhoto(photo){
        setSelectedPhoto(photo)
        dialogRef.current.showModal()
    }

    return (
        <section className="gallery" id='gallery'>
            <div className="gallery__head">
                <div>
                    <p className="gallery__subtitle">04 · Галерея</p>
                    <h2 className="gallery__title">Наши приобретения и производство</h2>
                </div>
                <p className="gallery__lead">Цельные бивни, фрагменты и срезы материала из наших приобретений.</p>
            </div>
            <div className="gallery__grid">
                {galleryColumns.map((column) => (
                    <div className="gallery__column" key={column.id}>
                        {column.photos.map((photo) => (
                            <GalleryCard
                                key={photo.id}
                                photo={photo}
                                onOpen={openPhoto}
                            />
                        ))}
                    </div>
                ))}
            </div>
            <p className="gallery__note">Все фотографии показаны в исходных пропорциях.</p>

            <dialog className="gallery__dialog" id="gallery-dialog" ref={dialogRef} aria-labelledby="gallery-dialog-title">
                <div className="gallery__dialog-top">
                    <h3 id="gallery-dialog-title">{selectedPhoto.title}</h3>
                    <form method="dialog">
                        <button className="gallery__close" type="submit">Закрыть</button>
                    </form>
                </div>
                <img
                    className="gallery__dialog-photo"
                    src={selectedPhoto.src}
                    alt={selectedPhoto.alt}
                    width={selectedPhoto.width}
                    height={selectedPhoto.height}
                />
            </dialog>
        </section>
    )
};
