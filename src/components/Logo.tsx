/** The sun on a lake: a half-disc and its rippled reflection, shifted so the two together make an S. `id` keeps the gradients apart when a page shows the logo twice. */
export function LogoMark({ size = 40, id = "lake-" }: { size?: number; id?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
      <clipPath id={`${id}c`}>
      <rect width="64" height="64" rx="18"/></clipPath>
      <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4f97ff"/><stop offset="1" stopColor="#1a58f3"/></linearGradient>
      <linearGradient id={`${id}w`} gradientUnits="userSpaceOnUse" x1="0" y1="32" x2="0" y2="64"><stop offset="0" stopColor="#1550f0"/><stop offset="1" stopColor="#08237f"/></linearGradient>
      <radialGradient id={`${id}g`} gradientUnits="userSpaceOnUse" cx="28" cy="30" r="27"><stop offset="0" stopColor="#fff" stopOpacity="0.55"/><stop offset="0.55" stopColor="#bfe0ff" stopOpacity="0.22"/><stop offset="1" stopColor="#bfe0ff" stopOpacity="0"/></radialGradient>
      <radialGradient id={`${id}d`} gradientUnits="userSpaceOnUse" cx="23" cy="19" r="25"><stop offset="0" stopColor="#ffffff"/><stop offset="0.55" stopColor="#f7faff"/><stop offset="1" stopColor="#bcd6ff"/></radialGradient>
      <linearGradient id={`${id}r`} gradientUnits="userSpaceOnUse" x1="0" y1="33" x2="0" y2="50"><stop offset="0" stopColor="#d9f0ff"/><stop offset="0.45" stopColor="#8fd0ff"/><stop offset="1" stopColor="#4f9dff" stopOpacity="0.75"/></linearGradient>
      <linearGradient id={`${id}e`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.32"/><stop offset="0.4" stopColor="#fff" stopOpacity="0.06"/><stop offset="1" stopColor="#9cc4ff" stopOpacity="0.45"/></linearGradient>
      </defs>
      <g clipPath={`url(#${id}c)`}>
      <rect width="64" height="32" fill={`url(#${id}s)`}/>
      <rect y="32" width="64" height="32" fill={`url(#${id}w)`}/>
      <rect width="64" height="32" fill={`url(#${id}g)`}/>
      <path d="M12 30.5a16 16 0 0 1 32 0Z" fill={`url(#${id}d)`}/>
      <rect y="31.75" width="64" height=".5" fill="#d6eaff" opacity=".4"/>
      <path d="M20 33.5a16 16 0 0 0 32 0Z" fill={`url(#${id}r)`}/>
      <path d="M17 37.01C17.63 37.04 19.53 37.18 20.8 37.21C22.07 37.25 23.33 37.25 24.6 37.21C25.87 37.17 27.13 37.05 28.4 36.96C29.67 36.87 30.93 36.73 32.2 36.66C33.47 36.6 34.73 36.54 36 36.56C37.27 36.58 38.53 36.68 39.8 36.78C41.07 36.88 42.33 37.05 43.6 37.17C44.87 37.28 46.13 37.41 47.4 37.46C48.67 37.5 49.93 37.5 51.2 37.45C52.47 37.4 54.37 37.21 55 37.17L55 37.56C54.37 37.6 52.47 37.76 51.2 37.81C49.93 37.85 48.67 37.85 47.4 37.8C46.13 37.75 44.87 37.63 43.6 37.52C42.33 37.42 41.07 37.26 39.8 37.17C38.53 37.09 37.27 37.02 36 37.03C34.73 37.03 33.47 37.11 32.2 37.2C30.93 37.28 29.67 37.45 28.4 37.55C27.13 37.66 25.87 37.78 24.6 37.83C23.33 37.87 22.07 37.86 20.8 37.82C19.53 37.77 17.63 37.59 17 37.55Z" fill={`url(#${id}w)`}/>
      <path d="M17 40.48C17.63 40.42 19.53 40.23 20.8 40.12C22.07 40 23.33 39.84 24.6 39.78C25.87 39.72 27.13 39.71 28.4 39.76C29.67 39.81 30.93 39.96 32.2 40.11C33.47 40.25 34.73 40.47 36 40.6C37.27 40.74 38.53 40.87 39.8 40.91C41.07 40.94 42.33 40.9 43.6 40.83C44.87 40.75 46.13 40.58 47.4 40.46C48.67 40.33 49.93 40.17 51.2 40.1C52.47 40.02 54.37 40.02 55 40.01L55 40.73C54.37 40.73 52.47 40.69 51.2 40.74C49.93 40.79 48.67 40.93 47.4 41.03C46.13 41.13 44.87 41.28 43.6 41.34C42.33 41.4 41.07 41.43 39.8 41.4C38.53 41.36 37.27 41.23 36 41.12C34.73 41 33.47 40.8 32.2 40.69C30.93 40.58 29.67 40.47 28.4 40.46C27.13 40.44 25.87 40.51 24.6 40.6C23.33 40.7 22.07 40.9 20.8 41.03C19.53 41.17 17.63 41.36 17 41.43Z" fill={`url(#${id}w)`}/>
      <path d="M17 42.95C17.63 42.96 19.53 42.95 20.8 43.03C22.07 43.11 23.33 43.27 24.6 43.42C25.87 43.56 27.13 43.76 28.4 43.87C29.67 43.99 30.93 44.08 32.2 44.11C33.47 44.13 34.73 44.07 36 44C37.27 43.93 38.53 43.78 39.8 43.68C41.07 43.58 42.33 43.46 43.6 43.4C44.87 43.35 46.13 43.34 47.4 43.35C48.67 43.37 49.93 43.45 51.2 43.5C52.47 43.54 54.37 43.61 55 43.63L55 44.68C54.37 44.65 52.47 44.58 51.2 44.51C49.93 44.45 48.67 44.34 47.4 44.29C46.13 44.24 44.87 44.22 43.6 44.23C42.33 44.25 41.07 44.33 39.8 44.4C38.53 44.46 37.27 44.58 36 44.63C34.73 44.68 33.47 44.72 32.2 44.7C30.93 44.68 29.67 44.6 28.4 44.51C27.13 44.42 25.87 44.26 24.6 44.17C23.33 44.07 22.07 43.97 20.8 43.94C19.53 43.92 17.63 44.02 17 44.03Z" fill={`url(#${id}w)`}/>
      <path d="M17 46.44C17.63 46.51 19.53 46.72 20.8 46.81C22.07 46.9 23.33 46.97 24.6 46.98C25.87 46.99 27.13 46.95 28.4 46.89C29.67 46.84 30.93 46.73 32.2 46.66C33.47 46.59 34.73 46.51 36 46.48C37.27 46.44 38.53 46.43 39.8 46.44C41.07 46.44 42.33 46.48 43.6 46.49C44.87 46.5 46.13 46.52 47.4 46.5C48.67 46.48 49.93 46.43 51.2 46.37C52.47 46.32 54.37 46.19 55 46.16L55 47.29C54.37 47.34 52.47 47.5 51.2 47.57C49.93 47.64 48.67 47.7 47.4 47.71C46.13 47.72 44.87 47.69 43.6 47.65C42.33 47.62 41.07 47.54 39.8 47.49C38.53 47.45 37.27 47.4 36 47.39C34.73 47.38 33.47 47.41 32.2 47.43C30.93 47.46 29.67 47.52 28.4 47.55C27.13 47.58 25.87 47.62 24.6 47.61C23.33 47.6 22.07 47.55 20.8 47.5C19.53 47.44 17.63 47.32 17 47.28Z" fill={`url(#${id}w)`}/>
      <path d="M4.0 40.5Q8 39.7 12.0 40.5Q8 41.3 4.0 40.5Z" fill="#8fd0ff" opacity="0.3"/>
      <path d="M52.0 37.5Q56 36.7 60.0 37.5Q56 38.3 52.0 37.5Z" fill="#8fd0ff" opacity="0.3"/>
      <path d="M48.5 47Q53 46.2 57.5 47Q53 47.8 48.5 47Z" fill="#8fd0ff" opacity="0.22"/>
      <path d="M7.5 51Q13 50.2 18.5 51Q13 51.8 7.5 51Z" fill="#8fd0ff" opacity="0.18"/>
      <path d="M28.0 56Q33 55.2 38.0 56Q33 56.8 28.0 56Z" fill="#8fd0ff" opacity="0.15"/>
      </g>
      <rect x=".25" y=".25" width="63.5" height="63.5" rx="17.75" fill="none" strokeWidth=".5" stroke={`url(#${id}e)`}/>
    </svg>
  );
}
export const Logo = ({ id }: { id?: string }) => <span className="logo"><LogoMark id={id} /><span>Softlakes</span></span>;
