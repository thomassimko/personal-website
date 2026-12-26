import type { IconProp } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { ReactNode } from 'react';

type IButtonLinkProps = {
  href: string;
  variant?: 'primary' | 'outline';
  icon?: IconProp;
  download?: string;
  children: ReactNode;
};

const variantClasses = {
  primary: 'bg-primary-hover py-3.5 text-white hover:bg-primary-dark',
  outline: 'border border-border-strong py-3 hover:border-faint',
};

const ButtonLink = (props: IButtonLinkProps) => (
  <a
    href={props.href}
    download={props.download}
    className={`rounded-lg px-6 font-semibold ${variantClasses[props.variant ?? 'primary']}`}
  >
    {props.icon && (
      <FontAwesomeIcon icon={props.icon} aria-hidden className="mr-2" />
    )}
    {props.children}
  </a>
);

export { ButtonLink };
