import React from 'react'
import { FacebookLogo, InstagramLogo, LinkedinLogo, WechatLogo, WhatsappLogo, YoutubeLogo } from '@phosphor-icons/react'
import './SocialLinks.css'

const socialChannels = [
  { id: 'wechat', labels: ['微信', 'WeChat', 'WeChat'], icon: WechatLogo, locations: ['hero', 'footer'], qr: '/wechat-qr.png' },
  { id: 'whatsapp', labels: ['WhatsApp', 'WhatsApp', 'WhatsApp'], icon: WhatsappLogo, locations: ['hero', 'footer'], href: 'https://wa.me/8613302498797' },
  { id: 'linkedin', labels: ['领英', 'LinkedIn', 'LinkedIn'], icon: LinkedinLogo, locations: ['hero', 'footer'], href: 'https://www.linkedin.com/in/mingri-brbr-529572415' },
  { id: 'instagram', labels: ['Instagram', 'Instagram', 'Instagram'], icon: InstagramLogo, locations: ['hero', 'footer'], href: 'https://www.instagram.com/mingribrbr/' },
  { id: 'facebook', labels: ['Facebook', 'Facebook', 'Facebook'], icon: FacebookLogo, locations: ['footer'], href: 'https://www.facebook.com/profile.php?id=61590752849268' },
  { id: 'youtube', labels: ['YouTube', 'YouTube', 'YouTube'], icon: YoutubeLogo, locations: ['footer'], href: 'https://www.youtube.com/@MingriBRBR' },
]

export default function SocialLinks({ location = 'footer', language = 'en' }) {
  const [activeQr, setActiveQr] = React.useState('')
  const groupLabel = language === 'zh' ? '社交媒体' : language === 'ru' ? 'Социальные сети' : 'Social media'
  const channels = socialChannels.filter(channel => channel.locations.includes(location))

  React.useEffect(() => {
    const closeQr = event => event.key === 'Escape' && setActiveQr('')
    document.addEventListener('keydown', closeQr)
    return () => {
      document.removeEventListener('keydown', closeQr)
    }
  }, [])

  return <div className={`social-links social-links--${location}`} aria-label={groupLabel}>
    <div className="social-links__icons">
      {channels.map(({ id, labels, icon: Icon, qr, href }) => {
        const label = labels[language === 'zh' ? 0 : language === 'ru' ? 2 : 1]
        const qrLabel = language === 'zh' ? '扫码添加微信' : language === 'ru' ? 'Сканируйте, чтобы добавить в WeChat' : 'Scan to add us on WeChat'
        const visitLabel = language === 'zh' ? `打开${label}` : language === 'ru' ? `Открыть ${label}` : `Open ${label}`
        return <div className={`social-link${activeQr === id ? ' is-open' : ''}`} key={id}>
        {qr
          ? <button type="button" aria-label={`${label}, ${qrLabel}`} aria-expanded={activeQr === id} onClick={() => setActiveQr(current => current === id ? '' : id)}><Icon size={location === 'hero' ? 34 : 38} weight="fill" aria-hidden="true"/></button>
          : <a href={href} target="_blank" rel="noreferrer" aria-label={visitLabel}><Icon size={location === 'hero' ? 34 : 38} weight="fill" aria-hidden="true"/></a>}
        {qr
          ? <span className="social-link__tooltip social-link__tooltip--qr" role="tooltip"><img src={qr} alt={qrLabel} width="890" height="890" loading="lazy" decoding="async"/><small>{qrLabel}</small></span>
          : <span className="social-link__tooltip" role="tooltip">{visitLabel}</span>}
      </div>})}
    </div>
  </div>
}
