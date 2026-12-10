import type { ReactNode } from "react";
import "./styles/TimeControlCard.css";

interface TimeControlCardProps {
  name: string;
  value: string;
  title: string;
  description: string;
  icon: ReactNode;
  checked: boolean;
  onSelect: () => void;
}

/** Card Responsivo com suporte a navegação por teclado e leitor de tela. */
export function TimeControlCard({
  name,
  value,
  title,
  description,
  icon,
  checked,
  onSelect,
}: TimeControlCardProps) {
  return (
    <label className="tc-card">
      <input
        className="tc-card__input"
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onSelect}
      />
      <span className="tc-card__body">
        <span className="tc-card__icon">{icon}</span>
        <span className="tc-card__text">
          <span className="tc-card__title">{title}</span>
          <span className="tc-card__desc">{description}</span>
        </span>
        <span className="tc-card__radio" aria-hidden="true" />
      </span>
    </label>
  );
}
