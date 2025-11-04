import type { SVGProps } from 'react';

export function AterbrukLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2l3.09 6.31L22 9.27l-5 4.87L18.18 22 12 18.31 5.82 22 7 14.14l-5-4.87 6.91-1.06z" />
      <path d="M17.5 9.5l-5.5 5.5-2-2" />
      <path d="M9.5 14.5l-1-1" />
    </svg>
  );
}

export const Icons = {
  logo: AterbrukLogo,
};
