import { MapPin } from "lucide-react";
import { profile } from "../../data/profile";
import { asset } from "../../utils";

/**
 * Photo de profil ronde, avec un anneau décoratif et une carte de localisation.
 * Pour changer la photo : écraser public/images/Photo.jpeg (ou modifier `profile.photo.src`).
 */
export default function ProfilePhoto() {
  const { src, alt, position } = profile.photo;
  const { city, country } = profile.location;
  return (
    <div className="photo">
      <span className="photo__halo" aria-hidden="true" />
      <span className="photo__ring" aria-hidden="true" />
      <div className="photo__frame">
        <img className="photo__img" src={asset(src)} alt={alt} style={{ objectPosition: position }} />
      </div>
      <p className="photo__place">
        <strong>{city}</strong>
        <span>{country}</span>
      </p>
    </div>
  );
}
