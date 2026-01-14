import { Component } from 'react';

export default class Modal extends Component {
  componentDidMount() {
    window.addEventListener('keydown', this.handleKeyDown);
  }

  componentWillUnmount() {
    window.removeEventListener('keydown', this.handleKeyDown);
  }

  handleKeyDown = e => {
    if (e.key === 'Escape') {
      this.props.onClose();
    }
  };

  render() {
    const { image, onClose } = this.props;
    return (
      <div className="overlay" onClick={onClose}>
        <div className="modal">
          <img src={image} alt="" />
        </div>
      </div>
    );
  }
}
