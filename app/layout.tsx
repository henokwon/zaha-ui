import type { ReactNode } from 'react';
import './globals.css';
import './creative.css';
import './world.css';
import './luxury.css';
import './header.css';
import './celestial.css';
import './journey.css';
import './polish.css';
import './gallery-polish.css';
import './neo-futurism.css';
import '../packages/zaha-ui/src/styles.css';
import './zaha.css';
import './docs.css';

export const metadata = {
  title: 'Zaha UI | Interfaces in motion',
  description: 'An open-source React UI collection inspired by fluid forms and architectural design.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
