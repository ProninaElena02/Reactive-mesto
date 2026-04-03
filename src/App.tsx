import React from "react";//сам  реакт
import { Profile } from "./components/Profile";//все вещи из components
import { EditProfile } from "./components/EditProfile";
import { Avatar } from "./components/Avatar";
import mainLogo from './assets/logo.svg';
import profileAvatar from './styles/images/avatar.jpg';//аватарка по умолчанию
import './styles/index.css';//стили
import type { IUserData, ICardData } from './utils/api';
import { ConfirmPopup } from './components/ConfirmPopup';

//работа с апи
import { 
  getUserInfo, 
  setUserInfo, 
  setUserAvatar, 
  getCardList, 
  addNewCard, 
  deleteCard, 
  changeLikeCardStatus
} from './utils/api';

import { AddPlacePopup  as AddCardPopup } from './components/AddPlacePopup' ;
import { ImagePopup } from './components/ImagePopup';

import { Card } from "./components/Card";
import { StatisticsPopup } from './components/StatisticsPopup';


//с этим интерфейсом работает класс
interface AppState {
  //флаги для закрытия и открытия попапов
  isEditProfileVisible: boolean;
  isAvatarVisible: boolean;
  ///?
  isAddCardVisible: boolean;      
  isImagePopupOpen: boolean;    
  isConfirmPopupOpen: boolean; //подтверждение удаления карточеи

  userName: string;
  userDescription: string;
  avatarUrl: string;
  cards: ICardData[];
  //выбраные или невыбранные объекты
  selectedCard: ICardData | null;
  cardToDelete: ICardData | null;
  currentUser: IUserData | null;
  isStatsPopupOpen: boolean;//статистика
}

class App extends React.Component<{}, AppState> {
  //реакт компонент то есть имеет :  setState(), forceUpdate(),props
  constructor(props: {}) {
    super(props);
    this.state = {
      //изначально все попапы закрыты

      isEditProfileVisible: false,//для редактирования
      isAvatarVisible: false,

      //карточки
      isAddCardVisible: false,      
      isImagePopupOpen: false,       
      isConfirmPopupOpen: false,

      userName: "Жак-Ив Кусто",
      userDescription: "Исследователь океана",
      avatarUrl: profileAvatar,//ссылка на аватар из импорта
      cards: [],
      selectedCard: null,   //this.state.selectedCard - будем проверять и если оно не nuul, то выводит буде  или удалять         
      cardToDelete: null,      
      currentUser: null,
      isStatsPopupOpen: false//статистика
    };
  }

  // на изменение профиля тыкнул пользователь
  handleEditProfileClick = () => {
    this.setState({ isEditProfileVisible: true });
  }
  // на аатерке тыкнул пользователь
  handleAvatarClick = () => {
    this.setState({ isAvatarVisible: true });
  }

  //именно эту функцию мы передаём в качестве параметра функции интерфейса из всяких компонентов
  // закрыть все модальные окна
  closeAllPopups = () => {
    this.setState({ 
      isEditProfileVisible: false, 
      isAvatarVisible: false, 
      isAddCardVisible: false,      
      isImagePopupOpen: false,       
      isConfirmPopupOpen: false, 
      isStatsPopupOpen: false,    
      selectedCard: null,            
      cardToDelete: null 
    });
  }

  // для апи

  //это функция onSave из едит  профиль
  //мет
  handleUpdateUser = (name: string, desc: string) => {
    //делаем патч запрос к серверу
    setUserInfo(name, desc)
    .then((userData) => {
      this.setState({
        userName: userData.name,
        userDescription: userData.about,
      });
      //после того как замкнулся круг общения с сервером мы закрываем попап
      this.closeAllPopups();
    })
    .catch((err) => console.error(`Ошибка профиля: ${err}`));
  }


  //Аватар
  //мет
  handleUpdateAvatar = (url: string) => {
    setUserAvatar(url)//строка
    .then((userData) => {
      this.setState({ avatarUrl: userData.avatar });
      this.closeAllPopups();
    })
     .catch((err) => {
      console.error(`Ошибка аватара: ${err}`);
      throw err; //
    });
  }

  //данные которые сами загружаются получая данные с сервера заменя стандартные данные на реальные
  //это работа с апи
  //мет
  componentDidMount() {
    getUserInfo()//апи
      .then((userData) => {
        this.setState({
          userName: userData.name,
          userDescription: userData.about,
          avatarUrl: userData.avatar,
          currentUser: userData 
        });
      })
      .catch((err) => console.log(`Ошибка при загрузке данных: ${err}`));
    
    getCardList()//апи
      .then((cards) => {//получили карточки и положили их
        this.setState({ cards });
      })
      .catch((err) => console.log(`Ошибка карточки: ${err}`));
      
  }

  //Картнка

  // ICardData находится в api
  handleCardClick = (card: ICardData) => {
    // открыть попап с картинкой и это передаётся компоненту
    //но отправится в нужную функцию оно в render
    //а тут установим состояния
    this.setState({
      selectedCard: card,
      isImagePopupOpen: true
    });
  };

