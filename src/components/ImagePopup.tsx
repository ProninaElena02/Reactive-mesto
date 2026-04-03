import React from "react";
import type { ICardData } from "../utils/api";

interface ImagePopupProps {
  card: ICardData | null;
  onClose: () => void;
}

export class ImagePopup extends React.Component<ImagePopupProps> {

  
  //мы слушаем esc но только кода открыт попап а потом перестаём
  componentDidMount() {
    document.addEventListener('keydown', this.handleEscClose);
  }

  componentWillUnmount() {
    document.removeEventListener('keydown', this.handleEscClose);
  }

  //закрыть на кнопку
  handleEscClose = (evt: KeyboardEvent) => {
    if (evt.key === 'Escape') {
      this.props.onClose();
    }
  }


  render() {
    const { card, onClose } = this.props;

    if (!card) return null;

    return (
      <div 
        className="popup popup_type_image popup_is-opened"
      >
        <div className="popup__content popup__content_type_image">
          <button 
            type="button" 
            className="popup__close" 
            onClick={onClose}
          />
          <img 
            src={card.link} 
            alt={card.name} 
            className="popup__image"
          />
          <p className="popup__caption">{card.name}</p>
        </div>
      </div>
    );
  }
}