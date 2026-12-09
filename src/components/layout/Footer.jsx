import { profile } from "../../data/profile";

export default function Footer() {
  const { location } = profile;
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>
          © {new Date().getFullYear()} {profile.firstName} {profile.lastName} · {profile.title}
        </span>
        <span>
          {location.city}, {location.country}
        </span>
      </div>
    </footer>
  );
}
