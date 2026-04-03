import React from "react";
import type { ICardData, ICardsStats, IUserData } from "../utils/api";
//мы будем работать с пользователями и лайками
interface StatisticsPopupProps {
  isOpen: boolean;
  onClose: () => void;//закрыть все попапы
  cards: ICardData[];
  currentUser?: IUserData | null;
}

interface StatisticsPopupState {
  stats: ICardsStats | null;
  error: string | null;
}

export class StatisticsPopup extends React.Component<StatisticsPopupProps, StatisticsPopupState> {
  constructor(props: StatisticsPopupProps) {
    super(props);
    this.state = {
      stats: null,
      error: null
    };
  }

  // получение имени
  getUserNameById = (userId: string): string => {

    // идём по карточкам и ищем пользователя сравнивая айди
    for (const card of this.props.cards) {
      if (card.owner._id === userId) {
        return card.owner.name; 
      }
    }
    
    // ну или возвращаем айдишник
    return `${userId.slice(0, 8)}...`;
  };

  //сбор статистик
 collectStats = (cards: ICardData[]): ICardsStats => {
  const userLikesCount: Map<string, number> = new Map();
  let totalLikes = 0;
  
  cards.forEach(card => {
    totalLikes += card.likes.length;  // всего лайков
    
    const ownerId = card.owner._id;
    const likesOnCard = card.likes.length;
    
    const currentCount = userLikesCount.get(ownerId) || 0;
    userLikesCount.set(ownerId, currentCount + likesOnCard);//за каждую карточку + лайк
  });
  
  //ищем максимально большое кол-во
  let championId = '';//айдишник который храним
  let maxLikes = 0;
  userLikesCount.forEach((count, userId) => {
    if (count > maxLikes) {
      maxLikes = count;
      championId = userId;
    }
  });
  
  const championName = this.getUserNameById(championId);//получаем имя если еесть
  
  const popularCards = [...cards].sort((a, b) => b.likes.length - a.likes.length);
  
  return {
    totalUsers: userLikesCount.size,
    totalLikes: totalLikes,
    maxLikesFromOne: maxLikes,
    championName: championName,
    popularCards: popularCards.slice(0, 5)
  };
};

  //лучше так как есть иначе баги
  componentDidUpdate(prevProps: StatisticsPopupProps) {
    // если попап о открылся то обновляем
    if (!prevProps.isOpen && this.props.isOpen) {
      this.setState({ error: null });
      
      try {
        const stats = this.collectStats(this.props.cards);
        this.setState({
          stats
        });
      } catch (err) {
        console.error('Ошибка сбора статистики:', err);
        this.setState({
          error: 'Ошибка загрузки статистики'
        });
      }
    }
  }

  //закрыть по Escape
  componentDidMount() {
    document.addEventListener('keydown', this.handleEscClose);
  }

  componentWillUnmount() {
    document.removeEventListener('keydown', this.handleEscClose);
  }

  handleEscClose = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && this.props.isOpen) {
      this.props.onClose();
    }
  }

  render() {
    const { isOpen, onClose } = this.props;
    const { stats, error } = this.state;

    if (!isOpen) return null;

    return (
      <div className="popup popup_type_info popup_is-opened">
        <div className="popup__content popup__content_content_info">
          <button 
            type="button" 
            className="popup__close" 
            onClick={onClose}
          />
          

          
          {error && (
            <>
              <h3 className="popup__title">Ошибка</h3>
              <p className="popup__text">{error}</p>
            </>
          )}
          
          { !error && stats && (
            <>
              <h3 className="popup__title">Статистика карточек</h3>
              
              <dl className="popup__info">
                <div className="popup__info-item">
                  <dt className="popup__info-term">Всего пользователей:</dt>
                  <dd className="popup__info-description">{stats.totalUsers}</dd>
                </div>
                <div className="popup__info-item">
                  <dt className="popup__info-term">Всего лайков:</dt>
                  <dd className="popup__info-description">{stats.totalLikes}</dd>
                </div>
                <div className="popup__info-item">
                  <dt className="popup__info-term">Максимально лайков от одного:</dt>
                  <dd className="popup__info-description">{stats.maxLikesFromOne}</dd>
                </div>
                <div className="popup__info-item">
                  <dt className="popup__info-term">Чемпион лайков:</dt>
                  <dd className="popup__info-description">{stats.championName}</dd>
                </div>
              </dl>
              
              <h4 className="popup__text">Популярные карточки:</h4>
              
              <ul className="popup__list">
                {stats.popularCards.map((card, index) => (
                  <li 
                    key={card._id} 
                    className="popup__list-item popup__list-item_type_badge"
                  >
                    {index + 1}. {card.name}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    );
  }
}