import React from 'react'
import { FacebookLogo, InstagramLogo, LinkedinLogo, WechatLogo, WhatsappLogo, YoutubeLogo } from '@phosphor-icons/react'
import './SocialLinks.css'

const socialChannels = [
  { id: 'wechat', labels: ['微信', 'WeChat', 'WeChat'], icon: WechatLogo, locations: ['hero', 'footer'], qr: '/wechat-qr.png' },
  { id: 'whatsapp', labels: ['WhatsApp', 'WhatsApp', 'WhatsApp'], icon: WhatsappLogo, locations: ['hero', 'footer'] },
  { id: 'linkedin', labels: ['领英', 'LinkedIn', 'LinkedIn'], icon: LinkedinLogo, locations: ['hero', 'footer'] },
  { id: 'instagram', labels: ['Instagram', 'Instagram', 'Instagram'], icon: InstagramLogo, locations: ['hero', 'footer'] },
  { id: 'facebook', labels: ['Facebook', 'Facebook', 'Facebook'], icon: FacebookLogo, locations: ['footer'] },
  { id: 'youtube', labels: ['YouTube', 'YouTube', 'YouTube'], icon: YoutubeLogo, locations: ['footer'] },
]

export default function SocialLinks({ location = 'footer', language = 'en' }) {
  const [notice, setNotice] = React.useState('')
  const [activeQr, setActiveQr] = React.useState('')
  const timerRef = React.useRef()
  const comingSoon = language === 'zh' ? '链接即将补充' : language === 'ru' ? 'Ссылка скоро появится' : 'Link coming soon'
  const groupLabel = language === 'zh' ? '社交媒体' : language === 'ru' ? 'Социальные сети' : 'Social media'
  const channels = socialChannels.filter(channel => channel.locations.includes(location))

  const showNotice = label => {
    setNotice(`${label} · ${comingSoon}`)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setNotice(''), 1800)
  }

  React.useEffect(() => {
    const closeQr = event => event.key === 'Escape' && setActiveQr('')
    document.addEventListener('keydown', closeQr)
    return () => {
      window.clearTimeout(timerRef.current)
      document.removeEventListener('keydown', closeQr)
    }
  }, [])

  return <div className={`social-links social-links--${location}`} aria-label={groupLabel}>
    <div className="social-links__icons">
      {channels.map(({ id, labels, icon: Icon, qr }) => {
        const label = labels[language === 'zh' ? 0 : language === 'ru' ? 2 : 1]
        const qrLabel = language === 'zh' ? '扫码添加微信' : language === 'ru' ? 'Сканируйте, чтобы добавить в WeChat' : 'Scan to add us on WeChat'
        return <div className={`social-link${activeQr === id ? ' is-open' : ''}`} key={id}>
        <button type="button" aria-label={qr ? `${label}, ${qrLabel}` : `${label}, ${comingSoon}`} aria-expanded={qr ? activeQr === id : undefined} onClick={() => qr ? setActiveQr(current => current === id ? '' : id) : showNotice(label)}>
          <Icon size={location === 'hero' ? 34 : 38} weight="fill" aria-hidden="true"/>
        </button>
        {qr
          ? <span className="social-link__tooltip social-link__tooltip--qr" role="tooltip"><img src={qr} alt={qrLabel} width="890" height="890" loading="lazy" decoding="async"/><small>{qrLabel}</small></span>
          : <span className="social-link__tooltip" role="tooltip">{label}<small>{comingSoon}</small></span>}
      </div>})}
    </div>
    <span className={`social-links__notice${notice ? ' is-visible' : ''}`} aria-live="polite">{notice}</span>
  </div>
}
