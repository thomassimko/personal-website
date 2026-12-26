import type { IconProp } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { ReactNode } from 'react';

type ICardProps = {
  className?: string;
  children: ReactNode;
};

const Card = (props: ICardProps) => (
  <article
    className={`rounded-2xl border border-line transition duration-300 hover:-translate-y-1 hover:border-border-strong ${props.className ?? 'bg-card p-8'}`}
  >
    {props.children}
  </article>
);

type IIconTileProps = {
  icon: IconProp;
};

const IconTile = (props: IIconTileProps) => (
  <div className="mb-5 grid h-13 w-13 place-items-center rounded-xl bg-primary-base/15 text-2xl text-primary-light">
    <FontAwesomeIcon icon={props.icon} aria-hidden />
  </div>
);

export { Card, IconTile };
