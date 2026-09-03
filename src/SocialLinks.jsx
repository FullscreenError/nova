import React from 'react'
import { FacebookLogo, InstagramLogo, LinkedinLogo, WechatLogo, WhatsappLogo, YoutubeLogo } from '@phosphor-icons/react'
import './SocialLinks.css'

const socialChannels = [
  { id: 'wechat', labels: ['微信', 'WeChat', 'WeChat'], icon: WechatLogo, locations: ['hero', 'footer', 'inquiry'], qr: '/wechat-qr.png' },
  { id: 'whatsapp', labels: ['WhatsApp', 'WhatsApp', 'WhatsApp'], icon: WhatsappLogo, locations: ['hero', 'footer', 'inquiry'], href: 'https://wa.me/8613302498797', qr: '/whatsapp-qr.png' },
  { id: 'linkedin', labels: ['领英', 'LinkedIn', 'LinkedIn'], icon: LinkedinLogo, locations: ['hero', 'footer', 'inquiry'], href: 'https://www.linkedin.com/in/mingri-brbr-529572415' },
  { id: 'instagram', labels: ['Instagram', 'Instagram', 'Instagram'], icon: InstagramLogo, locations: ['hero', 'footer', 'inquiry'], href: 'https://www.instagram.com/mingribrbr/' },
  { id: 'facebook', labels: ['Facebook', 'Facebook', 'Facebook'], icon: FacebookLogo, locations: ['footer', 'inquiry'], href: 'https://www.facebook.com/profile.php?id=61590752849268' },
  { id: 'youtube', labels: ['YouTube', 'YouTube', 'YouTube'], icon: YoutubeLogo, locations: ['footer', 'inquiry'], href: 'https://www.youtube.com/@MingriBRBR' },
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
        const iconSize = location === 'hero' ? 34 : location === 'inquiry' ? 30 : 38
        const label = labels[language === 'zh' ? 0 : language === 'ru' ? 2 : 1]
        const qrLabel = id === 'wechat'
          ? language === 'zh' ? '扫码添加微信' : language === 'ru' ? 'Сканируйте, чтобы добавить в WeChat' : 'Scan to add us on WeChat'
          : language === 'zh' ? '扫码添加 WhatsApp' : language === 'ru' ? 'Сканируйте, чтобы добавить в WhatsApp' : 'Scan to add us on WhatsApp'
        const visitLabel = language === 'zh' ? `打开${label}` : language === 'ru' ? `Открыть ${label}` : `Open ${label}`
        return <div className={`social-link${activeQr === id ? ' is-open' : ''}`} key={id}>
        {href
          ? <a href={href} target="_blank" rel="noreferrer" aria-label={visitLabel}><Icon size={iconSize} weight="fill" aria-hidden="true"/></a>
          : <button type="button" aria-label={`${label}, ${qrLabel}`} aria-expanded={activeQr === id} onClick={() => setActiveQr(current => current === id ? '' : id)}><Icon size={iconSize} weight="fill" aria-hidden="true"/></button>}
        {qr
          ? <span className="social-link__tooltip social-link__tooltip--qr" role="tooltip"><img src={qr} alt={qrLabel} width={id === 'wechat' ? 770 : 600} height={id === 'wechat' ? 770 : 600} loading="lazy" decoding="async"/><small>{qrLabel}</small></span>
          : <span className="social-link__tooltip" role="tooltip">{visitLabel}</span>}
      </div>})}
    </div>
  </div>
}