  //лайк
  handleCardLike = (card: ICardData) => {
    //проверка на нул
      if (!this.state.currentUser) return;
    const isLiked = card.likes.some(like => like._id === this.state.currentUser?._id);//определяем есть ли наш лайк и его надо убрать или поставить
    
    changeLikeCardStatus(card._id, isLiked)//апи так как отправляем запрос насервер
      .then((newCard) => {//карточка получается перерисуется
        this.setState((prevState) => ({
          cards: prevState.cards.map(c => c._id === card._id ? newCard : c)//надо идти по массиву и искать ту что лайкнули
        }));
      })
      .catch(err => console.log(err));
  };

  //через попап ниже
  //handleCardDelete это тут как onCardDelete
  handleCardDelete = (card: ICardData) => {
    // откорется попап подтверждения именно эту функцию мы вызываем в рендер
    this.setState({
      cardToDelete: card,//запомнить карточку
      isConfirmPopupOpen: true//появился попап
    });
  };

  handleAddCardSubmit = (name: string, link: string) => {
    addNewCard(name, link)
      .then((newCard) => {
        this.setState((prevState) => ({
          cards: [newCard, ...prevState.cards],
          isAddCardVisible: false
        }));
      })
      .catch((err) => console.error(`Ошибка добавления карточки: ${err}`));
  }

  //удаление
  // handleConfirmDelete = () => { if (!this.state.cardToDelete) return;

  //   deleteCard(this.state.cardToDelete._id)
  //     .then(() => {
  //       this.setState((prevState) => ({
  //         cards: prevState.cards.filter(c => c._id !== prevState.cardToDelete?._id),
  //         isConfirmPopupOpen: false,//
  //         cardToDelete: null
  //       }));
  //     })
  //     .catch((err) => console.error(`Ошибка удаления: ${err}`));
  // }

  //подтверждение удаления
  handleConfirmDelete = () => {//теперь тут промис
  if (!this.state.cardToDelete) return Promise.reject();
  
  return deleteCard(this.state.cardToDelete._id)//апи
    .then(() => {
      this.setState((prevState) => ({
        cards: prevState.cards.filter(c => c._id !== prevState.cardToDelete?._id),
        isConfirmPopupOpen: false,
        cardToDelete: null
      }));
    });
}



  //открыть статичтсику
  handleOpenStats = () => {
    this.setState({ isStatsPopupOpen: true });
  }


  render() {
    return (
      <div className="page"> 
        <header className="header page__section">
          <h1 className="profile__title profile"> 
            REACTive&nbsp;
          </h1> 
          <img
            src={mainLogo}
            alt="Логотип проекта место"
            className="logo header__logo"
            onClick={this.handleOpenStats}
            style={{ cursor: 'pointer' }}
          />
        </header>
        
        <main className="content">
          {/* Здесь будет компонент Profile */}
          <Profile 
            name={this.state.userName}
            description={this.state.userDescription}
            avatar={this.state.avatarUrl}
            onEditProfile={this.handleEditProfileClick}
            onEditAvatar={this.handleAvatarClick}

            //
            onAddPlace={() => this.setState({ isAddCardVisible: true })}
          />
          <section className="places page__section">
            <ul className="places__list">
              {this.state.cards.map(card => (
                <Card
                  key={card._id}
                  card={card}
                  onCardClick={this.handleCardClick}
                  onCardLike={this.handleCardLike}
                  onCardDelete={this.handleCardDelete}
                  currentUserId={this.state.currentUser?._id}
                />
              ))}
            </ul>
          </section>
        </main>
        
        <footer className="footer page__section">
          <p className="footer__copyright">© 2025 Mesto Russia</p>
        </footer>
        {/* {если isEditProfileVisible = true то запустится отрисовка этой части} */}
        {this.state.isEditProfileVisible && (
          <EditProfile 
            currentName={this.state.userName}
            currentDescription={this.state.userDescription}
            onClose={this.closeAllPopups}
            onSave={this.handleUpdateUser}
          />
        )}

        {this.state.isAvatarVisible && (
          <Avatar 
            onClose={this.closeAllPopups}
            onSave={this.handleUpdateAvatar}
          />
        )}

        <AddCardPopup 
          isOpen={this.state.isAddCardVisible}
          onClose={this.closeAllPopups}
          onAddPlace={this.handleAddCardSubmit}
        />
        <ImagePopup 
          card={this.state.selectedCard}
          onClose={this.closeAllPopups}
        />
        <ConfirmPopup 
          isOpen={this.state.isConfirmPopupOpen}
          onClose={this.closeAllPopups}
          onConfirm={this.handleConfirmDelete}
        />

        <StatisticsPopup 
          isOpen={this.state.isStatsPopupOpen}
          onClose={this.closeAllPopups}
          cards={this.state.cards}
          currentUser={this.state.currentUser}
        />

      </div>
    );
  }
}

export default App;