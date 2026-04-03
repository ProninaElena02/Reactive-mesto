import React from "react";

import { getValidationError } from '../utils/validation';
//входные данные пропсы
interface AvatarProps {
  onClose: () => void;
  onSave: (url: string) =>void;
}

//! описываем состояние
interface AvatarState {
  urlError: string;
  isFormValid: boolean;
  isLoading: boolean;
}


export class Avatar extends React.Component<AvatarProps, AvatarState> {
  private avatarInput = React.createRef<HTMLInputElement>();
  //!

  //создали состояние
  constructor(props: AvatarProps) {
    super(props);
    this.state = {
      urlError: "",
      isFormValid: false,
      isLoading: false
    };
  }

  componentDidMount() { 
    //слушатель
     document.addEventListener('keydown', this.handleEscClose);

    // состояние сбрасываетсяы при открытии
     if (this.avatarInput.current) {
      this.avatarInput.current.value = "";
    }
    this.setState({
      urlError: "",
      isFormValid: false,
      isLoading: false
    });
  }
  
//для валидации
  handleValidation = () => {
    const input = this.avatarInput.current;
    if (!input) return;

    const error = getValidationError(input);
    const isValid = error === "" && input.value.trim() !== "";

    this.setState({
      urlError: error,
      isFormValid: isValid
    });
  }
//отправка
  handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (this.avatarInput.current && this.avatarInput.current.value) {
      this.setState({ isLoading: true });//сохранение
      this.props.onSave(this.avatarInput.current.value);
    }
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


  //  componentDidUpdate(prevProps: AvatarProps) {
  //   if (prevProps.isOpen !== this.props.isOpen && !this.props.isOpen) {
  //     this.setState({ isLoading: false });
  //   }
  // }

  render() {
    const { isLoading, urlError, isFormValid } = this.state;
    return (
      <div className="popup popup_type_avatar popup_is-opened">
        <div className="popup__content">
          <button 
            type="button" 
            className="popup__close" 
            onClick={this.props.onClose}
          />
          <h3 className="popup__title">Обновить аватар</h3>
          
          <form 
            className="popup__form" 
            name="edit-avatar" 
            onSubmit={this.handleSubmit}
            noValidate
          >
            <label className="popup__label">
              <input
                ref={this.avatarInput}
                type="url"
                name="avatar"
                className={`popup__input ${this.state.urlError ? 'popup__input_type_error' : ''}`}
                placeholder="https://example.com/avatar.jpg"
                onInput={this.handleValidation}
                onBlur={this.handleValidation}
                required
              />
              {this.state.urlError && (
                <span className="popup__error popup__error_visible">
                  {this.state.urlError}
                </span>
              )}
            </label>
            <button 
              type="submit" 
              className={`popup__button ${!isFormValid || isLoading ? 'popup__button_disabled' : ''}`}
              disabled={!isFormValid || isLoading}
            >
              {isLoading ? 'Сохранение...' : 'Сохранить'}
            </button>
          </form>
        </div>
      </div>
    );
  }
}