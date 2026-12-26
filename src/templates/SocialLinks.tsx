import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { AppConfig } from '../utils/AppConfig';

const profiles = [
  { label: 'GitHub', href: AppConfig.githubUrl, icon: faGithub },
  { label: 'LinkedIn', href: AppConfig.linkedinUrl, icon: faLinkedin },
];

// Icon links for the nav.
const SocialIcons = () => (
  <>
    {profiles.map((profile) => (
      <a
        key={profile.label}
        href={profile.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`${profile.label} profile (opens in a new tab)`}
        className="-m-2 p-2 text-xl hover:text-white"
      >
        <FontAwesomeIcon icon={profile.icon} aria-hidden />
      </a>
    ))}
  </>
);

// Text links for the footer.
const SocialTextLinks = () => (
  <span className="flex gap-6">
    {profiles.map((profile) => (
      <a
        key={profile.label}
        href={profile.href}
        target="_blank"
        rel="noreferrer"
        className="hover:text-white"
      >
        {profile.label}
      </a>
    ))}
    <a href={`mailto:${AppConfig.email}`} className="hover:text-white">
      Email
    </a>
  </span>
);

export { SocialIcons, SocialTextLinks };
