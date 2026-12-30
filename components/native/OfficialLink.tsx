'use client';
import {track} from '@/lib/shipsite-events';

export function OfficialLink({href,label}:{href:string;label:string}) {
  function open(){
    const detail={placement:'hero_card',page_path:'/',target_host:'app.jumpa.chat'};
    track('task_start',{...detail,retry:false});
    track('task_complete',detail);
  }
  return <a className="ss-primary" href={href} rel="noreferrer" data-destination="official-jumpa" onClick={open} onAuxClick={e=>{if(e.button===1)open()}}>{label}</a>;
}
