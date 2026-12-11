import "./styles/InvitationLinkOption.css";

export function InvitationLinkOption({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="option" data-tooltip="Criar uma partida privada com um link compartilhável.">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      Criar link compartilhável
    </label>
  );
}
