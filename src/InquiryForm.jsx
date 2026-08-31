import React from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, Check, X } from 'lucide-react'
import './InquiryForm.css'

const copy={
  zh:{eyebrow:'PROJECT INQUIRY',title:'告诉我们你的产品计划',intro:'填写基础信息后，我们会结合剂型、目标市场与预计数量梳理合作路径。',name:'姓名 *',phone:'手机 / 固话',email:'邮箱 *',company:'公司名称',role:'职务',channel:'主营渠道',market:'目标销售市场 *',product:'产品方向与剂型 *',volume:'预计首批数量',message:'补充说明',consent:'我同意为本次项目沟通提交以上信息。',submit:'提交咨询',sending:'正在提交',close:'关闭咨询表单',discard:'表单尚未提交，确定要关闭吗？',required:'请填写所有必填项并确认信息使用授权。',invalidEmail:'请填写有效的邮箱地址。',success:'信息已提交，我们会尽快与你联系。',unavailable:'咨询服务暂时不可用，请直接发送邮件至 mrjk168@outlook.com。',error:'发送失败，请稍后重试，或直接发送邮件至 mrjk168@outlook.com。'},
  en:{eyebrow:'PROJECT INQUIRY',title:'Tell us about your product plan',intro:'Share the essentials and we will map the right format, market route and cooperation model.',name:'Name *',phone:'Phone',email:'Email *',company:'Company',role:'Role',channel:'Primary channel',market:'Target market *',product:'Product direction and format *',volume:'Estimated first order',message:'Additional notes',consent:'I agree to submit this information for project communication.',submit:'Send inquiry',sending:'Sending',close:'Close inquiry form',discard:'This inquiry has not been submitted. Close it anyway?',required:'Complete all required fields and confirm consent.',invalidEmail:'Enter a valid email address.',success:'Your inquiry has been submitted. We will contact you shortly.',unavailable:'The inquiry service is temporarily unavailable. Please email mrjk168@outlook.com.',error:'We could not send the form. Try again or email mrjk168@outlook.com.'},
  ru:{eyebrow:'PROJECT INQUIRY',title:'Расскажите о вашем продукте',intro:'Укажите основные данные, и мы предложим форму продукта и модель сотрудничества.',name:'Имя *',phone:'Телефон',email:'Email *',company:'Компания',role:'Должность',channel:'Основной канал',market:'Целевой рынок *',product:'Продукт и форма *',volume:'Первая партия',message:'Дополнительная информация',consent:'Я согласен передать эти данные для обсуждения проекта.',submit:'Отправить запрос',sending:'Отправка',close:'Закрыть форму',discard:'Форма ещё не отправлена. Всё равно закрыть?',required:'Заполните обязательные поля и подтвердите согласие.',invalidEmail:'Укажите корректный email.',success:'Запрос отправлен. Мы скоро свяжемся с вами.',unavailable:'Сервис временно недоступен. Напишите на mrjk168@outlook.com.',error:'Не удалось отправить форму. Повторите попытку или напишите на mrjk168@outlook.com.'},
}

