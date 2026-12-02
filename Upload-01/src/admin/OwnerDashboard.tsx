import Link from 'next/link';
import NotificationRetry from './NotificationRetry';
import {headers} from 'next/headers';
import {cms} from '../lib/cms';
export default async function OwnerDashboard(){
 const payload=await cms();const {user}=await payload.auth({headers:await headers()});if(!user)return null;
 const counts=await Promise.all([
  payload.count({collection:'inquiries',overrideAccess:false,user,where:{status:{equals:'new'}}}),
  payload.count({collection:'distributor-applications',overrideAccess:false,user,where:{status:{equals:'new'}}}),
  payload.count({collection:'products',overrideAccess:false,user,where:{_status:{equals:'published'}}}),
  payload.count({collection:'products',overrideAccess:false,user,where:{_status:{equals:'draft'}}}),
 ]);
 return <section className="sk-owner-dashboard"><p className="sk-admin-eyebrow">STAR KOLOR / BUSINESS WORKSPACE</p><h1>Your website, at a glance.</h1><p>Review customer requests, update your range and keep your website current.</p><div className="sk-stat-grid">{['New inquiries','New distributor applications','Published products','Draft products'].map((label,i)=><Link key={label} href={i===0?'/admin/collections/inquiries':i===1?'/admin/collections/distributor-applications':'/admin/collections/products'}><span>{label}</span><strong>{counts[i].totalDocs}</strong><small>View records →</small></Link>)}</div><div className="sk-admin-actions">{[['Add product','/admin/collections/products/create'],['Edit homepage','/admin/globals/homepage'],['View inquiries','/admin/collections/inquiries'],['Open website','/']].map(([label,href])=><Link key={href} href={href}>{label} ↗</Link>)}</div><div className="sk-editor-guide"><h2>Where would you like to start?</h2><div><Link href="/admin/globals/site-settings"><strong>Company, header & footer</strong><span>Contact details, logos, navigation and catalogue mode.</span></Link><Link href="/admin/collections/pages"><strong>Website pages</strong><span>Edit text, images and page sections. Save drafts and preview before publishing.</span></Link><Link href="/admin/collections/news"><strong>News & resources</strong><span>Publish articles, FAQs, downloadable catalogues and instructions.</span></Link><Link href="/admin/collections/distributor-applications"><strong>Distributor applications</strong><span>A separate private inbox for potential partners.</span></Link></div><p>Products and pages marked Draft are private. Email notifications require server SMTP configuration; saved inquiries remain in your inbox even if email fails.</p>{user.role==='owner'&&<NotificationRetry/>}</div></section>
}
