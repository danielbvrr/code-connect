type SocialButtonProps = {
  name: string
  iconSrc: string
  onClick: () => void
}

/** O ícone já traz o nome do provedor desenhado na própria imagem. */
export function SocialButton({ name, iconSrc, onClick }: SocialButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="cursor-pointer rounded transition hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <img src={iconSrc} alt={name} />
    </button>
  )
}
