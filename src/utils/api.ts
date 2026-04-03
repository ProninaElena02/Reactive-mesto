
export interface IUserData {
  name: string;
  about: string;
  avatar: string;
  _id: string;
  cohort: string;
}

export interface ICardData {
  _id: string;
  name: string;
  link: string;
  owner: {
    _id: string;
    name: string;
    about: string;
    avatar: string;
  };
  likes: Array<{ _id: string }>;//кто поставил лайк - мы или не мы?
  createdAt: string;
}

export const getCardList = (): Promise<ICardData[]> => {
  return fetch(`${config.baseUrl}/cards`, {
    headers: config.headers,
  }).then(res => getResponseData<ICardData[]>(res));
};


//доп задание

export interface IUserLikesStats {
  _id: string;
  name: string;
  likesCount: number;
}

export interface ICardsStats {
  totalUsers: number;
  totalLikes: number;
  maxLikesFromOne: number;
  championName: string;
  championId?: string;
  popularCards: ICardData[];//&&
}


const config = {
  baseUrl: 'https://mesto.nomoreparties.co/v1/apf-cohort-202', 
  headers: {
    authorization: '6f172263-2d7b-4584-b5df-8de62d1fb6f8', 
    'Content-Type': 'application/json'
  }
};
//дженерик позволяет управляться без any в типскрипт
//этим респонзом проверяем всё ли правильно мет
const getResponseData = <T>(res: Response): Promise<T> => {
  return res.ok ? res.json() : Promise.reject(`Ошибка: ${res.status}`);
};


// типизируем функции getUserInfo, setUserInfo и setUserAvatar.
//мет
export const getUserInfo = (): Promise<IUserData> => {
  return fetch(`${config.baseUrl}/users/me`, {
    headers: config.headers
  }).then(res => getResponseData<IUserData>(res));
};
//мет
export const setUserInfo = (name: string, about: string): Promise<IUserData> => {
  return fetch(`${config.baseUrl}/users/me`, {
    method: "PATCH",
    headers: config.headers,
    body: JSON.stringify({ name, about }),
  }).then(res => getResponseData<IUserData>(res));
};
//мет
export const setUserAvatar = (avatarUrl: string): Promise<IUserData> => {
  return fetch(`${config.baseUrl}/users/me/avatar`, {
    method: "PATCH",
    headers: config.headers,
    body: JSON.stringify({ avatar: avatarUrl }),
  }).then(res => getResponseData<IUserData>(res));
};


export const addNewCard = (name: string, link: string): Promise<ICardData> => {
  return fetch(`${config.baseUrl}/cards`, {
    method: "POST",
    headers: config.headers,
    body: JSON.stringify({ name, link }),
  }).then(res => getResponseData<ICardData>(res));
  
};

export const deleteCard = (cardId: string): Promise<{ message: string }> => {
  return fetch(`${config.baseUrl}/cards/${cardId}`, {
    method: "DELETE",
    headers: config.headers,
  }).then(res => getResponseData<{ message: string }>(res));
};

export const changeLikeCardStatus = (cardId: string, isLiked: boolean): Promise<ICardData> => {
  return fetch(`${config.baseUrl}/cards/likes/${cardId}`, {
    method: isLiked ? "DELETE" : "PUT",//в зависимости от флага действуем
    headers: config.headers,
  }).then(res => getResponseData<ICardData>(res))
    .catch((err) => {
      console.error(` Ошибка лайка на карточке ${cardId}:`, err);
      throw err;
    });
};
