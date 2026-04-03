import React from "react";
import { getValidationError } from '../utils/validation';

interface AddPlacePopupProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPlace: (name: string, link: string) => void;
}

interface AddPlacePopupState {
  nameError: string;
  linkError: string;
  isFormValid: boolean;
  isLoading: boolean; 
}

export class AddPlacePopup extends React.Component<AddPlacePopupProps, AddPlacePopupState> {
  private nameInput = React.createRef<HTMLInputElement>();
  private linkInput = React.createRef<HTMLInputElement>();

  constructor(props: AddPlacePopupProps) {
    super(props);
    this.state = {
      nameError: "",
      linkError: "",
      isFormValid: false,
      isLoading: false
    };
  }

  // Закр по Esc
  componentDidMount() {
    document.addEventListener('keydown', this.handleEscClose);
  }
  componentWillUnmount() {
    document.removeEventListener('keydown', this.handleEscClose);
  }
  handleEscClose = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      this.props.onClose();
    }
  }


  // componentDidUpdate(prevProps: AddPlacePopupProps) {
  //   if (!prevProps.isOpen && this.props.isOpen) {//когда только открыли мы чистим эти поля
      
  //     if (this.nameInput.current && this.linkInput.current) {
  //       this.nameInput.current.value = "";
  //       this.linkInput.current.value = "";
  //     }
  //     this.setState({
  //       nameError: "",
  //       linkError: "",
  //       isFormValid: false,
  //       isLoading: false
  //     });
  //     document.addEventListener('keydown', this.handleEscClose);
  //   }
    
  //   if (prevProps.isOpen && !this.props.isOpen) {
  //     document.removeEventListener('keydown', this.handleEscClose);
  //   }
  // }

  

componentDidUpdate(prevProps: AddPlacePopupProps) {
  if (!prevProps.isOpen && this.props.isOpen) {//очищаем поля
    if (this.nameInput.current && this.linkInput.current) {
      this.nameInput.current.value = "";
      this.linkInput.current.value = "";
    }
    this.setState({
      nameError: "",
      linkError: "",
      isFormValid: false,
      isLoading: false
    });
  }
}




  handleValidation = () => {
    const nameInput = this.nameInput.current;
    const linkInput = this.linkInput.current;
    
    if (!nameInput || !linkInput) return;

    const nameError = getValidationError(nameInput);
    const linkError = getValidationError(linkInput);

    const isFormValid = 
      nameError === "" && 
      linkError === "" && 
      nameInput.value.trim() !== "" && 
      linkInput.value.trim() !== "";

    this.setState({
      nameError,
      linkError,
      isFormValid
    });
  }

  handleSubmit = (evt: React.FormEvent<HTMLFormElement>) => {
    evt.preventDefault();
    
    if (this.state.isFormValid && this.nameInput.current && this.linkInput.current) {
      
      this.setState({ isLoading: true });
      this.props.onAddPlace(//в функцию которую мы вызывали передаём
        this.nameInput.current.value,
        this.linkInput.current.value
      );
      // this.nameInput.current.value = "";
      // this.linkInput.current.value = "";
    }
  }

  render() {
    if (!this.props.isOpen) return null;
    const { isLoading, nameError, linkError, isFormValid } = this.state;
    return (
      <div 
        className="popup popup_type_add-card popup_is-opened" 
        
      >
        <div className="popup__content">
          <button 
            type="button" 
            className="popup__close" 
            onClick={this.props.onClose}
          />
          <h3 className="popup__title">Новое место</h3>
          
          <form 
            className="popup__form" 
            name="add-card" 
            onSubmit={this.handleSubmit}
            noValidate
          >
            <label className="popup__label">
              <input
                ref={this.nameInput}
                type="text"
                name="place-name"
                className={`popup__input ${this.state.nameError ? 'popup__input_type_error' : ''}`}
                placeholder="Название"
                onInput={this.handleValidation}
                onBlur={this.handleValidation}
                required
                minLength={2}
                maxLength={30}
              />
              {this.state.nameError && (
                <span className="popup__error popup__error_visible">
                  {this.state.nameError}
                </span>
              )}
            </label>
            
            <label className="popup__label">
              <input
                ref={this.linkInput}
                type="url"
                name="place-link"
                className={`popup__input ${this.state.linkError ? 'popup__input_type_error' : ''}`}
                placeholder="Ссылка на картинку"
                onInput={this.handleValidation}
                onBlur={this.handleValidation}
                required
              />
              {this.state.linkError && (
                <span className="popup__error popup__error_visible">
                  {this.state.linkError}
                </span>
              )}
            </label>
            
            {/* <button 
              type="submit" 
              className={`popup__button ${!this.state.isFormValid ? 'popup__button_disabled' : ''}`}
              disabled={!this.state.isFormValid}
            >
              Создать
            </button> */}
            <button 
              type="submit" 
              className={`popup__button ${!isFormValid || isLoading ? 'popup__button_disabled' : ''}`}
              disabled={!isFormValid || isLoading}
            >
              {isLoading ? 'Создание...' : 'Создать'}
            </button>
          </form>
        </div>
      </div>
    );
  }
}