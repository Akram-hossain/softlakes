/** A half-disc and its reflection in the lake, shifted so the two together make an S. */
export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="18" fill="#1550f0" />
      <path d="M12 30.500a16 16 0 0 1 32 0Z" fill="#fff" /><path d="M20 33.500a16 16 0 0 0 32 0Z" fill="#8fd0ff" />
    </svg>
  );
}
export const Logo = () => <span className="logo"><LogoMark /><span>Softlakes</span></span>;
