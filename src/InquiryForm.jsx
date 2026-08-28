import React from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, Check, X } from 'lucide-react'
import './InquiryForm.css'

const copy={
  zh:{eyebrow:'PROJECT INQUIRY',title:'告诉我们你的产品计划',intro:'填写基础信息后，我们会结合剂型、目标市场与预计数量梳理合作路径。',name:'姓名 *',phone:'手机 / 固话',email:'邮箱 *',company:'公司名称',role:'职务',channel:'主营渠道',market:'目标销售市场 *',product:'产品方向与剂型 *',volume:'预计首批数量',message:'补充说明',consent:'我同意为本次项目沟通提交以上信息。',submit:'提交咨询',sending:'正在提交',close:'关闭咨询表单',required:'请填写所有必填项并确认信息使用授权。',invalidEmail:'请填写有效的邮箱地址。',success:'信息已提交，我们会尽快与你联系。',unavailable:'咨询服务暂时不可用，请直接发送邮件至 mrjk168@outlook.com。',error:'发送失败，请稍后重试，或直接发送邮件至 mrjk168@outlook.com。'},
  en:{eyebrow:'PROJECT INQUIRY',title:'Tell us about your product plan',intro:'Share the essentials and we will map the right format, market route and cooperation model.',name:'Name *',phone:'Phone',email:'Email *',company:'Company',role:'Role',channel:'Primary channel',market:'Target market *',product:'Product direction and format *',volume:'Estimated first order',message:'Additional notes',consent:'I agree to submit this information for project communication.',submit:'Send inquiry',sending:'Sending',close:'Close inquiry form',required:'Complete all required fields and confirm consent.',invalidEmail:'Enter a valid email address.',success:'Your inquiry has been submitted. We will contact you shortly.',unavailable:'The inquiry service is temporarily unavailable. Please email mrjk168@outlook.com.',error:'We could not send the form. Try again or email mrjk168@outlook.com.'},
  ru:{eyebrow:'PROJECT INQUIRY',title:'Расскажите о вашем продукте',intro:'Укажите основные данные, и мы предложим форму продукта и модель сотрудничества.',name:'Имя *',phone:'Телефон',email:'Email *',company:'Компания',role:'Должность',channel:'Основной канал',market:'Целевой рынок *',product:'Продукт и форма *',volume:'Первая партия',message:'Дополнительная информация',consent:'Я согласен передать эти данные для обсуждения проекта.',submit:'Отправить запрос',sending:'Отправка',close:'Закрыть форму',required:'Заполните обязательные поля и подтвердите согласие.',invalidEmail:'Укажите корректный email.',success:'Запрос отправлен. Мы скоро свяжемся с вами.',unavailable:'Сервис временно недоступен. Напишите на mrjk168@outlook.com.',error:'Не удалось отправить форму. Повторите попытку или напишите на mrjk168@outlook.com.'},
}

export default function InquiryForm({open,onClose,language='zh'}){
  const labels=copy[language]||copy.zh
  const closeRef=React.useRef(null)
  const [status,setStatus]=React.useState('idle')
  const [message,setMessage]=React.useState('')
  React.useEffect(()=>{
    if(!open)return
    const previous=document.activeElement
    const onKeyDown=event=>{if(event.key==='Escape')onClose()}
    document.body.classList.add('inquiry-open')
    document.addEventListener('keydown',onKeyDown)
    requestAnimationFrame(()=>closeRef.current?.focus())
    return()=>{document.body.classList.remove('inquiry-open');document.removeEventListener('keydown',onKeyDown);previous?.focus?.()}
  },[open,onClose])
  const submit=async event=>{
    event.preventDefault()
    const form=event.currentTarget
    const data=Object.fromEntries(new FormData(form))
    if(!data.name||!data.email||!data.market||!data.product||data.consent!=='accepted'){setStatus('error');setMessage(labels.required);return}
    if(data.email&&!/^\S+@\S+\.\S+$/.test(data.email)){setStatus('error');setMessage(labels.invalidEmail);return}
    setStatus('sending');setMessage('')
    try{
      const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
      const result=await response.json().catch(()=>({}))
      if(!response.ok){
        const error=new Error('Request failed')
        error.code=result.code
        throw error
      }
      setStatus('success');setMessage(labels.success);form.reset()
    }catch(error){
      setStatus('error')
      setMessage(error.code==='VALIDATION_ERROR'?labels.required:error.code==='INVALID_EMAIL'?labels.invalidEmail:error.code==='SERVICE_UNAVAILABLE'?labels.unavailable:labels.error)
    }
  }
  if(!open)return null
  return createPortal(<div className="inquiry-overlay" role="presentation" onMouseDown={event=>{if(event.target===event.currentTarget)onClose()}}>
    <section className="inquiry-dialog" role="dialog" aria-modal="true" aria-labelledby="inquiry-title">
      <header className="inquiry-head"><div><span>{labels.eyebrow}</span><h2 id="inquiry-title">{labels.title}</h2><p>{labels.intro}</p></div><button ref={closeRef} type="button" onClick={onClose} aria-label={labels.close}><X size={23}/></button></header>
      <form className="inquiry-form" onSubmit={submit} noValidate>
        <input className="inquiry-honeypot" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true"/>
        <label><span>{labels.name}</span><input name="name" maxLength="60" autoComplete="name" required/></label><label><span>{labels.phone}</span><input name="phone" maxLength="40" autoComplete="tel"/></label>
        <label><span>{labels.email}</span><input name="email" type="email" maxLength="100" autoComplete="email" required/></label><label><span>{labels.company}</span><input name="company" maxLength="100" autoComplete="organization"/></label>
        <label><span>{labels.role}</span><input name="role" maxLength="60" autoComplete="organization-title"/></label><label><span>{labels.channel}</span><input name="channel" maxLength="100"/></label>
        <label><span>{labels.market}</span><input name="market" maxLength="100" required/></label><label><span>{labels.product}</span><input name="product" maxLength="160" required/></label>
        <label><span>{labels.volume}</span><input name="volume" maxLength="100"/></label><label className="inquiry-wide"><span>{labels.message}</span><textarea name="message" rows="2" maxLength="1200"/></label>
        <label className="inquiry-consent inquiry-wide"><input name="consent" type="checkbox" value="accepted" required/><span><Check size={13}/>{labels.consent}</span></label>
        <div className="inquiry-submit inquiry-wide"><p className={status==='error'?'is-error':status==='success'?'is-success':''} role="status">{message}</p><button type="submit" disabled={status==='sending'}>{status==='sending'?labels.sending:labels.submit}<ArrowUpRight size={17}/></button></div>
      </form>
    </section>
  </div>,document.body)
}
