import {Link} from 'react-router-dom';
export function PageTitle({eyebrow,title,description,action}){return <div className="page-title"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{description&&<p>{description}</p>}</div>{action}</div>}
export function Stat({label,value,detail}){return <article className="stat-card"><span>{label}</span><strong>{value}</strong><small>{detail}</small></article>}
export function Status({value}){return <span className={`status ${value?.toLowerCase()}`}>{value}</span>}
export function Empty({title='Nothing here yet',text='Your information will appear here when it is available.'}){return <div className="empty"><span>✦</span><h3>{title}</h3><p>{text}</p></div>}
export function Loading(){return <div className="loading" role="status">Loading your information…</div>}
export function ErrorState({message,retry}){return <div className="error" role="alert"><strong>Something went wrong</strong><p>{message}</p><button className="btn secondary" onClick={retry}>Try again</button></div>}
export function VehicleImage({vehicle}){return vehicle.image?<img className="vehicle-image" src={vehicle.image} alt={`${vehicle.name}`} loading="lazy" onError={e=>{e.currentTarget.style.display='none';e.currentTarget.nextSibling.style.display='grid'}}/>:<div className="image-fallback" role="img" aria-label="Vehicle image unavailable">🏍️</div>}
export function VehicleLink({vehicle}){return <Link className="text-link" to={`/vehicles/${vehicle.id}`}>View details →</Link>}
