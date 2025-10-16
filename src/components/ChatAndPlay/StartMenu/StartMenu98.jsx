import { useEffect, useRef, useState } from 'react'
import styles from './_StartMenu98.module.scss'

// Иконки
import explorer from '@/assets/start/explorer.png'
import start from '@/assets/start/start-button-logo.png'
import mailbox from '@/assets/start/mailbox.png'
import directory from '@/assets/start/directory.png'
import winUpdate from '@/assets/start/windows_update.png'
import favorites from '@/assets/start/directory_favorites.png'
import programs from '@/assets/start/programs.png'
import Documents from '@/assets/start/Documents.png'
import settings from '@/assets/start/settings.png'
import find from '@/assets/start/find.png'
import help from '@/assets/start/help.png'
import run from '@/assets/start/run.png'
import logoff from '@/assets/start/log-off.png'
import down from '@/assets/start/down.png'
import icq from '@/assets/start/icq.png'
import winamp from '@/assets/start/winamp.svg'
import folderOptions from '@/assets/start/folderOptions.png'
import activeDesktop from '@/assets/start/activeDesktop.png'
import games from '@/assets/start/games.png'
import controlCenter from '@/assets/start/controlCenter.png'
import printer from '@/assets/start/printer.png'
import task from '@/assets/start/task.png'
import desktop from '@/assets/start/desktop.png'

// Доп. иконки для трея
import volume from '@/assets/start/volume.png'
import network from '@/assets/start/network.png'
import battery from '@/assets/start/battery.png'

export default function StartMenu98() {
  const rootRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [time, setTime] = useState(getTime())

  // обновление времени каждую минуту
  useEffect(() => {
    const id = setInterval(() => setTime(getTime()), 1000) // раз в секунду
    return () => clearInterval(id)
  }, [])

  // закрытие по клику вне
  useEffect(() => {
    function onDocDown(e) {
      if (!rootRef.current) return
      if (!rootRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDocDown)
    return () => document.removeEventListener('mousedown', onDocDown)
  }, [])

  const items = [
    { label: 'Windows Update', icon: winUpdate },
    {
      label: 'Programs',
      icon: programs,
      submenu: [
        { label: 'Accessories', icon: mailbox },
        { label: 'Games', icon: games },
        { label: 'Internet Explorer', icon: explorer },
      ],
    },
    { label: 'Favorites', icon: favorites },
    { label: 'Documents', icon: Documents },
    { type: 'separator' },
    {
      label: 'Settings',
      icon: settings,
      submenu: [
        { label: 'Control Panel', icon: controlCenter },
        { label: 'Printers', icon: printer },
        { label: 'Taskbar & Start Menu', icon: task },
        { label: 'Folder Options…', icon: folderOptions },
        {
          label: 'Active Desktop',
          icon: activeDesktop,
          submenu: [
            { label: 'Show Desktop', icon: desktop },
            { label: 'Customize…', icon: explorer },
          ],
        },
        { label: 'Windows Update…', icon: winUpdate },
      ],
    },
    { label: 'Find', icon: find },
    { label: 'Help', icon: help },
    { label: 'Run…', icon: run },
    { type: 'separator' },
    { label: 'Log Off…', icon: logoff },
    { label: 'Shut Down…', icon: down },
  ]

  return (
    <div ref={rootRef} className={styles.start}>
      {/* Панель задач */}
      <div className={styles['start__taskbar']}>
        {/* Start button */}
        <button
          className={styles['start__button']}
          aria-pressed={open}
          onClick={() => setOpen((s) => !s)}
          onMouseEnter={() => setOpen(true)}
        >
          <img src={start} alt="" />
          <span className={styles['start__button-text']}>Start</span>
        </button>

        {/* Быстрый запуск */}
        <div className={styles['start__quicklaunch']}>
          <button className={styles['start__ql-icon']} aria-label="Internet Explorer">
            <img src={explorer} alt="internet-explorer" />
          </button>
          <button className={styles['start__ql-icon']} aria-label="Outlook">
            <img src={mailbox} alt="mailbox" />
          </button>
          <button className={styles['start__ql-icon']} aria-label="Windows Explorer">
            <img src={directory} alt="directory" />
          </button>
          <button className={styles['start__ql-icon']} aria-label="ICQ">
            <img src={icq} alt="icq" />
          </button>
          <button className={styles['start__ql-icon']} aria-label="Winamp">
            <img src={winamp} alt="winamp" />
          </button>
        </div>

        {/* Трей справа */}
        <div className={styles['start__tray']}>
          <div className={styles['start__tray-item']}>
            <img src={volume} alt="volume" className={styles['start__tray-icon']} />
            <span className={styles['start__tooltip']}>55%</span>
          </div>
          <div className={styles['start__tray-item']}>
            <img src={network} alt="network" className={styles['start__tray-icon']} />
            <span className={styles['start__tooltip']}>Connected</span>
          </div>
          <div className={styles['start__tray-item']}>
            <img src={battery} alt="battery" className={styles['start__tray-icon']} />
            <span className={styles['start__tooltip']}>100%</span>
          </div>
          <div className={styles['start__clock']}>{time}</div>
        </div>
      </div>

      {/* Меню «Пуск» */}
      {open && (
        <nav
          className={styles['start__menu']}
          role="menu"
          aria-label="Start menu"
          onMouseLeave={() => setOpen(false)}
        >
          <div className={styles['start__menu-brand']}>
            <span className={styles['start__menu-brand-text']}>Windows&nbsp;98</span>
          </div>

          <ul className={styles['start__menu-list']}>
            {items.map((it, i) =>
              it.type === 'separator' ? (
                <li key={`sep-${i}`} className={styles['start__separator']} role="separator" />
              ) : (
                <MenuItem key={it.label} item={it} />
              )
            )}
          </ul>
        </nav>
      )}
    </div>
  )
}

function MenuItem({ item }) {
  const hasSub = Array.isArray(item.submenu)

  return (
    <li
      className={`${styles['start__item']} ${hasSub ? styles['start__item--has-submenu'] : ''}`}
      role="menuitem"
      tabIndex={0}
    >
      {item.icon && <img src={item.icon} alt={item.label} className={styles['start__icon']} />}
      <span className={styles['start__label']}>{item.label}</span>
      {hasSub && <span className={styles['start__arrow']}>▶</span>}

      {hasSub && (
        <ul className={styles['start__submenu']} role="menu">
          {item.submenu.map((sub) => (
            <li
              key={sub.label}
              className={`${styles['start__item']} ${
                sub.submenu ? styles['start__item--has-submenu'] : ''
              }`}
              role="menuitem"
            >
              {sub.icon && <img src={sub.icon} alt={sub.label} className={styles['start__icon']} />}
              <span className={styles['start__label']}>{sub.label}</span>
              {sub.submenu && <span className={styles['start__arrow']}>▶</span>}

              {sub.submenu && (
                <ul className={styles['start__submenu']} role="menu">
                  {sub.submenu.map((deep) => (
                    <li key={deep.label} className={styles['start__item']} role="menuitem">
                      {deep.icon && (
                        <img src={deep.icon} alt={deep.label} className={styles['start__icon']} />
                      )}
                      <span className={styles['start__label']}>{deep.label}</span>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

// утилита для форматирования времени hh:mm
function getTime() {
  const d = new Date()
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}
