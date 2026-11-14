import { profile } from "../../data/profile";
import { asset } from "../../utils";

/**
 * Photo de profil en forme asymétrique « mangue ».
 * La forme est définie par --mango (styles/tokens.css) et appliquée dans styles/hero.css. La photo se remplace
 * en écrasant public/images/Photo.jpeg (ou en changeant `profile.photo.src`).
 */
export default function ProfilePhoto() {
  const { src, alt, position } = profile.photo;
  return (
    <div className="profile-photo">
      <span className="profile-photo__blob" aria-hidden="true" />
      <span className="profile-photo__outline" aria-hidden="true" />
      <div className="profile-photo__frame">
        <img className="profile-photo__img" src={asset(src)} alt={alt} style={{ objectPosition: position }} />
      </div>
    </div>
  );
}
