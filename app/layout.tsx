import { Toaster } from 'sonner';
import { Metadata } from 'next';

import { roboto } from '@/config/fonts';
import { PAGE_TITLE_SUFFIX } from '@/config/constants';
import ThemeRegistry from '@/components/providers/ThemeRegistry/ThemeRegistry';
import QueryProvider from '@/components/providers/QueryProvider';
import '@/styles/global.scss';

/**
 * Page metadata.
 */
export const metadata: Metadata = {
  title: {
    default: `React starter${PAGE_TITLE_SUFFIX}`,
    template: `%s${PAGE_TITLE_SUFFIX}`
  },
  description: 'Enterwell\'s template for web apps based on the React and Next.js.',
  icons: {
    icon: [
      {
        media: '(prefers-color-scheme: light)',
        url: '/icons/logo.svg',
        href: '/icons/logo.svg'
      },
      {
        media: '(prefers-color-scheme: dark)',
        url: '/icons/logo-dark.svg',
        href: '/icons/logo-dark.svg'
      }
    ]
  }
};

type RootLayoutProps = {
  children: React.ReactNode;
};

/**
 * Function representing the RootLayout component.
 *
 * @returns RootLayout component
 */
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={roboto.className}>
        <Toaster
          position="bottom-right"
          expand
          visibleToasts={5}
          richColors
        />
        <ThemeRegistry>
          <QueryProvider>{children}</QueryProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
