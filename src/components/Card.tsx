

import React from "react";
import type { ICardData } from "../utils/api";

interface CardProps {
  card: ICardData;
  onCardClick: (card: ICardData) => void;
  onCardLike: (card: ICardData) => void;
  onCardDelete: (card: ICardData) => void;
  currentUserId?: string;
}

export class Card extends React.Component<CardProps> {
  
  //клик на картинку
  handleCardClick = () => {
    this.props.onCardClick(this.props.card);
  }

  // лайк
  handleLikeClick = () => {
    this.props.onCardLike(this.props.card);//айдишник карточки
  }

  // удалить
  handleDeleteClick = () => {
    this.props.onCardDelete(this.props.card);
  }
  
//тут в рендере мы видим кто и что сделал и выдаём реакцию на кнопки
  render() {
    const { card, currentUserId } = this.props;
    //если моя кароточка
    let isOwn;
    if (card.owner._id === currentUserId) {
      isOwn = true;
    } else {
      isOwn = false;
    }
    const isLiked = card.likes.some(like => like._id === currentUserId);

    return (
      <li className="places__item">
        <div className="card">
          <img
            src={card.link}
            alt={card.name}
            className="card__image"
            onClick={this.handleCardClick}
          />
          <div className="card__description">
            <h2 className="card__title">{card.name}</h2>
            
            <div className="card__like-container">
              <button
                className={`card__like-button ${isLiked ? 'card__like-button_is-active' : ''}`}
                type="button"
                onClick={this.handleLikeClick}
              />
              <span className="card__like-count">{card.likes.length}</span>
            </div>
            
            {isOwn && (
              <button
                className="card__control-button card__control-button_type_delete"
                type="button"
                onClick={this.handleDeleteClick}
              />
            )}
          </div>
        </div>
      </li>
    );
  }
}



// import React from "react";
// import type { ICardData } from "../utils/api";

// interface CardProps {
//   card: ICardData;
//   onCardClick: (card: ICardData) => void;
//   onCardLike: (card: ICardData) => void;
//   onCardDelete: (card: ICardData) => void;
//   currentUserId?: string;
// }

// export const Card: React.FC<CardProps> = ({ 
//   card, 
//   onCardClick, 
//   onCardLike, 
//   onCardDelete,
//   currentUserId 
// }) => {
//   const isOwn = card.owner._id === currentUserId;

//   const isLiked = card.likes.some(like => like._id === currentUserId);

//   return (
//     <li className="places__item">
//       <div className="card">
//         <img
//           src={card.link}
//           alt={card.name}
//           className="card__image"
//           onClick={() => onCardClick(card)}
//         />
//         <div className="card__description">
//           <h2 className="card__title">{card.name}</h2>
          
//           <div className="card__like-container">
//             <button
//               className={`card__like-button ${isLiked ? 'card__like-button_is-active' : ''}`}
//               type="button"
//               onClick={() => onCardLike(card)}
//             />
//             <span className="card__like-count">{card.likes.length}</span>
//           </div>
          
//           {isOwn && (
//             <button
//               className="card__delete-button"
//               type="button"
//               onClick={() => onCardDelete(card)}
//             />
//           )}
//         </div>
//       </div>
//     </li>
//   );
// };


// import React from "react";
// import type { ICardData } from "../utils/api";

// interface CardProps {
//   card: ICardData;
//   onCardClick: (card: ICardData) => void;
//   onCardLike: (card: ICardData) => void;
//   onCardDelete: (card: ICardData) => void;
//   currentUserId?: string;
// }

// export const Card: React.FC<CardProps> = ({ 
//   card, 
//   onCardClick, 
//   onCardLike, 
//   onCardDelete,
//   currentUserId 
// }) => {
//   const isOwn = card.owner._id === currentUserId;
//   const isLiked = card.likes.some(like => like._id === currentUserId);

//   return (
//     <li className="places__item">
//       <div className="card">
//         <img
//           src={card.link}
//           alt={card.name}
//           className="card__image"
//           onClick={() => onCardClick(card)}
//         />
//         <div className="card__description">
//           <h2 className="card__title">{card.name}</h2>
          
//           <div className="card__like-container">
           
//             <button
//               className={`card__like-button ${isLiked ? 'card__like-button_is-active' : ''}`}
//               type="button"
//               onClick={() => onCardLike(card)}
//             />
//             <span className="card__like-count">{card.likes.length}</span>
//           </div>
          
//           {isOwn && (
//             <button
//               className="card__control-button card__control-button_type_delete"
//               type="button"
//               onClick={() => onCardDelete(card)}
//             />
//           )}
//         </div>
//       </div>
//     </li>
//   );
// };


//Классовый!!