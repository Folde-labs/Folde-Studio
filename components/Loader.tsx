/** Runs while the page is still being read, so a repeat visit never sees the opening. */
const skipIfSeen = `(function(){try{var s=sessionStorage;if(s.getItem('folde-opened')){document.currentScript.previousElementSibling.style.display='none'}s.setItem('folde-opened','1')}catch(e){}})()`

/**
 * One-second opening, shown once per visit. It is CSS only, so it starts with the first
 * paint and always clears on time, even if the site's scripts are slow to arrive.
 */
export default function Loader() {
  return (
    <>
      <div className="loader" aria-hidden="true" suppressHydrationWarning>
        <span className="loader-label">Folde Studio</span>
        <span className="loader-line" />
      </div>
      <script dangerouslySetInnerHTML={{ __html: skipIfSeen }} />
    </>
  )
}
