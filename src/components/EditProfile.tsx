import React from "react";
import { getValidationError } from '../utils/validation';

//интерфейс пропсов
interface EditProfileProps {
  onClose: () => void;//функция закрытия беез параметров
  onSave: (name: string, description: string) => void;
  currentName: string;
  currentDescription: string;
}

interface EditProfileState {
  nameError: string;
  descriptionError: string;
  isFormValid: boolean;
  isLoading: boolean;
}

export class EditProfile extends React.Component<EditProfileProps, EditProfileState> {
  
  //ссылка на сами элементы
  private nameInput = React.createRef<HTMLInputElement>();
  private descInput = React.createRef<HTMLInputElement>();
//кастомные ошиьки на профиле имени 
  constructor(props: EditProfileProps) {
    super(props);
    this.state = {
      nameError: "",
      descriptionError: "",
      isFormValid: false,
      isLoading: false
    };
  }



  // componentDidMount() {
    
  //   //значения из пропс
  //   if (this.nameInput.current && this.descInput.current) {
  //     this.nameInput.current.value = this.props.currentName;
  //     this.descInput.current.value = this.props.currentDescription;
  //   }
  //   this.setState({
  //     nameError: "",
  //     descriptionError: "",
  //     isFormValid: false
  //   });
  // }

  // componentWillUnmount() {
  //   document.removeEventListener('keydown', this.handleEscClose);
  // }


  // handleEscClose = (e: KeyboardEvent) => {
  //   //проверяем что у него есть класс и он активен
  // const popup = document.querySelector('.popup_is-opened');
  //     if (popup) {
  //       this.props.onClose();
  //     }
  // }

  //текущие значения пропсов
  componentDidMount() {
    
   

    if (this.nameInput.current && this.descInput.current) {
      this.nameInput.current.value = this.props.currentName;
      this.descInput.current.value = this.props.currentDescription;
      this.handleValidation();
    }

    this.setState({
      nameError: "",
      descriptionError: "",
      isFormValid: false
    });
  }

//   componentDidUpdate(prevProps: EditProfileProps) {
//   if (prevProps.currentName !== this.props.currentName || 
//       prevProps.currentDescription !== this.props.currentDescription) {
    
//     if (this.nameInput.current && this.descInput.current) {
//       this.nameInput.current.value = this.props.currentName;
//       this.descInput.current.value = this.props.currentDescription;
//       this.handleValidation();
//     }

    
//   }
// }

  //  componentDidUpdate() {
  //   if (this.nameInput.current && this.descInput.current) {
  //     this.nameInput.current.value = this.props.currentName;
  //     this.descInput.current.value = this.props.currentDescription;
  //     this.handleValidation();
  //   }
  // }
  

  //закрытие по кнопке
  componentWillUnmount() {
    document.removeEventListener('keydown', this.handleEscClose);
  }

  handleEscClose = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      this.props.onClose();  // ← без всяких проверок
    }
  }

  //валидация вызывается при каждом символе так как:
  //onInput={this.handleValidation}  
  handleValidation = () => {
    const nameInput = this.nameInput.current;
    const descInput = this.descInput.current;
    
    if (!nameInput || !descInput) return;
    //находим ошмбки
    const nameError = getValidationError(nameInput);
    const descriptionError = getValidationError(descInput);

    // нужно чтобы точно что-то поменялось
    const isChanged = nameInput.value !== this.props.currentName ||
      descInput.value !== this.props.currentDescription;

    // форма валидна, если нет ошибок И были изменения
    const isFormValid = 
      nameError === "" && 
      descriptionError === "" && 
      isChanged;

    this.setState({
      nameError,
      descriptionError,
      isFormValid
    });
    console.log('isChanged:', isChanged, 'isFormValid:', isFormValid);
  }

  //когда нажмётся кнопочка сабмита появится эта функция
  handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (this.state.isFormValid && this.nameInput.current && this.descInput.current) {
      
      this.setState({ isLoading: true });//показывает Удалени....

      this.props.onSave(this.nameInput.current.value, this.descInput.current.value);//на сохранение уйдёт
    }
  }

  // componentDidUpdate(prevProps: EditProfileProps) {
  //   if (prevProps.isOpen !== this.props.isOpen && !this.props.isOpen) {
  //     this.setState({ isLoading: false });
  //   }
  // }
  //кнопки будут блокироваться если у нас невалидна или же мы в состоянии загрузки
  render() {
    const { isLoading } = this.state;
    return (
      <div className="popup popup_type_edit popup_is-opened">
        <div className="popup__content">
          <button 
            type="button" 
            className="popup__close" 
            onClick={this.props.onClose}
          />
          <h3 className="popup__title">Редактировать профиль</h3>
          
          <form 
            className="popup__form" 
            name="edit-profile" 
            onSubmit={this.handleSubmit}
            noValidate
          >
            <label className="popup__label">
              <input
                ref={this.nameInput}
                type="text"
                name="user-name"
                className={`popup__input ${this.state.nameError ? 'popup__input_type_error' : ''}`}
                placeholder="Имя"
                
                onInput={this.handleValidation}
                onBlur={this.handleValidation}
                required
                minLength={2}
                pattern="^[A-Za-zА-Яа-яЁё\s-]+$"
                data-error-message="Разрешены только латинские, кириллические буквы, знаки дефиса и пробелы"
              />
              {this.state.nameError && (
                <span className="popup__error popup__error_visible">
                  {this.state.nameError}
                </span>
              )}
            </label>
            
            <label className="popup__label">
              <input
                ref={this.descInput}
                type="text"
                name="user-description"
                className={`popup__input ${this.state.descriptionError ? 'popup__input_type_error' : ''}`}
                placeholder="О себе"
                defaultValue={this.props.currentDescription}
                onInput={this.handleValidation}
                onBlur={this.handleValidation}
                required
                minLength={2}
                pattern="^[A-Za-zА-Яа-яЁё\s-]+$"
                data-error-message="Разрешены только латинские, кириллические буквы, знаки дефиса и пробелы"
              />
              {this.state.descriptionError && (
                <span className="popup__error popup__error_visible">
                  {this.state.descriptionError}
                </span>
              )}
            </label>
            
            <button 
              type="submit" 
              className={`popup__button ${!this.state.isFormValid || isLoading ? 'popup__button_disabled' : ''}`}
              disabled={!this.state.isFormValid || isLoading}
            >
              {isLoading ? 'Сохранение...' : 'Сохранить'}
            </button>
          </form>
        </div>
      </div>
    );
  }
}