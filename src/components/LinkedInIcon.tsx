import type {ReactNode} from 'react';

export default function LinkedInIcon(): ReactNode {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      height="17"
      style={{verticalAlign: '-3px'}}
      viewBox="0 0 24 24"
      width="17"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8">
      <rect height="18" rx="4" width="18" x="3" y="3" />
      <circle cx="7.5" cy="8" r=".8" fill="currentColor" stroke="none" />
      <path d="M7.5 11v6M11 17v-6m0 2.5c0-3.3 5.5-3.5 5.5 0V17" />
    </svg>
  );
}
