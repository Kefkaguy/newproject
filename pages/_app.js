import "@/styles/globals.css"

export default function App({ Component, pageProps }) {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `
        (function() {
          try {
            var theme = localStorage.getItem('theme') || 'light';
            document.documentElement.setAttribute('data-theme', theme);
          } catch(e) {}
        })();
      `,
        }}
      />
      <Component {...pageProps} />
    </>
  )
}
