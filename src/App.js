import { useState, useEffect } from 'react';
import './styles.css';

import Searchbar from './components/Searchbar';
import ImageGallery from './components/ImageGallery';
import Button from './components/Button';
import Loader from './components/Loader';
import Modal from './components/Modal';

const api_key = '53820652-6964ef6fc2797102960f5b7d7';

export default function App() {
  const [query, setQuery] = useState('');
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [modalImage, setModalImage] = useState(null);

  useEffect(() => {
    if (!query) return;

    setLoading(true);

    fetch(
      `https://pixabay.com/api/?q=${query}&page=${page}&key=${api_key}&image_type=photo&orientation=horizontal&per_page=12`
    )
      .then(res => res.json())
      .then(data => {
        setImages(prev => [...prev, ...data.hits]);
      })
      .finally(() => setLoading(false));
  }, [query, page]);

  const handleSearch = value => {
    setQuery(value);
    setImages([]);
    setPage(1);
  };

  return (
    <>
      <Searchbar onSubmit={handleSearch} />
      <ImageGallery images={images} onClick={setModalImage} />
      {loading && <Loader />}
      {images.length > 0 && !loading && (
        <Button onClick={() => setPage(page + 1)} />
      )}
      {modalImage && (
        <Modal image={modalImage} onClose={() => setModalImage(null)} />
      )}
    </>
  );
}
