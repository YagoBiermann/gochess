import { useState } from "react";
import type { ReactNode } from "react";
import { TIME_CONTROLS } from "@gochess/shared";
import type { TimeControl } from "@gochess/shared";
import {
  BoltIcon,
  ChevronRightIcon,
  ClockIcon,
  LogoMark,
  StopwatchIcon,
} from "../../components/icons";
import { TimeControlCard } from "../../components/TimeControlCard";
import { InvitationLinkOption } from "../../components/InvitationLinkOption";
import "./MenuPage.css";

interface TimeControlOption {
  title: string;
  description: string;
  icon: ReactNode;
}

const OPTIONS: Record<TimeControl, TimeControlOption> = {
  "1+0": { title: "Bullet", description: "1 minuto", icon: <BoltIcon /> },
  "5+0": { title: "Blitz", description: "5 minutos", icon: <StopwatchIcon /> },
  "10+0": { title: "Rápida", description: "10 minutos", icon: <ClockIcon /> },
};

interface MenuPageProps {
  onPlay: (timeControl: TimeControl) => void;
}

export function MenuPage({ onPlay }: MenuPageProps) {
  const [selected, setSelected] = useState<TimeControl>("5+0");
  const [shareable, setShareable] = useState(false);

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onPlay(selected);
  };

  return (
    <main className="menu">
      <div className="menu__shell">
        <header className="menu__header">
          <LogoMark className="menu__logo" />
          <span className="menu__brand">GoChess</span>
        </header>

        <form className="menu__form" onSubmit={handleSubmit}>
          <div className="menu__content">
            <div className="menu__intro">
              <h1 className="menu__title">Escolha o ritmo</h1>
              <p className="menu__subtitle">Jogue uma partida online contra outro jogador.</p>
            </div>

            <fieldset className="menu__options">
              <legend className="sr-only">Controle de tempo</legend>
              {TIME_CONTROLS.map((timeControl) => {
                const option = OPTIONS[timeControl];
                return (
                  <TimeControlCard
                    key={timeControl}
                    name="time-control"
                    value={timeControl}
                    title={option.title}
                    description={option.description}
                    icon={option.icon}
                    checked={selected === timeControl}
                    onSelect={() => setSelected(timeControl)}
                  />
                );
              })}
            </fieldset>
            <InvitationLinkOption checked={shareable} onChange={setShareable} />
          </div>

          <footer className="menu__footer">
            <button className="menu__play" type="submit">
              <span>Jogar</span>
              <ChevronRightIcon />
            </button>
          </footer>
        </form>
      </div>
    </main>
  );
}
