//эта часть уже не работает она была нужна для первых реализаций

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
  likes: Array<{ _id: string }>;
  createdAt: string;
}