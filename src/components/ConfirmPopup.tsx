import React from "react";

interface ConfirmPopupProps {
  isOpen: boolean;
  onClose: () => void;//когда закрыли сюда попадёт closeAllPopups
  onConfirm: () => void;//когда сказали удалять а сюда handleConfirmDelete
}

interface ConfirmPopupState {
  isLoading: boolean;
}

export class ConfirmPopup extends React.Component<ConfirmPopupProps, ConfirmPopupState> {
  constructor(props: ConfirmPopupProps) {
    super(props);
    this.state = {
      isLoading: false 
    };
  }

  //мы слушаем esc но только кода открыт попап а потом перестаём
  componentDidMount() {
    document.addEventListener('keydown', this.handleEscClose);
  }
  componentWillUnmount() {
    document.removeEventListener('keydown', this.handleEscClose);
  }

  // сбрасываем isLoading если закрытие
  //prevProps - предыдущие пропсы
  //мы его запускаем сразу как работаем тут


  componentDidUpdate(prevProps: ConfirmPopupProps) {
    // если попап закрылся надо поменять кнопку
    if (prevProps.isOpen && !this.props.isOpen) {
      this.setState({ isLoading: false });
    }
  }

  //кнопка эскейп
  handleEscClose = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      this.props.onClose();
    }
  }
//это хорошее 
  // handleConfirm = () => {
  //   this.setState({ isLoading: true });//установили на Удаление..
  //   this.props.onConfirm();//вызвали handleConfirmDelete
  // }
//а вот это если с промисом удаляем
handleConfirm = () => {
  this.setState({ isLoading: true });
  Promise.resolve(this.props.onConfirm())
    .finally(() => {
      this.setState({ isLoading: false });
    });
}



  //там кнопка блокируется через флаг загрузки isLoading
  render() {
    const { isOpen, onClose } = this.props;
    const { isLoading } = this.state;

    if (!isOpen) return null;

    return (
      <div className="popup popup_type_confirm popup_is-opened">
        <div className="popup__content popup__content_type_confirm">
          <button 
            type="button" 
            className="popup__close" 
            onClick={onClose}
            disabled={isLoading}
          />

          <h3 className="popup__title">Вы уверены?</h3>
          <button 
            type="button" 
            className="popup__button popup__button_type_confirm"
            onClick={this.handleConfirm}
            disabled={isLoading}
          >
            {isLoading ? 'Удаление...' : 'Да'}
          </button>
        </div>
      </div>
    );
  }
}



// import React from "react";

// interface ConfirmPopupProps {
//   isOpen: boolean;
//   onClose: () => void;//когда закрыли
//   onConfirm: () => void;//когда сказали удалять
//   cardName?: string;
// }

// interface ConfirmPopupState {
//   isLoading: boolean;
// }

// export class ConfirmPopup extends React.Component<ConfirmPopupProps, ConfirmPopupState> {
//   constructor(props: ConfirmPopupProps) {
//     super(props);
//     this.state = {
//       isLoading: false 
//     };
//   }

//   componentDidMount() {
//     document.addEventListener('keydown', this.handleEscClose);
//   }

//   componentWillUnmount() {
//     document.removeEventListener('keydown', this.handleEscClose);
//   }

//   // сбрасываем isLoading если закрытие
//   //prevProps - предыдущие пропсы
//   //мы его запускаем сразу как работаем тут
//   componentDidUpdate(prevProps: ConfirmPopupProps) {
//     // если попап закрылся надо поменять кнопку
//     if (prevProps.isOpen && !this.props.isOpen) {
//       this.setState({ isLoading: false });
//     }
//   }

//   //кнопка эскейп
//   handleEscClose = (e: KeyboardEvent) => {
//     if (e.key === 'Escape') {
//       this.props.onClose();
//     }
//   }

//   handleConfirm = () => {
//     this.setState({ isLoading: true });
//     this.props.onConfirm();
//   }

//   render() {
//     const { isOpen, onClose, cardName } = this.props;
//     const { isLoading } = this.state;

//     if (!isOpen) return null;

//     return (
//       <div className="popup popup_type_confirm popup_is-opened">
//         <div className="popup__content popup__content_type_confirm">
//           <button 
//             type="button" 
//             className="popup__close" 
//             onClick={onClose}
//             disabled={isLoading}
//           />
//           <h3 className="popup__title">Вы уверены?</h3>
//           {cardName && (
//             <p className="popup__subtitle">
//               Карточка: <strong>«{cardName}»</strong>
//             </p>
//           )}
//           <button 
//             type="button" 
//             className="popup__button popup__button_type_confirm"
//             onClick={this.handleConfirm}
//             disabled={isLoading}
//           >
//             {isLoading ? 'Удаление...' : 'Да'}
//           </button>
//         </div>
//       </div>
//     );
//   }
// }


//этот вариант