import React from 'react'
import { FacebookLogo, InstagramLogo, LinkedinLogo, WechatLogo, WhatsappLogo, YoutubeLogo } from '@phosphor-icons/react'
import './SocialLinks.css'

const socialChannels = [
  { id: 'wechat', label: 'WeChat', icon: WechatLogo, locations: ['hero', 'footer'] },
  { id: 'whatsapp', label: 'WhatsApp', icon: WhatsappLogo, locations: ['hero', 'footer'] },
  { id: 'linkedin', label: 'LinkedIn', icon: LinkedinLogo, locations: ['hero', 'footer'] },
  { id: 'instagram', label: 'Instagram', icon: InstagramLogo, locations: ['hero', 'footer'] },
  { id: 'facebook', label: 'Facebook', icon: FacebookLogo, locations: ['footer'] },
  { id: 'youtube', label: 'YouTube', icon: YoutubeLogo, locations: ['footer'] },
]

export default function SocialLinks({ location = 'footer', language = 'en' }) {
  const [notice, setNotice] = React.useState('')
  const timerRef = React.useRef()
  const comingSoon = language === 'zh' ? '链接即将补充' : language === 'ru' ? 'Ссылка скоро появится' : 'Link coming soon'
  const groupLabel = language === 'zh' ? '社交媒体' : language === 'ru' ? 'Социальные сети' : 'Social media'
  const channels = socialChannels.filter(channel => channel.locations.includes(location))

  const showNotice = label => {
    setNotice(`${label} · ${comingSoon}`)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setNotice(''), 1800)
  }

  React.useEffect(() => () => window.clearTimeout(timerRef.current), [])

  return <div className={`social-links social-links--${location}`} aria-label={groupLabel}>
    {location === 'footer' && <span className="social-links__label">{groupLabel}</span>}
    <div className="social-links__icons">
      {channels.map(({ id, label, icon: Icon }) => <div className="social-link" key={id}>
        <button type="button" aria-label={`${label} — ${comingSoon}`} onClick={() => showNotice(label)}>
          <Icon size={location === 'hero' ? 17 : 19} weight="regular" aria-hidden="true"/>
        </button>
        <span className="social-link__tooltip" role="tooltip">{label}<small>{comingSoon}</small></span>
      </div>)}
    </div>
    <span className={`social-links__notice${notice ? ' is-visible' : ''}`} aria-live="polite">{notice}</span>
  </div>
}
