import React from 'react';import {createRoot} from 'react-dom/client';
import OT from 'react-bootstrap/OverlayTrigger';import TT from 'react-bootstrap/Tooltip';
import {TooltipTrigger,Tooltip as RT,Button as RB,Focusable} from 'react-aria-components';
import {Tooltip as BT} from '@base-ui/react/tooltip';import {Tooltip as XT} from 'radix-ui';
const kids={button:<button type="button">t</button>,disabled:<button type="button" disabled>t</button>,span:<span>t</span>,focusableSpan:<span tabIndex={0}>t</span>};
const L={
 rb:k=><OT overlay={<TT id="x">TIP</TT>}>{k}</OT>,
 rac:k=><TooltipTrigger delay={0} closeDelay={0}>{k}<RT>TIP</RT></TooltipTrigger>,
 racFocusable:k=><TooltipTrigger delay={0} closeDelay={0}><Focusable>{k}</Focusable><RT>TIP</RT></TooltipTrigger>,
 racButton:()=><TooltipTrigger delay={0} closeDelay={0}><RB>t</RB><RT>TIP</RT></TooltipTrigger>,
 base:k=><BT.Provider delay={0}><BT.Root><BT.Trigger render={k}/><BT.Portal><BT.Positioner><BT.Popup>TIP</BT.Popup></BT.Positioner></BT.Portal></BT.Root></BT.Provider>,
 radix:k=><XT.Provider delayDuration={0}><XT.Root><XT.Trigger asChild>{k}</XT.Trigger><XT.Portal><XT.Content>TIP</XT.Content></XT.Portal></XT.Root></XT.Provider>};
window.run=(l,k)=>{window.__r?.unmount();document.body.innerHTML='<a href="#" id=s>s</a><div id=r style="padding:80px"></div>';window.__r=createRoot(document.getElementById('r'));window.__r.render(L[l](kids[k]))};
