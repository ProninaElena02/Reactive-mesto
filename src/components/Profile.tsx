import React from "react";

interface ProfileProps {
  name: string;
  description: string;
  avatar: string;
  onEditProfile: () => void;
  onEditAvatar: () => void;
  onAddPlace: () => void;
}

export class Profile extends React.Component<ProfileProps> {
  render() {
    const { name, description, avatar, onEditProfile, onEditAvatar } = this.props;

    return (
      <section className="profile page__section">
        <div 
          className="profile__image"
          onClick={onEditAvatar}
          style={{ 
            backgroundImage: `url(${avatar})`,
            cursor: 'pointer' 
          }}
        />
        
        <div className="profile__info">
          <h1 className="profile__title">{name}</h1>
          <button 
            type="button"
            className="profile__edit-button"
            onClick={onEditProfile}
          />
          <p className="profile__description">{description}</p>
        </div>
        
        <button className="profile__add-button" type="button" onClick={this.props.onAddPlace} />
      </section>
    );
  }
}