// ChatAndPlay.jsx
import styles from './_ChatAndPlay.module.scss'
import ICQ from './ICQWidget/ICQWidget'
import WebampPlayer from './WebampPlayer'
import StartMenu from './StartMenu/StartMenu98'

import { useRef } from 'react'

export default function ChatAndPlay() {
  const icqBoundsRef = useRef(null)

  return (
    <section className={`${styles.ChatAndPlay} container`}>
      <div ref={icqBoundsRef} className={styles.ChatAndPlay__wrapper}>
        <aside className={styles.ChatAndPlay__ICQwrapper}>
          <ICQ boundsRef={icqBoundsRef} />
        </aside>

        <aside className={styles.ChatAndPlay__Webampwrapper}>
          <div id="winamp-host" className={styles.winampHost} />
          <WebampPlayer hostId="winamp-host" />
          <StartMenu />
        </aside>
      </div>
    </section>
  )
}