export default function InquiryForm({open,onClose,language='en'}){
  const labels=copy[language]||copy.en
  const closeRef=React.useRef(null)
  const dialogRef=React.useRef(null)
  const formRef=React.useRef(null)
  const [status,setStatus]=React.useState('idle')
  const [message,setMessage]=React.useState('')
  const [errors,setErrors]=React.useState({})
  const requestClose=React.useCallback(()=>{
    const dirty=formRef.current&&[...new FormData(formRef.current).values()].some(value=>String(value).trim())
    if(dirty&&!window.confirm(labels.discard))return
    onClose()
  },[labels.discard,onClose])
  React.useEffect(()=>{
    if(!open)return
    const previous=document.activeElement
    const onKeyDown=event=>{
      if(event.key==='Escape'){requestClose();return}
      if(event.key!=='Tab')return
      const focusable=[...dialogRef.current?.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]):not([tabindex="-1"]),textarea:not([disabled])')||[]]
      if(!focusable.length)return
      const first=focusable[0],last=focusable[focusable.length-1]
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
    }
    document.body.classList.add('inquiry-open')
    document.addEventListener('keydown',onKeyDown)
    const beforeUnload=event=>{const dirty=formRef.current&&[...new FormData(formRef.current).values()].some(value=>String(value).trim());if(dirty){event.preventDefault();event.returnValue=''}}
    window.addEventListener('beforeunload',beforeUnload)
    requestAnimationFrame(()=>closeRef.current?.focus())
    return()=>{document.body.classList.remove('inquiry-open');document.removeEventListener('keydown',onKeyDown);window.removeEventListener('beforeunload',beforeUnload);previous?.focus?.()}
  },[open,requestClose])
  const submit=async event=>{
    event.preventDefault()
    const form=event.currentTarget
    const data=Object.fromEntries(new FormData(form))
    const nextErrors={}
    ;['name','email','market','product'].forEach(name=>{if(!data[name])nextErrors[name]=labels.required})
    if(data.email&&!/^\S+@\S+\.\S+$/.test(data.email))nextErrors.email=labels.invalidEmail
    if(data.consent!=='accepted')nextErrors.consent=labels.required
    if(Object.keys(nextErrors).length){setErrors(nextErrors);setStatus('error');setMessage(labels.required);requestAnimationFrame(()=>form.elements[Object.keys(nextErrors)[0]]?.focus());return}
    setErrors({})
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
  return createPortal(<div className="inquiry-overlay" role="presentation" onMouseDown={event=>{if(event.target===event.currentTarget)requestClose()}}>
    <section ref={dialogRef} className="inquiry-dialog" role="dialog" aria-modal="true" aria-labelledby="inquiry-title">
      <header className="inquiry-head"><div><span>{labels.eyebrow}</span><h2 id="inquiry-title">{labels.title}</h2><p>{labels.intro}</p></div><button ref={closeRef} type="button" onClick={requestClose} aria-label={labels.close}><X size={23} aria-hidden="true"/></button></header>
      <form ref={formRef} className="inquiry-form" onSubmit={submit} noValidate>
        <div className="inquiry-fields"><input className="inquiry-honeypot" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true"/>
        <label><span>{labels.name}</span><input name="name" maxLength="60" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name?'error-name':undefined}/>{errors.name&&<small id="error-name" className="field-error">{errors.name}</small>}</label><label><span>{labels.phone}</span><input name="phone" type="tel" inputMode="tel" maxLength="40" autoComplete="tel"/></label>
        <label><span>{labels.email}</span><input name="email" type="email" maxLength="100" autoComplete="email" spellCheck="false" required aria-invalid={!!errors.email} aria-describedby={errors.email?'error-email':undefined}/>{errors.email&&<small id="error-email" className="field-error">{errors.email}</small>}</label><label><span>{labels.company}</span><input name="company" maxLength="100" autoComplete="organization"/></label>
        <label><span>{labels.role}</span><input name="role" maxLength="60" autoComplete="organization-title"/></label><label><span>{labels.channel}</span><input name="channel" maxLength="100"/></label>
        <label><span>{labels.market}</span><input name="market" maxLength="100" autoComplete="off" required aria-invalid={!!errors.market} aria-describedby={errors.market?'error-market':undefined}/>{errors.market&&<small id="error-market" className="field-error">{errors.market}</small>}</label><label><span>{labels.product}</span><input name="product" maxLength="160" autoComplete="off" required aria-invalid={!!errors.product} aria-describedby={errors.product?'error-product':undefined}/>{errors.product&&<small id="error-product" className="field-error">{errors.product}</small>}</label>
        <label><span>{labels.volume}</span><input name="volume" maxLength="100"/></label><label className="inquiry-wide"><span>{labels.message}</span><textarea name="message" rows="2" maxLength="1200"/></label>
        <label className="inquiry-consent inquiry-wide"><input name="consent" type="checkbox" value="accepted" required aria-invalid={!!errors.consent} aria-describedby={errors.consent?'error-consent':undefined}/><span><Check size={13} aria-hidden="true"/>{labels.consent}</span>{errors.consent&&<small id="error-consent" className="field-error">{errors.consent}</small>}</label></div>
        <div className="inquiry-submit inquiry-wide"><p className={status==='error'?'is-error':status==='success'?'is-success':''} role="status">{message}</p><button type="submit" disabled={status==='sending'} aria-busy={status==='sending'}>{status==='sending'&&<span className="submit-spinner" aria-hidden="true"/>}{status==='sending'?labels.sending:labels.submit}<ArrowUpRight size={17} aria-hidden="true"/></button></div>
      </form>
    </section>
  </div>,document.body)
}
