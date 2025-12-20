import ImageGalleryItem from './ImageGaleryItem';

export default function ImageGallery({ images, onClick }) {
  return (
    <ul className="gallery">
      {images.map(img => (
        <ImageGalleryItem
          key={img.id}
          image={img}
          onClick={onClick}
        />
      ))}
    </ul>
  );
}
