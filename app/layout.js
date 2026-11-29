import './globals.css';
import '@/components/theme.css';          // after globals.css
import ThemeBulb from '@/components/ThemeBulb';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* applies the saved colour before first paint, so there's no flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{var t=localStorage.getItem('axion-theme');if(t&&t!=='forest')document.documentElement.dataset.theme=t}catch(e){}",
          }}
        />
      </head>
      <body>
        {children}
        <ThemeBulb />
      </body>
    </html>
  );
}