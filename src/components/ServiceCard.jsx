// ServiceCard.jsx — reusable card used on the Services page and Home preview
// Props:
//   icon     — emoji or icon string
//   title    — service name
//   description — short description text
//   tags     — array of skill tag strings (optional)

function ServiceCard({ icon, title, description, tags }) {
  const WebIcon = (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="#8B1028" strokeWidth="1.4" fill="none" />
      <path d="M2 12h20" stroke="#8B1028" strokeWidth="1" strokeLinecap="round" />
      <path d="M12 2c2.5 3.5 2.5 15 0 20" stroke="#8B1028" strokeWidth="1" strokeLinecap="round" />
      <path d="M12 2c-2.5 3.5-2.5 15 0 20" stroke="#8B1028" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );

  const MobileIcon = (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect x="7" y="3" width="10" height="18" rx="2" stroke="#8B1028" strokeWidth="1.4" fill="none" />
      <circle cx="12" cy="18" r="0.8" fill="#8B1028" />
    </svg>
  );

  const AiIcon = (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M12 3c2 0 4 1.5 4 4s-2 4-4 4-4-1.5-4-4 2-4 4-4z" stroke="#8B1028" strokeWidth="1.2" fill="none" />
      <path d="M8 14c1.5 1 3.5 1 5 0" stroke="#8B1028" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M12 11v6" stroke="#8B1028" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );

  const DesignIcon = (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M4 12a8 8 0 0016 0c0-1.6-.5-2.9-1.3-4.1C17 5.2 15.2 4 12 4 8.8 4 7 5.2 5.3 7.9 4.5 9.1 4 10.4 4 12z" stroke="#8B1028" strokeWidth="1.2" fill="none" />
      <circle cx="9" cy="11" r="0.8" fill="#8B1028" />
      <circle cx="14" cy="9" r="0.8" fill="#8B1028" />
    </svg>
  );

  // If a JSX node is passed, render it. If a simple keyword string is passed, map to an icon.
  let iconNode = null;
  if (icon && typeof icon === 'object') {
    iconNode = icon;
  } else if (typeof icon === 'string') {
    const key = icon.toLowerCase();
    if (key.includes('web') || key === 'web') iconNode = WebIcon;
    else if (key.includes('mobile') || key === 'mobile' || key === 'app') iconNode = MobileIcon;
    else if (key.includes('ai') || key.includes('ml') || key === 'ai') iconNode = AiIcon;
    else if (key.includes('design') || key === 'ui' || key === 'ux') iconNode = DesignIcon;
    else iconNode = <span>{icon}</span>;
  }

  return (
    <div className="service-card">
      <div className="service-card__icon">{iconNode}</div>

      <h3 className="service-card__title">{title}</h3>

      <p className="service-card__description">{description}</p>

      {tags && tags.length > 0 && (
        <div className="service-card__tags">
          {tags.map((tag, index) => (
            <span key={index} className="service-card__tag">
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default ServiceCard;
