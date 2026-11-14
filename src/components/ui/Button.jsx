/**
 * Bouton ou lien stylé.
 * - `href` => lien <a> (externe ou fichier) ; sinon <button>.
 * - `variant` : "primary" (dégradé violet) | "secondary" | "ghost"
 */
export default function Button({
  variant = "secondary",
  href,
  external = false,
  icon: Icon,
  iconPosition = "end",
  size = "md",
  className = "",
  children,
  ...rest
}) {
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim();
  const content = (
    <>
      {Icon && iconPosition === "start" && <Icon size={18} aria-hidden="true" />}
      <span>{children}</span>
      {Icon && iconPosition === "end" && <Icon size={18} aria-hidden="true" />}
    </>
  );

  if (href) {
    const extra = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return (
      <a className={classes} href={href} {...extra} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
