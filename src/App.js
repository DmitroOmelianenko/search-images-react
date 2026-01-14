import { Component } from 'react';
import './styles.css';

import Searchbar from './components/Searchbar';
import ImageGallery from './components/ImageGallery';
import Button from './components/Button';
import Loader from './components/Loader';
import Modal from './components/Modal';

const api_key = '53820652-6964ef6fc2797102960f5b7d7';

export default class App extends Component {
  state = {
    query: '',
    images: [],
    page: 1,
    loading: false,
    modalImage: null,
  };

  componentDidUpdate(prevProps, prevState) {
    // Якщо змінися запит або сторінка то робимо запит
    if (prevState.query !== this.state.query || prevState.page !== this.state.page) {
      this.fetchImages();
    }
  }

  fetchImages = () => {
    const { query, page } = this.state;
    this.setState({ loading: true });

    fetch(
      `https://pixabay.com/api/?q=${query}&page=${page}&key=${api_key}&image_type=photo&orientation=horizontal&per_page=12`
    )
      .then(res => res.json())
      .then(data => {
        this.setState(prevState => ({
          images: [...prevState.images, ...data.hits],
        }));
      })
      .finally(() => this.setState({ loading: false }));
  };

  handleSearch = value => {
    this.setState({
      query: value,
      images: [],
      page: 1,
    });
  };

  handleLoadMore = () => {
    this.setState(prevState => ({ page: prevState.page + 1 }));
  };

  setModalImage = url => {
    this.setState({ modalImage: url });
  };

  render() {
    const { images, loading, modalImage } = this.state;

    return (
      <>
        <Searchbar onSubmit={this.handleSearch} />
        <ImageGallery images={images} onClick={this.setModalImage} />
        
        {loading && <Loader />}
        
        {images.length > 0 && !loading && (
          <Button onClick={this.handleLoadMore} />
        )}
        
        {modalImage && (
          <Modal image={modalImage} onClose={() => this.setModalImage(null)} />
        )}
      </>
    );
  }
}
