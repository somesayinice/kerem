var _t,gd,sg,$i,Yh,fa,yd,ha,_d,jh,qh,rg,Vr=Symbol.for("pv"),pa={},ma=[],og=/^m(i|n|o|s|text|space)$/,vd=Array.isArray,wd=ma.slice,ws=Object.assign;function vs(n){n&&n.parentNode&&n.remove()}function ca(n,e,t,i,s){var r={type:n,props:e,key:t,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Vr,__v:s||++gd,__i:-1,__u:0};return!s&&_t.vnode&&_t.vnode(r),r}function ft(n){return n.children}function ua(n,e){this.props=n,this.context=e,this.__g=0}function bs(n,e){if(e!=null){for(var t;e<n.__k.length;e++)if((t=n.__k[e])&&t.__e)return t.__e;if(typeof n.type!="function"||n.props.__P)return null}return n.__&&bs(n.__,n.__i+1)}function pd(n){(8&n.__g||(n.__g|=8,$i.push(n),fa++))&&Yh==_t.debounceRendering||((Yh=_t.debounceRendering)||queueMicrotask)(bd)}function bd(){try{for(var n,e,t,i,s,r,o,a=1;$i.length;)if(_t.__k&&_t.__k(),$i.length>a&&$i.sort(yd),n=$i.shift(),a=$i.length,n&&8&n.__g&&(s=n.__P)&&(i=(e=n.__v).__e,r=[],o=[],(t=ws({constructor:Vr},e)).__v=e.__v+1,_t.vnode&&_t.vnode(t),Zh(s,t,e,n.__n,s.namespaceURI,32&e.__u?[i]:null,r,i||bs(e),32&e.__u,o),t.__v=e.__v,t.__.__k[t.__i]=t,Td(r,t,o),e.__=e.__e=null,t.__e!=i))for(;(t=t.__)&&t.__c&&!t.props.__P;)t.__e=null,t.__k.some(function(h){return h&&(t.__e=h.__e)})}finally{(fa=$i.length)&&(Yh||queueMicrotask)(bd)}}function xd(n,e,t,i,s,r,o,a,h,l,c){var f,p,u,m,b,g,_,v=i.__k||ma;for(vd(e)||(e=[e]),h=ag(t,e,v,h,g=e.length),f=0;f<g;f++)(u=t.__k[f])!=null&&(p=~u.__i&&v[u.__i]||pa,u.__i=f,_=Zh(n,u,p,s,r,o,a,h,l,c),m=u.__e,(p.ref!=u.ref||8&p.__u)&&(p.ref&&Kh(p.ref,null,u,p),u.ref&&c.push(u.ref,u.__c||m,u)),b=b||m,!(4&u.__u)||u.__v&&h&&h==p.__e&&typeof u.type=="function"?typeof u.type=="function"&&_!==void 0?h=_:m&&(h=m.nextSibling):h=Md(u,h,n,!p.__v),p.__&&(p.__=p.__e=null),u.__u&=-21);return t.__e=b,h}function ag(n,e,t,i,s){var r,o,a,h,l,c,f,p,u,m=t.length,b=m,g=0,_=0,v=n.__k=Array(s);for(r=0;r<s;r++)(o=e[r])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=v[r]=ca(null,o):vd(o)?o=v[r]=ca(ft,{children:o}):o.constructor===Vr&&o.__b?o=v[r]=ca(o.type,o.props,o.key,o.ref,o.__v):v[r]=o,h=r+g,o.__=n,o.__b=n.__b+1,a=null,~(l=o.__i=lg(o,t,h,b))&&(b--,(a=t[l])&&(a.__u|=2)),a&&a.__v?(o.__u|=16,l==h-1?g--:l==h+1?g++:l!=h&&(l>h?g--:g++,_=1)):(~l||(s>m?g--:s<m&&g++),typeof o.type!="function"&&(o.__u|=4))):v[r]=null;if(_){for(c=[],f=[],r=0;r<s;r++)if((o=v[r])&&16&o.__u){for(g=0,p=c.length;g<p;)c[u=g+p>>1]<o.__i?g=u+1:p=u;c[g]=o.__i,f[r]=g+1}for(g=c.length;r--;)f[r]&&(f[r]==g?g--:v[r].__u|=4)}if(b)for(r=0;r<m;r++)!(a=t[r])||2&a.__u||(a.__e==i&&(i=bs(a)),Jh(a,a));return i}function Md(n,e,t,i){var s,r,o,a,h;if(typeof n.type=="function"){if(n.props.__P)return e;if(s=n.__k)for(r=0;r<s.length;r++)(o=s[r])&&(o.__=n,e=Md(o,e,t,!1));return e}for(e&&!e.parentNode&&(e=bs(n))&&!e.parentNode&&(e=null),a=n.__e,h=e;h&&h.nodeType==8;)h=h.nextSibling;for(a!=h&&(!i&&t.moveBefore&&a.parentNode?t.moveBefore(a,e):t.insertBefore(a,e||null)),e=a;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function lg(n,e,t,i){var s,r=n.key,o=n.type,a=e[t],h=a&&!(2&a.__u);if(a===null&&r==null||h&&r==a.key&&o==a.type)return t;if(i>(h?1:0)){for(s=t-1;s>=0;s--)if((a=e[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s;for(s=t+1;s<e.length;s++)if((a=e[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s}return-1}function md(n,e,t){t==null&&(t=""),e[0]=="-"?n.setProperty(e,t):n[e]=t}function la(n,e,t,i,s){var r,o;if(e=="style")if(typeof t=="string")n.style.cssText=t;else{if(typeof i=="string"&&(n.style.cssText=i=""),i)for(e in i)t&&e in t||md(n.style,e);if(t)for(e in t)i&&t[e]===i[e]||md(n.style,e,t[e])}else if(e[0]=="o"&&e[1]=="n")typeof t!="function"&&(t=null),(n.__e||(n.__e={}))[e]=t,t&&typeof i=="function"||(o=qh[e]||(qh[e]=hg(e)),(n.__a||(n.__a={}))[e]=jh,r=e!=(e=e.replace(_d,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),t?n.addEventListener(e,o,r):n.removeEventListener(e,o,r));else{if(s=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in n)try{return void(n[e]=t??"")}catch{}if(typeof t=="function")return;t==null||t===!1&&e[4]!="-"?n.removeAttribute(e):n.setAttribute(e,e=="popover"&&t==1?"":t)}}function hg(n){return function(e){var t=this.__e;if(t){if(t=t[n],e[ha]==null)e[ha]=jh++;else if(e[ha]<this.__a[n])return;return t(_t.event?_t.event(e):e)}}}function Zh(n,e,t,i,s,r,o,a,h,l){var c,f,p,u,m,b,g,_,v,x,S,E,T,y,w,I,R,k,z=e.type;if(e.constructor!==Vr)return null;128&t.__u&&(h=32&t.__u,c=t.__c.__z)&&(e.__u|=h,f=r=[],c.nodeType==8?a=da(c,r):r.push(c),a=r[0]||a),(c=_t.__b)&&c(e);e:if(typeof z=="function"){p=o.length;try{if(_=e.props,v=(c=z.prototype)&&c.render,x=(c=z.contextType)&&i[c.__c],S=c?x?x.props.value:c.__:i,(u=t.__c)?(e.__c=u,2&u.__g&&(u.__g|=1)):(v?e.__c=u=new z(_,S):(e.__c=u=new ua(_,S),u.constructor=z,u.render=ug),x&&x.sub(u),u.state||(u.state={}),u.__n=i,u.__g|=8,u.__h=[],u.__k=[]),v&&(u.__s||(u.__s=u.state),z.getDerivedStateFromProps&&(u.__s==u.state&&(u.__s=ws({},u.__s)),ws(u.__s,z.getDerivedStateFromProps(_,u.__s)))),m=u.props,b=u.state,u.__v=e,t.__c){if(_!==m&&v&&!z.getDerivedStateFromProps&&u.componentWillReceiveProps&&u.componentWillReceiveProps(_,S),e.__v==t.__v&&!(8&u.__g)||!(4&u.__g)&&u.shouldComponentUpdate&&u.shouldComponentUpdate(_,u.__s,S)===!1){e.__v!=t.__v&&(u.props=_,u.state=u.__s,u.__g&=-9),e.__e=t.__e,e.__k=t.__k,e.__k.some(function(F){F&&(F.__=e)}),ma.push.apply(u.__h,u.__k),u.__k=[],u.__h.length&&o.push(u),a=bs(t);break e}u.componentWillUpdate&&u.componentWillUpdate(_,u.__s,S),v&&u.componentDidUpdate&&u.__h.push(function(){u.componentDidUpdate(m,b,g)})}else v&&!z.getDerivedStateFromProps&&u.componentWillMount&&u.componentWillMount(),v&&u.componentDidMount&&u.__h.push(u.componentDidMount);u.context=S,u.props=_,u.__P=n,u.__g&=-5,E=_t.__r,T=v?1:25;do u.__g&=-9,E&&E(e),c=u.render(u.props,u.state=u.__s,u.context);while(8&u.__g&&--T);v&&(ma.push.apply(u.__h,u.__k),u.__k=[]),u.state=u.__s,u.getChildContext&&(i=ws({},i,u.getChildContext())),v&&t.__c&&u.getSnapshotBeforeUpdate&&(g=u.getSnapshotBeforeUpdate(m,b)),y=c&&c.type===ft&&c.key==null?c.props.children:c,_.__P&&(c=a,s=(n=_.__P).namespaceURI,h=r=null,t.props&&t.props.__P!=n&&(t.__k.some(function(F){F&&Jh(F,F)}),t.__k=null),a=t.__k&&bs(t,0)),a=xd(n,y,e,t,i,s,r,o,a,h,l),_.__P&&(e.__e=null,a=c),e.__u&=-161,f&&f.some(vs),u.__h.length&&o.push(u),1&u.__g&&(u.__g&=-4)}catch(F){if(o.length=p,e.__v=null,h||r)if(F&&F.then){if(e.__u|=128|h,r){for(~(R=r.indexOf(a||void 0))||(R=r.length);(k=r[R-1])&&k.nodeType==8;)R--;for(;R<r.length;R++)if(k=r[R])if(r[R]=null,w){if(k==I)break}else{if(k.nodeType!=8)break;k.data.startsWith("$s")&&(I=da(w=k))}}if(!w){for(;a&&a.nodeType==8&&a.nextSibling;)a=a.nextSibling;w=a}(c=da(w=e.__c.__z||(e.__c.__z=w)))?(e.__e=w,a=c):e.__e=a,a=a&&a.nextSibling}else r&&r.some(vs);else e.__e=t.__e;e.__k||(e.__k=t.__k||[]),e.__k.some(function(B){B&&(B.__=e)}),F&&F.then||Sd(e),(c=t.__c)&&c.__v!=e&&((e.__c=c).__v=e),_t.__e(F,e,t)}}else a=e.__e=cg(t.__e,e,t,i,s,r,o,h,l,n);return(c=_t.diffed)&&c(e),a}function da(n,e){if(n&&n.nodeType==8&&n.data.startsWith("$s"))for(var t=1;n=n.nextSibling;){if(n.nodeType==8){if(n.data.startsWith("$s"))t++;else if(n.data.startsWith("/$s")&&!--t)return n}e&&e.push(n)}}function Sd(n){n&&(n.__c&&(n.__c.__g|=4),n.__k&&n.__k.some(Sd))}function Td(n,e,t){for(var i=0;i<t.length;)Kh(t[i++],t[i++],t[i++]);_t.__c&&_t.__c(e,n),n.some(function(s){try{n=s.__h,s.__h=[],n.some(function(r){r.call(s)})}catch(r){_t.__e(r,s.__v)}})}function cg(n,e,t,i,s,r,o,a,h,l){var c,f,p,u,m,b,g,_,v=t.props||pa,x=e.props,S=e.type;if(S=="svg"?s="http://www.w3.org/2000/svg":S=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),r){for(c=0;c<r.length;c++)if((m=r[c])&&(S?m.localName==S:m.nodeType==3)){n=m,r[c]=null;break}}if(!n){if(_=l.ownerDocument||document,!S)return _.createTextNode(x);n=_.createElementNS(s,S,x.is?x:l),a&&(_t.__m&&_t.__m(e,r),a=!1),r=null}if(S){if(l=S=="template"&&n.content||n,r=S=="textarea"&&x.defaultValue!=null?null:r&&wd.call(l.childNodes),!a&&r)for(v={},c=0;c<n.attributes.length;c++)v[(m=n.attributes[c]).name]=m.value;for(c in v)m=v[c],c=="dangerouslySetInnerHTML"?p=m:c=="children"||c in x||c=="value"&&"defaultValue"in x||c=="checked"&&"defaultChecked"in x||la(n,c,null,m,s);for(c in x)m=x[c],c=="children"?u=m:c=="dangerouslySetInnerHTML"?f=m:c=="value"?b=m:c=="checked"?g=m:a&&typeof m!="function"||v[c]===m||la(n,c,m,v[c],s);f?(a||p&&(f.__html==p.__html||f.__html==n.innerHTML)||(n.innerHTML=f.__html),e.__k=[]):(p&&(n.textContent=""),(S=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&og.test(S))&&(s="http://www.w3.org/1999/xhtml"),xd(l,u,e,t,i,s,r,o,r?r[0]:t.__k&&bs(t,0),a,h),r&&r.some(vs)),a&&S!="textarea"||(c="value",S=="progress"&&b==null?n.removeAttribute(c):b==null||b===n[c]&&(S!="progress"||b)||la(n,c,b,v[c],s),c="checked",g!=null&&g!=n[c]&&la(n,c,g,v[c],s))}else v===x||a&&n.data==x||(n.data=x);return n}function Kh(n,e,t,i){try{typeof n=="function"?e?e.__x=n(e)||1:i&&(i=i.__c||i.__e)&&(e=i.__x)&&(i.__x=null,typeof e=="function"?e():n(null)):n.current=e}catch(s){_t.__e(s,t)}}function Jh(n,e,t){var i,s,r,o;if(_t.unmount&&_t.unmount(n),!(i=n.ref)||i.current&&i.current!=n.__e||Kh(i,null,e,n),i=n.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(a){_t.__e(a,e)}i.__P=i.__n=null}if(i=n.__k)for(o=0;o<i.length;o++)i[o]&&Jh(i[o],e,typeof n.type!="function"||t&&!n.props.__P);t||((i=n.__c)&&(i=i.__z)&&(s=da(i,r=[]))&&(i==n.__e&&r.some(vs),vs(s),vs(i)),vs(n.__e)),n.__e=n.__c=n.__=null}function ug(n,e,t){return this.constructor(n,t)}function Ed(n,e){var t,i,s,r;_t.__&&_t.__(n,e),e.nodeType==9&&(e=e.documentElement),i=(t=n&&32&n.__u)?null:e.__k,e.__k=ca(ft,{children:[n]}),s=[],r=[],Zh(e,e.__k,i||pa,pa,e.namespaceURI,i?null:e.firstChild?wd.call(e.childNodes):null,s,i?i.__e:e.firstChild,t,r),Td(s,e.__k,r),e.__k.props.children=null}_t={__e:function(n,e,t,i){for(var s,r,o;e=e.__;)if((s=e.__c)&&(e=s.__v)&&!(1&s.__g)){s.__g|=4;try{if((o=(r=s.constructor)&&r.getDerivedStateFromError)&&s.setState(r.getDerivedStateFromError(n)),s.componentDidCatch&&(s.componentDidCatch(n,i||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(a){n=a}}throw fa=0,n}},gd=0,sg=function(n){return n!=null&&n.constructor===Vr},ua.prototype.setState=function(n,e){var t=this.__s;t&&t!=this.state||(t=this.__s=ws({},this.state)),typeof n=="function"&&(n=n(ws({},t),this.props)),n&&(ws(t,n),this.__v&&(e&&this.__k.push(e),pd(this)))},ua.prototype.forceUpdate=function(n){this.__v&&(this.__g|=4,n&&this.__h.push(n),pd(this))},ua.prototype.render=ft,$i=[],fa=0,yd=function(n,e){return n.__v.__b-e.__v.__b},ha=Symbol(),_d=/(PointerCapture)$|Capture$/i,jh=0,qh={},rg=0;var Nd,Gn,Ad,Qh=Object.is,Xr=0,kd=[],ga=[],rn=_t,Cd=rn.__r,Rd=rn.diffed,Id=rn.__c,Pd=rn.unmount;function tc(n){var e=Nd++;rn.__h&&rn.__h(Gn,e,Xr||n),Xr=0;var t=Gn.__H||(Gn.__H={__:[],__h:[]});return t.__[e]||(t.__[e]={})}function Qe(n){return Xr=1,dg(Bd,n)}function dg(n,e,t){var i,s=tc(2);return s.t=n,s.__c||(s.__=[t?t(e):Bd(void 0,e),function(r){var o=(s.__N||s.__)[0],a=s.t(o,r);Qh(o,a)||(s.__N=[a,s.__[1]],s.__c.setState({}))}],s.__c=Gn,Gn.__f||(Gn.__f=!0,Gn.shouldComponentUpdate=(i=Gn.shouldComponentUpdate,function(r,o,a){var h=this.__H;if(!h)return!0;var l=!1,c=this.props!=r;if(h.__.some(function(p){p.__N&&(l=!0,Qh(p.__[0],p.__N[0])||(c=!0))}),i){var f=i.call(this,r,o,a);return l?f||c:f}return!l||c}))),s.__}function Cn(n,e){var t=tc(3);!rn.__s&&Od(t.__H,e)&&(t.__P=!0,t.__=n,t.u=e,Gn.__H.__h.push(t))}function $s(n){return Xr=5,Ys(function(){return{current:n}},[])}function Ys(n,e){var t=tc(7);return Od(t.__H,e)&&(t.__=n(),t.__H=e),t.__}function Fd(n,e){return Xr=8,Ys(function(){return n},e)}function Ud(n){for(var e,t=[],i=function(){try{Wr(e)}catch(s){n?rn.__e(s,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw s},t.push(e))}};e=ga.shift();)i();ga=t}function fg(){var n;do for(Ud(1);n=kd.shift();){var e=n.__H;if(n.__P&&e)try{e.__h.some(Wr),e.__h.some(ec),e.__h=[]}catch(t){e.__h=[],rn.__e(t,n.__v)}}while(ga.length)}rn.__k=Ud,rn.__r=function(n){Cd&&Cd(n);var e=n.__c,t=e.__H;t&&(Gn==e?e.__h=[]:(t.__h.some(Wr),t.__h.some(ec)),t.__h=[],t.__.some(function(i){i.__N&&(i.__=i.__N),i.u=i.__N=void 0})),Gn=e,Nd=0},rn.diffed=function(n){Rd&&Rd(n);var e=n.__c;e&&e.__H&&(e.__H.__h.length&&Ld(kd.push(e)),e.__H.__.some(function(t){t.u&&(t.__H=t.u)})),Gn=null},rn.__c=function(n,e){e.some(function(t){try{t.__h.some(Wr),t.__h=t.__h.filter(function(i){return!i.__||ec(i)})}catch(i){t.__h=[function(){throw i}]}}),Id&&Id(n,e)},rn.unmount=function(n){Pd&&Pd(n);var e,t,i=n.__c;i&&i.__H&&(i.__H.__.some(function(s){try{if(s.__P&&s.__c){if(t===void 0){for(t=n.__;t&&(!t.__c||!t.__c.__P);)t=t.__;t=t&&t.__c}s.__P=t,Ld(ga.push(s))}else Wr(s)}catch(r){e=r}}),i.__H=void 0,e&&rn.__e(e,i.__v))};var Dd=typeof requestAnimationFrame=="function";function pg(n){var e=function(){clearTimeout(t),Dd&&cancelAnimationFrame(i),setTimeout(n)},t=setTimeout(e,35),i=Dd&&requestAnimationFrame(e)}function Ld(n){n!=1&&Ad==rn.requestAnimationFrame||((Ad=rn.requestAnimationFrame)||pg)(fg)}function Wr(n){var e=n.__c;typeof e=="function"&&(n.__c=void 0,e())}function ec(n){n.__c=n.__()}function Od(n,e){return!n||n.length!=e.length||e.some(function(t,i){return!Qh(t,n[i])})}function Bd(n,e){return typeof e=="function"?e(n):e}var nc=["area","project","action","event","block","worship","deed","trial","mercy","tending","token","root","setting","inbox"],qs=(n,e,t)=>`${String(n).padStart(14,"0")}.${String(e).padStart(5,"0")}.${t}`,mg=n=>Number(n.slice(0,14)),Yi=class{constructor(e="here",t={}){this.who=e,this.data=t,this.last=0,this.n=0,this.rev=0,this._see()}_see(){for(let e in this.data)for(let t in this.data[e])this._note(this.data[e][t][1])}_note(e){let t=mg(e),i=Number(e.slice(15,20));t>this.last?(this.last=t,this.n=i):t===this.last&&i>this.n&&(this.n=i)}stamp(e=Date.now()){return e>this.last?(this.last=e,this.n=0):this.n++,qs(this.last,this.n,this.who)}set(e,t,i,s=this.stamp()){if(!nc.includes(e))throw new Error(`Unknown kind ${e}`);let r=this.data[`${e}/${t}`]??={},o=!1;for(let a in i){if(i[a]===void 0)continue;let h=r[a];h&&h[1]>=s||(r[a]=[i[a],s],o=!0)}return o&&(this.rev++,this._note(s)),t}has(e,t){return!!this.data[`${e}/${t}`]}merge(e){let t=0;for(let i in e){if(!nc.includes(i.split("/")[0])||typeof e[i]!="object")continue;let s=this.data[i]??={};for(let r in e[i]){let o=e[i][r];!Array.isArray(o)||typeof o[1]!="string"||(!s[r]||o[1]>s[r][1])&&(s[r]=o,t++,this._note(o[1]))}}return t&&this.rev++,t}view(){if(this._view&&this._viewRev===this.rev)return this._view;let e=Object.fromEntries(nc.map(t=>[t,{}]));for(let t in this.data){let i=t.indexOf("/"),s=t.slice(0,i),r=t.slice(i+1),o={id:r};for(let a in this.data[t])o[a]=this.data[t][a][0];o.deleted||(e[s][r]=o)}return this._view=e,this._viewRev=this.rev,e}snapshot(){return{v:1,who:this.who,data:this.data}}},on=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);function ri(n){let e=0xcbf29ce484222325n;for(let t of n)e^=BigInt(t.codePointAt(0)),e=e*0x100000001b3n&0xffffffffffffffffn;return e.toString(36)}var ye={version:1,translation:"World English Bible (public domain)",readme:"Every number the garden uses lives here. 'basis' says how the rule stands to the text: 'stated' means Proverbs says it; 'inferred' means it was extended from a proverb and is open to argument; 'outside' means it does not come from Proverbs at all. Order 1 is what an act does where it lands. Order 2 is what follows later or elsewhere.",spring:{verses:["4:23","14:27","13:14"],basis:"stated",note:"Worship is not one good among others. Its level multiplies all growth, so no amount of work elsewhere can stand in for it, and it is never priced in tokens (3:15, 23:23).",start:60,keep:.88,reading:6,prayer:6,fullFlowAt:80,maxFlow:1.15,rotBelow:50,rotPerDay:3.5,healPerDay:4,healBase:.3,prayedFor:{vigor:1.5,verses:["16:3","3:6"]}},tending:{verses:["13:4","27:18","12:11"],basis:"stated",windowDays:7,vigorPerDay:2.4,fadePerDay:.03,cap:1.25,defaultHours:.25,beyondPriceHours:1,excess:{over:2.2,domain:"body",perDay:1.2,verses:["23:4","25:16"]}},neglect:{verses:["24:30","24:31","24:33","24:34"],basis:"stated",note:"Little by little, then all at once: each day adds more when thorns are already there.",perDay:2.5,compounding:60,clearPerDay:5,chokePerThorn:4e-4,sickenPerRot:6e-4},deferred:{verses:["13:12","3:28"],basis:"stated",thornsPerItem:.4,thornsCap:2,vigorPerItem:.25,vigorCap:1.2},longingFulfilled:{verses:["13:12"],basis:"stated",vigor:8,bloom:45,elsewhere:1.5,after:1},trial:{verses:["24:10","16:9","27:1"],basis:"stated",note:"Trouble is not read as guilt. A trial breaks limbs but brings no thorns and no rot, and the tree is not blamed for it.",vigorPerWeight:6,scarDays:45},mercy:{verses:["28:13","24:16"],basis:"inferred",note:"Proverbs promises mercy to the one who confesses and renounces. Halving the consequences still to come, rather than cancelling them, is this app's guess.",pendingKept:.5,rot:-25,spring:8},rest:{verses:[],basis:"outside",note:"No thorns grow on the day of rest. This comes from the fourth commandment (Exodus 20:8-11), not from Proverbs."},domains:{marriage:{label:"Marriage",tree:"pomegranate",hours:3,words:["wife","husband","spouse","anniversary","date night","marriage","honey","flowers"]},children:{label:"Children",tree:"olive",hours:4,words:["kids","kid","child","children","son","daughter","school","homework","homeschool","bedtime","pediatrician","recital","soccer","playdate","teacher","curriculum","co-op"]},church:{label:"Church",tree:"cedar",hours:4,words:["church","sermon","session","elder","elders","deacon","presbytery","liturgy","worship service","pastoral","congregation","catechism","bible study","communion","baptism","hymn","preach","preaching","ordination","missionary","visitation","parish"]},work:{label:"Work",tree:"fig",hours:5,words:["work","shift","clinic","patient","patients","hospital","chart","charting","client","meeting","manager","project","deadline","office","report","invoice","payroll","credentialing","license","conference call"]},study:{label:"Study and writing",tree:"almond",hours:3,words:["write","writing","book","chapter","manuscript","essay","article","read","reading","study","research","editor","publisher","footnote","footnotes","course","exam","hebrew","greek","notes","draft"]},home:{label:"Home",tree:"vine",hours:2.5,words:["house","home","repair","fix","plumber","plumbing","electrician","garage","lawn","yard","clean","laundry","dishes","groceries","furniture","paint","roof","filter","contractor","lumber","hardware","trash","recycling","car","registration","oil change","address change"]},money:{label:"Money",tree:"date",hours:.75,words:["pay","bill","bills","bank","budget","tax","taxes","mortgage","insurance","loan","refund","statement","account","credit card","investment","tithe","escrow","premium","receipt","subscription"]},body:{label:"Body",tree:"apple",hours:2.5,words:["gym","run","workout","exercise","sleep","dentist","doctor","physical","walk","lift","stretch","prescription","appointment with dr","diet","haircut"]},neighbor:{label:"Neighbor",tree:"oak",hours:1,words:["neighbor","friend","friends","visit","hospitality","dinner with","help","volunteer","gift","birthday","thank you","thank-you","encourage","condolence","meal train","brother","sister","parents","mother","father"]},other:{label:"Other",tree:"fig",hours:1,words:[]}},roots:[{from:"marriage",to:"home",weight:.6,after:2,good:"24:3",ill:"17:1",basis:"stated",why:"Wisdom between husband and wife builds the house; strife empties even a feast."},{from:"marriage",to:"children",weight:.5,after:3,good:"14:26",ill:"11:29",basis:"inferred",why:"Children shelter under their parents' fear of the Lord, and inherit the wind of a troubled house."},{from:"marriage",to:"work",weight:.35,after:2,good:"31:11",ill:"21:9",basis:"inferred",why:"A trusted spouse is standing at the gates; a contentious house sends a man to the corner of the roof."},{from:"marriage",to:"body",weight:.3,after:1,good:"15:13",ill:"14:30",basis:"inferred",why:"A heart at peace is the life of the body."},{from:"children",to:"marriage",weight:.3,after:2,good:"10:1",ill:"17:25",basis:"stated",why:"Wise children gladden both parents; foolish ones grieve them."},{from:"children",to:"body",weight:.2,after:2,good:"29:17",ill:"17:22",basis:"inferred",why:"A corrected son gives his father rest; a crushed spirit dries the bones."},{from:"home",to:"marriage",weight:.25,after:2,good:"24:4",ill:"27:15",basis:"inferred",why:"Well-kept rooms are pleasant; a continual dripping wears on both."},{from:"home",to:"children",weight:.25,after:3,good:"31:27",ill:"11:29",basis:"stated",why:"She looks well to the ways of her household."},{from:"work",to:"money",weight:.7,after:7,good:"14:23",ill:"10:4",basis:"stated",why:"In all hard work there is profit; the lazy hand makes poor."},{from:"study",to:"work",weight:.4,after:10,good:"22:29",ill:"19:2",basis:"inferred",why:"Skill carries a man before kings; zeal without knowledge misses the way."},{from:"study",to:"church",weight:.4,after:5,good:"10:21",ill:"15:2",basis:"stated",why:"The lips of the righteous feed many, and must first have something to feed them."},{from:"church",to:"marriage",weight:.3,after:4,good:"13:20",ill:"13:20",basis:"stated",why:"Who walks with the wise grows wise."},{from:"church",to:"children",weight:.3,after:5,good:"13:20",ill:"13:20",basis:"stated",why:"Who walks with the wise grows wise."},{from:"church",to:"study",weight:.25,after:3,good:"27:17",ill:"11:14",basis:"stated",why:"Iron sharpens iron."},{from:"body",to:"work",weight:.35,after:1,good:"20:13",ill:"23:21",basis:"inferred",why:"The wakeful are satisfied with bread; drowsiness clothes them in rags."},{from:"body",to:"study",weight:.25,after:1,good:"20:13",ill:"24:10",basis:"inferred",why:"Small strength falters."},{from:"money",to:"home",weight:.35,after:5,good:"21:20",ill:"21:20",basis:"stated",why:"There is oil in the dwelling of the wise; the fool swallows it up."},{from:"money",to:"neighbor",weight:.25,after:3,good:"22:9",ill:"3:27",basis:"inferred",why:"A hand can only open if something is in it."},{from:"neighbor",to:"money",weight:.25,after:21,good:"11:25",ill:"28:27",basis:"stated",why:"He who waters shall be watered."},{from:"neighbor",to:"church",weight:.25,after:3,good:"11:30",ill:"16:28",basis:"inferred",why:"The fruit of the righteous is a tree of life."}],notRoots:[{from:"money",to:"marriage",verses:["15:17","17:1","15:16"],why:"Left out on purpose. Proverbs says a dinner of herbs with love beats the fattened calf, so a thin purse does not harm a marriage here. Greed does (15:27), and that is a deed."}],deeds:[{id:"gentle",kind:"good",label:"Gave a gentle answer",verses:["15:1","15:4"],in:["marriage","children","church","work","neighbor","home"],first:{vigor:4},then:[{to:"home",after:1,vigor:2,verse:"26:20",why:"With no wood the quarrel goes out."}]},{id:"listen",kind:"good",label:"Heard the matter out before answering",verses:["18:13"],in:["marriage","children","church","work","neighbor"],first:{vigor:3},then:[{to:"self",after:5,vigor:3,verse:"18:13",why:"An answer that fits keeps working."}]},{id:"temper",kind:"good",label:"Held my temper",verses:["16:32","14:29","29:11"],in:["marriage","children","church","work","home","neighbor"],first:{vigor:3},then:[{to:"household",after:1,vigor:1.5,verse:"15:1",why:"Wrath turned away spares everyone in the house."}]},{id:"peace",kind:"good",label:"Made peace",verses:["10:12","17:9","17:14"],in:["marriage","children","church","work","neighbor","home"],first:{vigor:5,thorns:-6},then:[{to:"self",after:6,vigor:3,verse:"17:9",why:"Covering an offense promotes love."}]},{id:"delight",kind:"good",label:"Delighted in my spouse",verses:["5:18","5:15"],in:["marriage"],first:{vigor:6,bloom:20},then:[{to:"household",after:2,vigor:2,verse:"5:18",why:"A blessed spring waters the house."}]},{id:"praise",kind:"good",label:"Spoke a good word to someone",verses:["12:25","16:24","25:11"],in:"any",first:{vigor:3,bloom:10},then:[]},{id:"correct",kind:"good",label:"Corrected a child in love",verses:["13:24","29:17"],in:["children"],first:{vigor:-1},then:[{to:"self",after:10,vigor:7,verse:"29:17",why:"The moment is hard; the peace comes later."},{to:"marriage",after:12,vigor:2,verse:"10:1",why:"A wise son makes a glad father."}]},{id:"train",kind:"good",label:"Taught the children the way",verses:["22:6"],in:["children"],first:{vigor:2},then:[{to:"self",after:30,vigor:6,verse:"22:6",why:"Early training shows when he is old."}]},{id:"counsel",kind:"good",label:"Sought counsel before deciding",verses:["15:22","11:14"],in:"any",first:{vigor:1},then:[{to:"self",after:7,vigor:6,verse:"15:22",why:"With many counselors, plans are established."}]},{id:"plan",kind:"good",label:"Prepared the field before building",verses:["24:27","21:5"],in:"any",first:{vigor:1},then:[{to:"self",after:7,vigor:4,verse:"21:5",why:"The plans of the diligent lead to profit."}]},{id:"reproof",kind:"good",label:"Received correction",verses:["15:31","15:32","12:1"],in:"any",first:{vigor:-1},then:[{to:"self",after:5,vigor:6,verse:"13:18",why:"He who heeds correction shall be honored."}]},{id:"word",kind:"good",label:"Kept my word",verses:["25:13","20:6"],in:"any",first:{vigor:4},then:[{to:"neighbor",after:4,vigor:1.5,verse:"25:13",why:"A faithful messenger refreshes those who sent him."}]},{id:"honest",kind:"good",label:"Was honest when it cost me",verses:["11:1","10:9","11:3"],in:"any",first:{vigor:-1},then:[{to:"self",after:10,vigor:7,verse:"12:19",why:"Truth's lips will be established forever."}]},{id:"give",kind:"good",label:"Gave to someone in need",verses:["19:17","11:24","22:9"],in:["neighbor","church"],first:{vigor:5},then:[{to:"money",after:0,vigor:-2,verse:"11:24",why:"Scattering does leave less in the hand today."},{to:"money",after:21,vigor:6,verse:"19:17",why:"He who has pity on the poor lends to Yahweh."}]},{id:"firstfruits",kind:"good",label:"Gave the first fruits",verses:["3:9","3:10"],in:["church","money"],first:{vigor:3},then:[{to:"money",after:0,vigor:-2,verse:"3:9",why:"Given first, before the rest is counted."},{to:"money",after:30,vigor:7,verse:"3:10",why:"So your barns will be filled."}]},{id:"enough",kind:"good",label:"Stopped when it was enough",verses:["23:4","25:16","30:8"],in:["body","work","money"],first:{vigor:2},then:[{to:"body",after:1,vigor:3,verse:"23:4",why:"Restraint keeps strength."}]},{id:"harsh",kind:"ill",label:"Spoke a harsh word",verses:["15:1"],in:["marriage","children","church","work","home","neighbor"],first:{vigor:-5},then:[{to:"household",after:1,vigor:-2,verse:"15:1",why:"Stirred-up anger travels through the house."}]},{id:"anger",kind:"ill",label:"Lost my temper",verses:["29:22","25:28","14:29"],in:["marriage","children","church","work","home","neighbor"],first:{vigor:-7,thorns:5},then:[{to:"household",after:1,vigor:-3,verse:"25:28",why:"A city without walls leaves everyone inside exposed."}]},{id:"gossip",kind:"ill",label:"Repeated a matter",verses:["16:28","18:8","26:20"],in:["church","neighbor","work"],first:{bloom:8},then:[{to:"self",after:3,vigor:-7,verse:"16:28",why:"The morsel was sweet; the friends are parted."},{to:"neighbor",after:5,vigor:-4,verse:"17:9",why:"He who repeats a matter separates best friends."}]},{id:"haste",kind:"ill",label:"Decided in haste",verses:["21:5","19:2"],in:"any",first:{bloom:12},then:[{to:"self",after:7,vigor:-7,verse:"21:5",why:"Quick progress, then want."}]},{id:"promise",kind:"ill",label:"Broke my word",verses:["25:14","25:19"],in:"any",first:{vigor:-4},then:[{to:"self",after:4,vigor:-3,verse:"25:19",why:"Like a bad tooth, it is found out under load."}]},{id:"deceit",kind:"ill",label:"Gained by deceit",verses:["20:17","21:6","11:1"],in:"any",first:{vigor:4,bloom:15},then:[{to:"self",after:10,vigor:-12,rot:12,verse:"20:17",why:"Sweet bread first, gravel afterwards."}]},{id:"greed",kind:"ill",label:"Chased gain past its due",verses:["15:27","28:20","13:11"],in:["money","work"],first:{vigor:3},then:[{to:"household",after:7,vigor:-4,verse:"15:27",why:"He who is greedy for gain troubles his own house."},{to:"money",after:21,vigor:-6,verse:"13:11",why:"It dwindles away."}]},{id:"withhold",kind:"ill",label:"Withheld good I could have done",verses:["3:27","21:13","11:24"],in:["neighbor","church","marriage","children"],first:{vigor:-3},then:[{to:"money",after:0,vigor:1,verse:"11:24",why:"It looks like saving."},{to:"money",after:21,vigor:-4,verse:"11:24",why:"He withholds more than is right, and gains poverty."}]},{id:"pride",kind:"ill",label:"Acted in pride",verses:["16:18","11:2","29:23"],in:"any",first:{bloom:25,vigor:2},then:[{to:"self",after:10,vigor:-11,rot:6,verse:"16:18",why:"Full bloom, then the fall."}]},{id:"stiff",kind:"ill",label:"Brushed off correction",verses:["12:1","29:1","13:18"],in:"any",first:{},then:[{to:"self",after:14,vigor:-8,thorns:8,verse:"29:1",why:"Nothing seems to happen, and then it happens suddenly."}]},{id:"sloth",kind:"ill",label:"Folded my hands",verses:["24:33","6:10"],in:"any",first:{thorns:6},then:[]},{id:"excess",kind:"ill",label:"Ate or drank past enough",verses:["23:20","23:21","20:1","25:16"],in:["body"],first:{vigor:-4},then:[{to:"work",after:1,vigor:-2,verse:"23:21",why:"Drowsiness follows."},{to:"money",after:14,vigor:-2,verse:"23:21",why:"The glutton shall become poor."}]},{id:"wander",kind:"ill",label:"Let my heart wander",verses:["6:27","9:17","6:32"],in:["marriage"],first:{bloom:5},then:[{to:"self",after:3,vigor:-10,rot:10,verse:"6:27",why:"Stolen water is sweet, and fire in the lap burns."},{to:"household",after:7,vigor:-4,verse:"11:29",why:"He who troubles his own house inherits the wind."}]},{id:"debt",kind:"ill",label:"Took on debt or stood surety",verses:["22:7","6:1","22:26"],in:["money","home","work"],first:{bloom:10},then:[{to:"money",after:30,vigor:-6,verse:"22:7",why:"The borrower is servant to the lender."}]},{id:"leftalone",kind:"ill",label:"Left a child to himself",verses:["29:15"],in:["children"],first:{},then:[{to:"self",after:14,vigor:-7,thorns:6,verse:"29:15",why:"Quiet today; shame later."}]}],household:["marriage","children","home"],contexts:{"@Phone":["call","phone","text","voicemail","ring"],"@Computer":["email","e-mail","write","draft","print","upload","submit","online","form","spreadsheet","research","edit","reply","schedule","book","renew","register","pdf"],"@Errands":["buy","pick up","drop off","return","store","mail","post office","bank","pharmacy","groceries"],"@Home":["fix","clean","repair","install","paint","cook","laundry","garage","yard","mow","assemble"],"@Church":["church","session","visitation","service","hymn"],"@Work":["clinic","shift","patient","chart","ward","rounds"]},energy:{high:["write","draft","study","sermon","research","design","decide","plan","edit","prepare","exegesis","analyze"],low:["call","pay","buy","mail","print","file","clean","reply","return","renew","pick up","drop off","laundry","trash"]}};var ic=[["The proverbs of Solomon, the son of David, king of Israel:","to know wisdom and instruction; to discern the words of understanding;","to receive instruction in wise dealing, in righteousness, justice, and equity;","to give prudence to the simple, knowledge and discretion to the young man:","that the wise man may hear, and increase in learning; that the man of understanding may attain to sound counsel:","to understand a proverb, and parables, the words and riddles of the wise.","The fear of Yahweh is the beginning of knowledge; but the foolish despise wisdom and instruction.","My son, listen to your father\u2019s instruction, and don\u2019t forsake your mother\u2019s teaching:","for they will be a garland to grace your head, and chains around your neck.","My son, if sinners entice you, don\u2019t consent.","If they say, \u201CCome with us. Let\u2019s lay in wait for blood. Let\u2019s lurk secretly for the innocent without cause.","Let\u2019s swallow them up alive like Sheol, and whole, like those who go down into the pit.","We\u2019ll find all valuable wealth. We\u2019ll fill our houses with plunder.","You shall cast your lot among us. We\u2019ll all have one purse.\u201D","My son, don\u2019t walk on the path with them. Keep your foot from their path,","for their feet run to evil. They hurry to shed blood.","For the net is spread in vain in the sight of any bird;","but these lay in wait for their own blood. They lurk secretly for their own lives.","So are the ways of everyone who is greedy for gain. It takes away the life of its owners.","Wisdom calls aloud in the street. She utters her voice in the public squares.","She calls at the head of noisy places. At the entrance of the city gates, she utters her words:","\u201CHow long, you simple ones, will you love simplicity? How long will mockers delight themselves in mockery, and fools hate knowledge?","Turn at my reproof. Behold, I will pour out my spirit on you. I will make known my words to you.","Because I have called, and you have refused; I have stretched out my hand, and no one has paid attention;","but you have ignored all my counsel, and wanted none of my reproof;","I also will laugh at your disaster. I will mock when calamity overtakes you,","when calamity overtakes you like a storm, when your disaster comes on like a whirlwind, when distress and anguish come on you.","Then they will call on me, but I will not answer. They will seek me diligently, but they will not find me;","because they hated knowledge, and didn\u2019t choose the fear of Yahweh.","They wanted none of my counsel. They despised all my reproof.","Therefore they will eat of the fruit of their own way, and be filled with their own schemes.","For the backsliding of the simple will kill them. The careless ease of fools will destroy them.","But whoever listens to me will dwell securely, and will be at ease, without fear of harm.\u201D"],["My son, if you will receive my words, and store up my commandments within you,","so as to turn your ear to wisdom, and apply your heart to understanding;","yes, if you call out for discernment, and lift up your voice for understanding;","if you seek her as silver, and search for her as for hidden treasures:","then you will understand the fear of Yahweh, and find the knowledge of God.","For Yahweh gives wisdom. Out of his mouth comes knowledge and understanding.","He lays up sound wisdom for the upright. He is a shield to those who walk in integrity,","that he may guard the paths of justice, and preserve the way of his saints.","Then you will understand righteousness and justice, equity and every good path.","For wisdom will enter into your heart. Knowledge will be pleasant to your soul.","Discretion will watch over you. Understanding will keep you,","to deliver you from the way of evil, from the men who speak perverse things,","who forsake the paths of uprightness, to walk in the ways of darkness,","who rejoice to do evil, and delight in the perverseness of evil,","who are crooked in their ways, and wayward in their paths,","to deliver you from the strange woman, even from the foreigner who flatters with her words,","who forsakes the friend of her youth, and forgets the covenant of her God;","for her house leads down to death, her paths to the departed spirits.","None who go to her return again, neither do they attain to the paths of life.","So you may walk in the way of good men, and keep the paths of the righteous.","For the upright will dwell in the land. The perfect will remain in it.","But the wicked will be cut off from the land. The treacherous will be rooted out of it."],["My son, don\u2019t forget my teaching; but let your heart keep my commandments:","for they will add to you length of days, years of life, and peace.","Don\u2019t let kindness and truth forsake you. Bind them around your neck. Write them on the tablet of your heart.","So you will find favor, and good understanding in the sight of God and man.","Trust in Yahweh with all your heart, and don\u2019t lean on your own understanding.","In all your ways acknowledge him, and he will make your paths straight.","Don\u2019t be wise in your own eyes. Fear Yahweh, and depart from evil.","It will be health to your body, and nourishment to your bones.","Honor Yahweh with your substance, with the first fruits of all your increase:","so your barns will be filled with plenty, and your vats will overflow with new wine.","My son, don\u2019t despise Yahweh\u2019s discipline, neither be weary of his correction;","for whom Yahweh loves, he corrects, even as a father reproves the son in whom he delights.","Happy is the man who finds wisdom, the man who gets understanding.","For her good profit is better than getting silver, and her return is better than fine gold.","She is more precious than rubies. None of the things you can desire are to be compared to her.","Length of days is in her right hand. In her left hand are riches and honor.","Her ways are ways of pleasantness. All her paths are peace.","She is a tree of life to those who lay hold of her. Happy is everyone who retains her.","By wisdom Yahweh founded the earth. By understanding, he established the heavens.","By his knowledge, the depths were broken up, and the skies drop down the dew.","My son, let them not depart from your eyes. Keep sound wisdom and discretion:","so they will be life to your soul, and grace for your neck.","Then you shall walk in your way securely. Your foot won\u2019t stumble.","When you lie down, you will not be afraid. Yes, you will lie down, and your sleep will be sweet.","Don\u2019t be afraid of sudden fear, neither of the desolation of the wicked, when it comes;","for Yahweh will be your confidence, and will keep your foot from being taken.","Don\u2019t withhold good from those to whom it is due, when it is in the power of your hand to do it.","Don\u2019t say to your neighbor, \u201CGo, and come again; tomorrow I will give it to you,\u201D when you have it by you.","Don\u2019t devise evil against your neighbor, since he dwells securely by you.","Don\u2019t strive with a man without cause, if he has done you no harm.","Don\u2019t envy the man of violence. Choose none of his ways.","For the perverse is an abomination to Yahweh, but his friendship is with the upright.","Yahweh\u2019s curse is in the house of the wicked, but he blesses the habitation of the righteous.","Surely he mocks the mockers, but he gives grace to the humble.","The wise will inherit glory, but shame will be the promotion of fools."],["Listen, sons, to a father\u2019s instruction. Pay attention and know understanding;","for I give you sound learning. Don\u2019t forsake my law.","For I was a son to my father, tender and an only child in the sight of my mother.","He taught me, and said to me: \u201CLet your heart retain my words. Keep my commandments, and live.","Get wisdom. Get understanding. Don\u2019t forget, and don\u2019t deviate from the words of my mouth.","Don\u2019t forsake her, and she will preserve you. Love her, and she will keep you.","Wisdom is supreme. Get wisdom. Yes, though it costs all your possessions, get understanding.","Esteem her, and she will exalt you. She will bring you to honor when you embrace her.","She will give to your head a garland of grace. She will deliver a crown of splendor to you.\u201D","Listen, my son, and receive my sayings. The years of your life will be many.","I have taught you in the way of wisdom. I have led you in straight paths.","When you go, your steps will not be hampered. When you run, you will not stumble.","Take firm hold of instruction. Don\u2019t let her go. Keep her, for she is your life.","Don\u2019t enter into the path of the wicked. Don\u2019t walk in the way of evil men.","Avoid it, and don\u2019t pass by it. Turn from it, and pass on.","For they don\u2019t sleep unless they do evil. Their sleep is taken away, unless they make someone fall.","For they eat the bread of wickedness and drink the wine of violence.","But the path of the righteous is like the dawning light that shines more and more until the perfect day.","The way of the wicked is like darkness. They don\u2019t know what they stumble over.","My son, attend to my words. Turn your ear to my sayings.","Let them not depart from your eyes. Keep them in the center of your heart.","For they are life to those who find them, and health to their whole body.","Keep your heart with all diligence, for out of it is the wellspring of life.","Put away from yourself a perverse mouth. Put corrupt lips far from you.","Let your eyes look straight ahead. Fix your gaze directly before you.","Make the path of your feet level. Let all of your ways be established.","Don\u2019t turn to the right hand nor to the left. Remove your foot from evil."],["My son, pay attention to my wisdom. Turn your ear to my understanding,","that you may maintain discretion, that your lips may preserve knowledge.","For the lips of an adulteress drip honey. Her mouth is smoother than oil,","but in the end she is as bitter as wormwood, and as sharp as a two-edged sword.","Her feet go down to death. Her steps lead straight to Sheol.","She gives no thought to the way of life. Her ways are crooked, and she doesn\u2019t know it.","Now therefore, my sons, listen to me. Don\u2019t depart from the words of my mouth.","Remove your way far from her. Don\u2019t come near the door of her house,","lest you give your honor to others, and your years to the cruel one;","lest strangers feast on your wealth, and your labors enrich another man\u2019s house.","You will groan at your latter end, when your flesh and your body are consumed,","and say, \u201CHow I have hated instruction, and my heart despised reproof;","neither have I obeyed the voice of my teachers, nor turned my ear to those who instructed me!","I have come to the brink of utter ruin, among the gathered assembly.\u201D","Drink water out of your own cistern, running water out of your own well.","Should your springs overflow in the streets, streams of water in the public squares?","Let them be for yourself alone, not for strangers with you.","Let your spring be blessed. Rejoice in the wife of your youth.","A loving doe and a graceful deer\u2014 let her breasts satisfy you at all times. Be captivated always with her love.","For why should you, my son, be captivated with an adulteress? Why embrace the bosom of another?","For the ways of man are before Yahweh\u2019s eyes. He examines all his paths.","The evil deeds of the wicked ensnare him. The cords of his sin hold him firmly.","He will die for lack of instruction. In the greatness of his folly, he will go astray."],["My son, if you have become collateral for your neighbor, if you have struck your hands in pledge for a stranger,","you are trapped by the words of your mouth; you are ensnared with the words of your mouth.","Do this now, my son, and deliver yourself, since you have come into the hand of your neighbor. Go, humble yourself. Press your plea with your neighbor.","Give no sleep to your eyes, nor slumber to your eyelids.","Free yourself, like a gazelle from the hand of the hunter, like a bird from the snare of the fowler.","Go to the ant, you sluggard. Consider her ways, and be wise;","which having no chief, overseer, or ruler,","provides her bread in the summer, and gathers her food in the harvest.","How long will you sleep, sluggard? When will you arise out of your sleep?","A little sleep, a little slumber, a little folding of the hands to sleep:","so your poverty will come as a robber, and your scarcity as an armed man.","A worthless person, a man of iniquity, is he who walks with a perverse mouth,","who winks with his eyes, who signals with his feet, who motions with his fingers,","in whose heart is perverseness, who devises evil continually, who always sows discord.","Therefore his calamity will come suddenly. He will be broken suddenly, and that without remedy.","There are six things which Yahweh hates; yes, seven which are an abomination to him:","arrogant eyes, a lying tongue, hands that shed innocent blood,","a heart that devises wicked schemes, feet that are swift in running to mischief,","a false witness who utters lies, and he who sows discord among brothers.","My son, keep your father\u2019s commandment, and don\u2019t forsake your mother\u2019s teaching.","Bind them continually on your heart. Tie them around your neck.","When you walk, it will lead you. When you sleep, it will watch over you. When you awake, it will talk with you.","For the commandment is a lamp, and the law is light. Reproofs of instruction are the way of life,","to keep you from the immoral woman, from the flattery of the wayward wife\u2019s tongue.","Don\u2019t lust after her beauty in your heart, neither let her captivate you with her eyelids.","For a prostitute reduces you to a piece of bread. The adulteress hunts for your precious life.","Can a man scoop fire into his lap, and his clothes not be burned?","Or can one walk on hot coals, and his feet not be scorched?","So is he who goes in to his neighbor\u2019s wife. Whoever touches her will not be unpunished.","Men don\u2019t despise a thief if he steals to satisfy himself when he is hungry;","but if he is found, he shall restore seven times. He shall give all the wealth of his house.","He who commits adultery with a woman is void of understanding. He who does it destroys his own soul.","He will get wounds and dishonor. His reproach will not be wiped away.","For jealousy arouses the fury of the husband. He won\u2019t spare in the day of vengeance.","He won\u2019t regard any ransom, neither will he rest content, though you give many gifts."],["My son, keep my words. Lay up my commandments within you.","Keep my commandments and live! Guard my teaching as the apple of your eye.","Bind them on your fingers. Write them on the tablet of your heart.","Tell wisdom, \u201CYou are my sister.\u201D Call understanding your relative,","that they may keep you from the strange woman, from the foreigner who flatters with her words.","For at the window of my house, I looked out through my lattice.","I saw among the simple ones. I discerned among the youths a young man void of understanding,","passing through the street near her corner, he went the way to her house,","in the twilight, in the evening of the day, in the middle of the night and in the darkness.","Behold, there a woman met him with the attire of a prostitute, and with crafty intent.","She is loud and defiant. Her feet don\u2019t stay in her house.","Now she is in the streets, now in the squares, and lurking at every corner.","So she caught him, and kissed him. With an impudent face she said to him:","\u201CSacrifices of peace offerings are with me. Today I have paid my vows.","Therefore I came out to meet you, to diligently seek your face, and I have found you.","I have spread my couch with carpets of tapestry, with striped cloths of the yarn of Egypt.","I have perfumed my bed with myrrh, aloes, and cinnamon.","Come, let\u2019s take our fill of loving until the morning. Let\u2019s solace ourselves with loving.","For my husband isn\u2019t at home. He has gone on a long journey.","He has taken a bag of money with him. He will come home at the full moon.\u201D","With persuasive words, she led him astray. With the flattering of her lips, she seduced him.","He followed her immediately, as an ox goes to the slaughter, as a fool stepping into a noose.","Until an arrow strikes through his liver, as a bird hurries to the snare, and doesn\u2019t know that it will cost his life.","Now therefore, sons, listen to me. Pay attention to the words of my mouth.","Don\u2019t let your heart turn to her ways. Don\u2019t go astray in her paths,","for she has thrown down many wounded. Yes, all her slain are a mighty army.","Her house is the way to Sheol, going down to the rooms of death."],["Doesn\u2019t wisdom cry out? Doesn\u2019t understanding raise her voice?","On the top of high places by the way, where the paths meet, she stands.","Beside the gates, at the entry of the city, at the entry doors, she cries aloud:","\u201CI call to you men! I send my voice to the sons of mankind.","You simple, understand prudence! You fools, be of an understanding heart!","Hear, for I will speak excellent things. The opening of my lips is for right things.","For my mouth speaks truth. Wickedness is an abomination to my lips.","All the words of my mouth are in righteousness. There is nothing crooked or perverse in them.","They are all plain to him who understands, right to those who find knowledge.","Receive my instruction rather than silver, knowledge rather than choice gold.","For wisdom is better than rubies. All the things that may be desired can\u2019t be compared to it.","\u201CI, wisdom, have made prudence my dwelling. Find out knowledge and discretion.","The fear of Yahweh is to hate evil. I hate pride, arrogance, the evil way, and the perverse mouth.","Counsel and sound knowledge are mine. I have understanding and power.","By me kings reign, and princes decree justice.","By me princes rule, nobles, and all the righteous rulers of the earth.","I love those who love me. Those who seek me diligently will find me.","With me are riches, honor, enduring wealth, and prosperity.","My fruit is better than gold, yes, than fine gold, my yield than choice silver.","I walk in the way of righteousness, in the middle of the paths of justice,","that I may give wealth to those who love me. I fill their treasuries.","\u201CYahweh possessed me in the beginning of his work, before his deeds of old.","I was set up from everlasting, from the beginning, before the earth existed.","When there were no depths, I was born, when there were no springs abounding with water.","Before the mountains were settled in place, before the hills, I was born;","while as yet he had not made the earth, nor the fields, nor the beginning of the dust of the world.","When he established the heavens, I was there. When he set a circle on the surface of the deep,","when he established the clouds above, when the springs of the deep became strong,","when he gave to the sea its boundary, that the waters should not violate his commandment, when he marked out the foundations of the earth,","then I was the craftsman by his side. I was a delight day by day, always rejoicing before him,","rejoicing in his whole world. My delight was with the sons of men.","\u201CNow therefore, my sons, listen to me, for blessed are those who keep my ways.","Hear instruction, and be wise. Don\u2019t refuse it.","Blessed is the man who hears me, watching daily at my gates, waiting at my door posts.","For whoever finds me, finds life, and will obtain favor from Yahweh.","But he who sins against me wrongs his own soul. All those who hate me love death.\u201D"],["Wisdom has built her house. She has carved out her seven pillars.","She has prepared her meat. She has mixed her wine. She has also set her table.","She has sent out her maidens. She cries from the highest places of the city:","\u201CWhoever is simple, let him turn in here!\u201D As for him who is void of understanding, she says to him,","\u201CCome, eat some of my bread, Drink some of the wine which I have mixed!","Leave your simple ways, and live. Walk in the way of understanding.\u201D","One who corrects a mocker invites insult. One who reproves a wicked man invites abuse.","Don\u2019t reprove a scoffer, lest he hate you. Reprove a wise person, and he will love you.","Instruct a wise person, and he will be still wiser. Teach a righteous person, and he will increase in learning.","The fear of Yahweh is the beginning of wisdom. The knowledge of the Holy One is understanding.","For by me your days will be multiplied. The years of your life will be increased.","If you are wise, you are wise for yourself. If you mock, you alone will bear it.","The foolish woman is loud, undisciplined, and knows nothing.","She sits at the door of her house, on a seat in the high places of the city,","to call to those who pass by, who go straight on their ways,","\u201CWhoever is simple, let him turn in here.\u201D as for him who is void of understanding, she says to him,","\u201CStolen water is sweet. Food eaten in secret is pleasant.\u201D","But he doesn\u2019t know that the departed spirits are there, that her guests are in the depths of Sheol."],["The proverbs of Solomon. A wise son makes a glad father; but a foolish son brings grief to his mother.","Treasures of wickedness profit nothing, but righteousness delivers from death.","Yahweh will not allow the soul of the righteous to go hungry, but he thrusts away the desire of the wicked.","He becomes poor who works with a lazy hand, but the hand of the diligent brings wealth.","He who gathers in summer is a wise son, but he who sleeps during the harvest is a son who causes shame.","Blessings are on the head of the righteous, but violence covers the mouth of the wicked.","The memory of the righteous is blessed, but the name of the wicked will rot.","The wise in heart accept commandments, but a chattering fool will fall.","He who walks blamelessly walks surely, but he who perverts his ways will be found out.","One winking with the eye causes sorrow, but a chattering fool will fall.","The mouth of the righteous is a spring of life, but violence covers the mouth of the wicked.","Hatred stirs up strife, but love covers all wrongs.","Wisdom is found on the lips of him who has discernment, but a rod is for the back of him who is void of understanding.","Wise men lay up knowledge, but the mouth of the foolish is near ruin.","The rich man\u2019s wealth is his strong city. The destruction of the poor is their poverty.","The labor of the righteous leads to life. The increase of the wicked leads to sin.","He is in the way of life who heeds correction, but he who forsakes reproof leads others astray.","He who hides hatred has lying lips. He who utters a slander is a fool.","In the multitude of words there is no lack of disobedience, but he who restrains his lips does wisely.","The tongue of the righteous is like choice silver. The heart of the wicked is of little worth.","The lips of the righteous feed many, but the foolish die for lack of understanding.","Yahweh\u2019s blessing brings wealth, and he adds no trouble to it.","It is a fool\u2019s pleasure to do wickedness, but wisdom is a man of understanding\u2019s pleasure.","What the wicked fear, will overtake them, but the desire of the righteous will be granted.","When the whirlwind passes, the wicked is no more; but the righteous stand firm forever.","As vinegar to the teeth, and as smoke to the eyes, so is the sluggard to those who send him.","The fear of Yahweh prolongs days, but the years of the wicked shall be shortened.","The prospect of the righteous is joy, but the hope of the wicked will perish.","The way of Yahweh is a stronghold to the upright, but it is a destruction to the workers of iniquity.","The righteous will never be removed, but the wicked will not dwell in the land.","The mouth of the righteous produces wisdom, but the perverse tongue will be cut off.","The lips of the righteous know what is acceptable, but the mouth of the wicked is perverse."],["A false balance is an abomination to Yahweh, but accurate weights are his delight.","When pride comes, then comes shame, but with humility comes wisdom.","The integrity of the upright shall guide them, but the perverseness of the treacherous shall destroy them.","Riches don\u2019t profit in the day of wrath, but righteousness delivers from death.","The righteousness of the blameless will direct his way, but the wicked shall fall by his own wickedness.","The righteousness of the upright shall deliver them, but the unfaithful will be trapped by evil desires.","When a wicked man dies, hope perishes, and expectation of power comes to nothing.","A righteous person is delivered out of trouble, and the wicked takes his place.","With his mouth the godless man destroys his neighbor, but the righteous will be delivered through knowledge.","When it goes well with the righteous, the city rejoices. When the wicked perish, there is shouting.","By the blessing of the upright, the city is exalted, but it is overthrown by the mouth of the wicked.","One who despises his neighbor is void of wisdom, but a man of understanding holds his peace.","One who brings gossip betrays a confidence, but one who is of a trustworthy spirit is one who keeps a secret.","Where there is no wise guidance, the nation falls, but in the multitude of counselors there is victory.","He who is collateral for a stranger will suffer for it, but he who refuses pledges of collateral is secure.","A gracious woman obtains honor, but violent men obtain riches.","The merciful man does good to his own soul, but he who is cruel troubles his own flesh.","Wicked people earn deceitful wages, but one who sows righteousness reaps a sure reward.","He who is truly righteous gets life. He who pursues evil gets death.","Those who are perverse in heart are an abomination to Yahweh, but those whose ways are blameless are his delight.","Most certainly, the evil man will not be unpunished, but the offspring of the righteous will be delivered.","Like a gold ring in a pig\u2019s snout, is a beautiful woman who lacks discretion.","The desire of the righteous is only good. The expectation of the wicked is wrath.","There is one who scatters, and increases yet more. There is one who withholds more than is appropriate, but gains poverty.","The liberal soul shall be made fat. He who waters shall be watered also himself.","People curse someone who withholds grain, but blessing will be on the head of him who sells it.","He who diligently seeks good seeks favor, but he who searches after evil, it shall come to him.","He who trusts in his riches will fall, but the righteous shall flourish as the green leaf.","He who troubles his own house shall inherit the wind. The foolish shall be servant to the wise of heart.","The fruit of the righteous is a tree of life. He who is wise wins souls.","Behold, the righteous shall be repaid in the earth, how much more the wicked and the sinner!"],["Whoever loves correction loves knowledge, but he who hates reproof is stupid.","A good man shall obtain favor from Yahweh, but he will condemn a man of wicked plans.","A man shall not be established by wickedness, but the root of the righteous shall not be moved.","A worthy woman is the crown of her husband, but a disgraceful wife is as rottenness in his bones.","The thoughts of the righteous are just, but the advice of the wicked is deceitful.","The words of the wicked are about lying in wait for blood, but the speech of the upright rescues them.","The wicked are overthrown, and are no more, but the house of the righteous shall stand.","A man shall be commended according to his wisdom, but he who has a warped mind shall be despised.","Better is he who is little known, and has a servant, than he who honors himself, and lacks bread.","A righteous man respects the life of his animal, but the tender mercies of the wicked are cruel.","He who tills his land shall have plenty of bread, but he who chases fantasies is void of understanding.","The wicked desires the plunder of evil men, but the root of the righteous flourishes.","An evil man is trapped by sinfulness of lips, but the righteous shall come out of trouble.","A man shall be satisfied with good by the fruit of his mouth. The work of a man\u2019s hands shall be rewarded to him.","The way of a fool is right in his own eyes, but he who is wise listens to counsel.","A fool shows his annoyance the same day, but one who overlooks an insult is prudent.","He who is truthful testifies honestly, but a false witness lies.","There is one who speaks rashly like the piercing of a sword, but the tongue of the wise heals.","Truth\u2019s lips will be established forever, but a lying tongue is only momentary.","Deceit is in the heart of those who plot evil, but joy comes to the promoters of peace.","No mischief shall happen to the righteous, but the wicked shall be filled with evil.","Lying lips are an abomination to Yahweh, but those who do the truth are his delight.","A prudent man keeps his knowledge, but the hearts of fools proclaim foolishness.","The hands of the diligent ones shall rule, but laziness ends in slave labor.","Anxiety in a man\u2019s heart weighs it down, but a kind word makes it glad.","A righteous person is cautious in friendship, but the way of the wicked leads them astray.","The slothful man doesn\u2019t roast his game, but the possessions of diligent men are prized.","In the way of righteousness is life; in its path there is no death."],["A wise son listens to his father\u2019s instruction, but a scoffer doesn\u2019t listen to rebuke.","By the fruit of his lips, a man enjoys good things, but the unfaithful crave violence.","He who guards his mouth guards his soul. One who opens wide his lips comes to ruin.","The soul of the sluggard desires, and has nothing, but the desire of the diligent shall be fully satisfied.","A righteous man hates lies, but a wicked man brings shame and disgrace.","Righteousness guards the way of integrity, but wickedness overthrows the sinner.","There are some who pretend to be rich, yet have nothing. There are some who pretend to be poor, yet have great wealth.","The ransom of a man\u2019s life is his riches, but the poor hear no threats.","The light of the righteous shines brightly, but the lamp of the wicked is snuffed out.","Pride only breeds quarrels, but wisdom is with people who take advice.","Wealth gained dishonestly dwindles away, but he who gathers by hand makes it grow.","Hope deferred makes the heart sick, but when longing is fulfilled, it is a tree of life.","Whoever despises instruction will pay for it, but he who respects a command will be rewarded.","The teaching of the wise is a spring of life, to turn from the snares of death.","Good understanding wins favor, but the way of the unfaithful is hard.","Every prudent man acts from knowledge, but a fool exposes folly.","A wicked messenger falls into trouble, but a trustworthy envoy gains healing.","Poverty and shame come to him who refuses discipline, but he who heeds correction shall be honored.","Longing fulfilled is sweet to the soul, but fools detest turning from evil.","One who walks with wise men grows wise, but a companion of fools suffers harm.","Misfortune pursues sinners, but prosperity rewards the righteous.","A good man leaves an inheritance to his children\u2019s children, but the wealth of the sinner is stored for the righteous.","An abundance of food is in poor people\u2019s fields, but injustice sweeps it away.","One who spares the rod hates his son, but one who loves him is careful to discipline him.","The righteous one eats to the satisfying of his soul, but the belly of the wicked goes hungry."],["Every wise woman builds her house, but the foolish one tears it down with her own hands.","He who walks in his uprightness fears Yahweh, but he who is perverse in his ways despises him.","The fool\u2019s talk brings a rod to his back, but the lips of the wise protect them.","Where no oxen are, the crib is clean, but much increase is by the strength of the ox.","A truthful witness will not lie, but a false witness pours out lies.","A scoffer seeks wisdom, and doesn\u2019t find it, but knowledge comes easily to a discerning person.","Stay away from a foolish man, for you won\u2019t find knowledge on his lips.","The wisdom of the prudent is to think about his way, but the folly of fools is deceit.","Fools mock at making atonement for sins, but among the upright there is good will.","The heart knows its own bitterness and joy; he will not share these with a stranger.","The house of the wicked will be overthrown, but the tent of the upright will flourish.","There is a way which seems right to a man, but in the end it leads to death.","Even in laughter the heart may be sorrowful, and mirth may end in heaviness.","The unfaithful will be repaid for his own ways; likewise a good man will be rewarded for his ways.","A simple man believes everything, but the prudent man carefully considers his ways.","A wise man fears and shuns evil, but the fool is hot headed and reckless.","He who is quick to become angry will commit folly, and a crafty man is hated.","The simple inherit folly, but the prudent are crowned with knowledge.","The evil bow down before the good, and the wicked at the gates of the righteous.","The poor person is shunned even by his own neighbor, but the rich person has many friends.","He who despises his neighbor sins, but he who has pity on the poor is blessed.","Don\u2019t they go astray who plot evil? But love and faithfulness belong to those who plan good.","In all hard work there is profit, but the talk of the lips leads only to poverty.","The crown of the wise is their riches, but the folly of fools crowns them with folly.","A truthful witness saves souls, but a false witness is deceitful.","In the fear of Yahweh is a secure fortress, and he will be a refuge for his children.","The fear of Yahweh is a fountain of life, turning people from the snares of death.","In the multitude of people is the king\u2019s glory, but in the lack of people is the destruction of the prince.","He who is slow to anger has great understanding, but he who has a quick temper displays folly.","The life of the body is a heart at peace, but envy rots the bones.","He who oppresses the poor shows contempt for his Maker, but he who is kind to the needy honors him.","The wicked is brought down in his calamity, but in death, the righteous has a refuge.","Wisdom rests in the heart of one who has understanding, and is even made known in the inward part of fools.","Righteousness exalts a nation, but sin is a disgrace to any people.","The king\u2019s favor is toward a servant who deals wisely, but his wrath is toward one who causes shame."],["A gentle answer turns away wrath, but a harsh word stirs up anger.","The tongue of the wise commends knowledge, but the mouth of fools gush out folly.","Yahweh\u2019s eyes are everywhere, keeping watch on the evil and the good.","A gentle tongue is a tree of life, but deceit in it crushes the spirit.","A fool despises his father\u2019s correction, but he who heeds reproof shows prudence.","In the house of the righteous is much treasure, but the income of the wicked brings trouble.","The lips of the wise spread knowledge; not so with the heart of fools.","The sacrifice made by the wicked is an abomination to Yahweh, but the prayer of the upright is his delight.","The way of the wicked is an abomination to Yahweh, but he loves him who follows after righteousness.","There is stern discipline for one who forsakes the way: whoever hates reproof shall die.","Sheol and Abaddon are before Yahweh\u2014 how much more then the hearts of the children of men!","A scoffer doesn\u2019t love to be reproved; he will not go to the wise.","A glad heart makes a cheerful face, but an aching heart breaks the spirit.","The heart of one who has understanding seeks knowledge, but the mouths of fools feed on folly.","All the days of the afflicted are wretched, but one who has a cheerful heart enjoys a continual feast.","Better is little, with the fear of Yahweh, than great treasure with trouble.","Better is a dinner of herbs, where love is, than a fattened calf with hatred.","A wrathful man stirs up contention, but one who is slow to anger appeases strife.","The way of the sluggard is like a thorn patch, but the path of the upright is a highway.","A wise son makes a father glad, but a foolish man despises his mother.","Folly is joy to one who is void of wisdom, but a man of understanding keeps his way straight.","Where there is no counsel, plans fail; but in a multitude of counselors they are established.","Joy comes to a man with the reply of his mouth. How good is a word at the right time!","The path of life leads upward for the wise, to keep him from going downward to Sheol.","Yahweh will uproot the house of the proud, but he will keep the widow\u2019s borders intact.","Yahweh detests the thoughts of the wicked, but the thoughts of the pure are pleasing.","He who is greedy for gain troubles his own house, but he who hates bribes will live.","The heart of the righteous weighs answers, but the mouth of the wicked gushes out evil.","Yahweh is far from the wicked, but he hears the prayer of the righteous.","The light of the eyes rejoices the heart. Good news gives health to the bones.","The ear that listens to reproof lives, and will be at home among the wise.","He who refuses correction despises his own soul, but he who listens to reproof gets understanding.","The fear of Yahweh teaches wisdom. Before honor is humility."],["The plans of the heart belong to man, but the answer of the tongue is from Yahweh.","All the ways of a man are clean in his own eyes; but Yahweh weighs the motives.","Commit your deeds to Yahweh, and your plans shall succeed.","Yahweh has made everything for its own end\u2014 yes, even the wicked for the day of evil.","Everyone who is proud in heart is an abomination to Yahweh: they shall certainly not be unpunished.","By mercy and truth iniquity is atoned for. By the fear of Yahweh men depart from evil.","When a man\u2019s ways please Yahweh, he makes even his enemies to be at peace with him.","Better is a little with righteousness, than great revenues with injustice.","A man\u2019s heart plans his course, but Yahweh directs his steps.","Inspired judgments are on the lips of the king. He shall not betray his mouth.","Honest balances and scales are Yahweh\u2019s; all the weights in the bag are his work.","It is an abomination for kings to do wrong, for the throne is established by righteousness.","Righteous lips are the delight of kings. They value one who speaks the truth.","The king\u2019s wrath is a messenger of death, but a wise man will pacify it.","In the light of the king\u2019s face is life. His favor is like a cloud of the spring rain.","How much better it is to get wisdom than gold! Yes, to get understanding is to be chosen rather than silver.","The highway of the upright is to depart from evil. He who keeps his way preserves his soul.","Pride goes before destruction, and an arrogant spirit before a fall.","It is better to be of a lowly spirit with the poor, than to divide the plunder with the proud.","He who heeds the Word finds prosperity. Whoever trusts in Yahweh is blessed.","The wise in heart shall be called prudent. Pleasantness of the lips promotes instruction.","Understanding is a fountain of life to one who has it, but the punishment of fools is their folly.","The heart of the wise instructs his mouth, and adds learning to his lips.","Pleasant words are a honeycomb, sweet to the soul, and health to the bones.","There is a way which seems right to a man, but in the end it leads to death.","The appetite of the laboring man labors for him; for his mouth urges him on.","A worthless man devises mischief. His speech is like a scorching fire.","A perverse man stirs up strife. A whisperer separates close friends.","A man of violence entices his neighbor, and leads him in a way that is not good.","One who winks his eyes to plot perversities, one who compresses his lips, is bent on evil.","Gray hair is a crown of glory. It is attained by a life of righteousness.","One who is slow to anger is better than the mighty; one who rules his spirit, than he who takes a city.","The lot is cast into the lap, but its every decision is from Yahweh."],["Better is a dry morsel with quietness, than a house full of feasting with strife.","A servant who deals wisely will rule over a son who causes shame, and shall have a part in the inheritance among the brothers.","The refining pot is for silver, and the furnace for gold, but Yahweh tests the hearts.","An evildoer heeds wicked lips. A liar gives ear to a mischievous tongue.","Whoever mocks the poor reproaches his Maker. He who is glad at calamity shall not be unpunished.","Children\u2019s children are the crown of old men; the glory of children are their parents.","Arrogant speech isn\u2019t fitting for a fool, much less do lying lips fit a prince.","A bribe is a precious stone in the eyes of him who gives it; wherever he turns, he prospers.","He who covers an offense promotes love; but he who repeats a matter separates best friends.","A rebuke enters deeper into one who has understanding than a hundred lashes into a fool.","An evil man seeks only rebellion; therefore a cruel messenger shall be sent against him.","Let a bear robbed of her cubs meet a man, rather than a fool in his folly.","Whoever rewards evil for good, evil shall not depart from his house.","The beginning of strife is like breaching a dam, therefore stop contention before quarreling breaks out.","He who justifies the wicked, and he who condemns the righteous, both of them alike are an abomination to Yahweh.","Why is there money in the hand of a fool to buy wisdom, since he has no understanding?","A friend loves at all times; and a brother is born for adversity.","A man void of understanding strikes hands, and becomes collateral in the presence of his neighbor.","He who loves disobedience loves strife. One who builds a high gate seeks destruction.","One who has a perverse heart doesn\u2019t find prosperity, and one who has a deceitful tongue falls into trouble.","He who becomes the father of a fool grieves. The father of a fool has no joy.","A cheerful heart makes good medicine, but a crushed spirit dries up the bones.","A wicked man receives a bribe in secret, to pervert the ways of justice.","Wisdom is before the face of one who has understanding, but the eyes of a fool wander to the ends of the earth.","A foolish son brings grief to his father, and bitterness to her who bore him.","Also to punish the righteous is not good, nor to flog officials for their integrity.","He who spares his words has knowledge. He who is even tempered is a man of understanding.","Even a fool, when he keeps silent, is counted wise. When he shuts his lips, he is thought to be discerning."],["A man who isolates himself pursues selfishness, and defies all sound judgment.","A fool has no delight in understanding, but only in revealing his own opinion.","When wickedness comes, contempt also comes, and with shame comes disgrace.","The words of a man\u2019s mouth are like deep waters. The fountain of wisdom is like a flowing brook.","To be partial to the faces of the wicked is not good, nor to deprive the innocent of justice.","A fool\u2019s lips come into strife, and his mouth invites beatings.","A fool\u2019s mouth is his destruction, and his lips are a snare to his soul.","The words of a gossip are like dainty morsels: they go down into a person\u2019s innermost parts.","One who is slack in his work is brother to him who is a master of destruction.","Yahweh\u2019s name is a strong tower: the righteous run to him, and are safe.","The rich man\u2019s wealth is his strong city, like an unscalable wall in his own imagination.","Before destruction the heart of man is proud, but before honor is humility.","He who answers before he hears, that is folly and shame to him.","A man\u2019s spirit will sustain him in sickness, but a crushed spirit, who can bear?","The heart of the discerning gets knowledge. The ear of the wise seeks knowledge.","A man\u2019s gift makes room for him, and brings him before great men.","He who pleads his cause first seems right; until another comes and questions him.","The lot settles disputes, and keeps strong ones apart.","A brother offended is more difficult than a fortified city. Disputes are like the bars of a fortress.","A man\u2019s stomach is filled with the fruit of his mouth. With the harvest of his lips he is satisfied.","Death and life are in the power of the tongue; those who love it will eat its fruit.","Whoever finds a wife finds a good thing, and obtains favor of Yahweh.","The poor plead for mercy, but the rich answer harshly.","A man of many companions may be ruined, but there is a friend who sticks closer than a brother."],["Better is the poor who walks in his integrity than he who is perverse in his lips and is a fool.","It isn\u2019t good to have zeal without knowledge, nor being hasty with one\u2019s feet and missing the way.","The foolishness of man subverts his way; his heart rages against Yahweh.","Wealth adds many friends, but the poor is separated from his friend.","A false witness shall not be unpunished. He who pours out lies shall not go free.","Many will entreat the favor of a ruler, and everyone is a friend to a man who gives gifts.","All the relatives of the poor shun him: how much more do his friends avoid him! He pursues them with pleas, but they are gone.","He who gets wisdom loves his own soul. He who keeps understanding shall find good.","A false witness shall not be unpunished. He who utters lies shall perish.","Delicate living is not appropriate for a fool, much less for a servant to have rule over princes.","The discretion of a man makes him slow to anger. It is his glory to overlook an offense.","The king\u2019s wrath is like the roaring of a lion, but his favor is like dew on the grass.","A foolish son is the calamity of his father. A wife\u2019s quarrels are a continual dripping.","House and riches are an inheritance from fathers, but a prudent wife is from Yahweh.","Slothfulness casts into a deep sleep. The idle soul shall suffer hunger.","He who keeps the commandment keeps his soul, but he who is contemptuous in his ways shall die.","He who has pity on the poor lends to Yahweh; he will reward him.","Discipline your son, for there is hope; don\u2019t be a willing party to his death.","A hot-tempered man must pay the penalty, for if you rescue him, you must do it again.","Listen to counsel and receive instruction, that you may be wise in your latter end.","There are many plans in a man\u2019s heart, but Yahweh\u2019s counsel will prevail.","That which makes a man to be desired is his kindness. A poor man is better than a liar.","The fear of Yahweh leads to life, then contentment; he rests and will not be touched by trouble.","The sluggard buries his hand in the dish; he will not so much as bring it to his mouth again.","Flog a scoffer, and the simple will learn prudence; rebuke one who has understanding, and he will gain knowledge.","He who robs his father and drives away his mother, is a son who causes shame and brings reproach.","If you stop listening to instruction, my son, you will stray from the words of knowledge.","A corrupt witness mocks justice, and the mouth of the wicked gulps down iniquity.","Penalties are prepared for scoffers, and beatings for the backs of fools."],["Wine is a mocker and beer is a brawler. Whoever is led astray by them is not wise.","The terror of a king is like the roaring of a lion. He who provokes him to anger forfeits his own life.","It is an honor for a man to keep aloof from strife, but every fool will be quarreling.","The sluggard will not plow by reason of the winter; therefore he shall beg in harvest, and have nothing.","Counsel in the heart of man is like deep water, but a man of understanding will draw it out.","Many men claim to be men of unfailing love, but who can find a faithful man?","A righteous man walks in integrity. Blessed are his children after him.","A king who sits on the throne of judgment scatters away all evil with his eyes.","Who can say, \u201CI have made my heart pure. I am clean and without sin?\u201D","Differing weights and differing measures, both of them alike are an abomination to Yahweh.","Even a child makes himself known by his doings, whether his work is pure, and whether it is right.","The hearing ear, and the seeing eye, Yahweh has made even both of them.","Don\u2019t love sleep, lest you come to poverty. Open your eyes, and you shall be satisfied with bread.","\u201CIt\u2019s no good, it\u2019s no good,\u201D says the buyer; but when he is gone his way, then he boasts.","There is gold and abundance of rubies, but the lips of knowledge are a rare jewel.","Take the garment of one who puts up collateral for a stranger; and hold him in pledge for a wayward woman.","Fraudulent food is sweet to a man, but afterwards his mouth is filled with gravel.","Plans are established by advice; by wise guidance you wage war!","He who goes about as a tale-bearer reveals secrets; therefore don\u2019t keep company with him who opens wide his lips.","Whoever curses his father or his mother, his lamp shall be put out in blackness of darkness.","An inheritance quickly gained at the beginning, won\u2019t be blessed in the end.","Don\u2019t say, \u201CI will pay back evil.\u201D Wait for Yahweh, and he will save you.","Yahweh detests differing weights, and dishonest scales are not pleasing.","A man\u2019s steps are from Yahweh; how then can man understand his way?","It is a snare to a man to make a rash dedication, then later to consider his vows.","A wise king winnows out the wicked, and drives the threshing wheel over them.","The spirit of man is Yahweh\u2019s lamp, searching all his innermost parts.","Love and faithfulness keep the king safe. His throne is sustained by love.","The glory of young men is their strength. The splendor of old men is their gray hair.","Wounding blows cleanse away evil, and beatings purge the innermost parts."],["The king\u2019s heart is in Yahweh\u2019s hand like the watercourses. He turns it wherever he desires.","Every way of a man is right in his own eyes, but Yahweh weighs the hearts.","To do righteousness and justice is more acceptable to Yahweh than sacrifice.","A high look and a proud heart, the lamp of the wicked, is sin.","The plans of the diligent surely lead to profit; and everyone who is hasty surely rushes to poverty.","Getting treasures by a lying tongue is a fleeting vapor for those who seek death.","The violence of the wicked will drive them away, because they refuse to do what is right.","The way of the guilty is devious, but the conduct of the innocent is upright.","It is better to dwell in the corner of the housetop than to share a house with a contentious woman.","The soul of the wicked desires evil; his neighbor finds no mercy in his eyes.","When the mocker is punished, the simple gains wisdom. When the wise is instructed, he receives knowledge.","The Righteous One considers the house of the wicked, and brings the wicked to ruin.","Whoever stops his ears at the cry of the poor, he will also cry out, but shall not be heard.","A gift in secret pacifies anger, and a bribe in the cloak, strong wrath.","It is joy to the righteous to do justice; but it is a destruction to the workers of iniquity.","The man who wanders out of the way of understanding shall rest in the assembly of the departed spirits.","He who loves pleasure will be a poor man. He who loves wine and oil won\u2019t be rich.","The wicked is a ransom for the righteous, the treacherous for the upright.","It is better to dwell in a desert land, than with a contentious and fretful woman.","There is precious treasure and oil in the dwelling of the wise; but a foolish man swallows it up.","He who follows after righteousness and kindness finds life, righteousness, and honor.","A wise man scales the city of the mighty, and brings down the strength of its confidence.","Whoever guards his mouth and his tongue keeps his soul from troubles.","The proud and arrogant man\u2014\u201CScoffer\u201D is his name\u2014 he works in the arrogance of pride.","The desire of the sluggard kills him, for his hands refuse to labor.","There are those who covet greedily all day long; but the righteous give and don\u2019t withhold.","The sacrifice of the wicked is an abomination\u2014 how much more, when he brings it with a wicked mind!","A false witness will perish. A man who listens speaks to eternity.","A wicked man hardens his face; but as for the upright, he establishes his ways.","There is no wisdom nor understanding nor counsel against Yahweh.","The horse is prepared for the day of battle; but victory is with Yahweh."],["A good name is more desirable than great riches, and loving favor is better than silver and gold.","The rich and the poor have this in common: Yahweh is the maker of them all.","A prudent man sees danger and hides himself; but the simple pass on, and suffer for it.","The result of humility and the fear of Yahweh is wealth, honor, and life.","Thorns and snares are in the path of the wicked: whoever guards his soul stays from them.","Train up a child in the way he should go, and when he is old he will not depart from it.","The rich rule over the poor. The borrower is servant to the lender.","He who sows wickedness reaps trouble, and the rod of his fury will be destroyed.","He who has a generous eye will be blessed; for he shares his food with the poor.","Drive out the mocker, and strife will go out; yes, quarrels and insults will stop.","He who loves purity of heart and speaks gracefully is the king\u2019s friend.","Yahweh\u2019s eyes watch over knowledge; but he frustrates the words of the unfaithful.","The sluggard says, \u201CThere is a lion outside! I will be killed in the streets!\u201D","The mouth of an adulteress is a deep pit. He who is under Yahweh\u2019s wrath will fall into it.","Folly is bound up in the heart of a child: the rod of discipline drives it far from him.","Whoever oppresses the poor for his own increase and whoever gives to the rich, both come to poverty.","Turn your ear, and listen to the words of the wise. Apply your heart to my teaching.","For it is a pleasant thing if you keep them within you, if all of them are ready on your lips.","I teach you today, even you, So that your trust may be in Yahweh.","Haven\u2019t I written to you thirty excellent things of counsel and knowledge,","To teach you truth, reliable words, to give sound answers to the ones who sent you?","Don\u2019t exploit the poor, because he is poor; and don\u2019t crush the needy in court;","for Yahweh will plead their case, and plunder the life of those who plunder them.","Don\u2019t befriend a hot-tempered man, and don\u2019t associate with one who harbors anger:","lest you learn his ways, and ensnare your soul.","Don\u2019t you be one of those who strike hands, of those who are collateral for debts.","If you don\u2019t have means to pay, why should he take away your bed from under you?","Don\u2019t move the ancient boundary stone which your fathers have set up.","Do you see a man skilled in his work? He will serve kings. He won\u2019t serve obscure men."],["When you sit to eat with a ruler, consider diligently what is before you;","put a knife to your throat, if you are a man given to appetite.","Don\u2019t be desirous of his dainties, since they are deceitful food.","Don\u2019t weary yourself to be rich. In your wisdom, show restraint.","Why do you set your eyes on that which is not? For it certainly sprouts wings like an eagle and flies in the sky.","Don\u2019t eat the food of him who has a stingy eye, and don\u2019t crave his delicacies:","for as he thinks about the cost, so he is. \u201CEat and drink!\u201D he says to you, but his heart is not with you.","The morsel which you have eaten you shall vomit up, and lose your good words.","Don\u2019t speak in the ears of a fool, for he will despise the wisdom of your words.","Don\u2019t move the ancient boundary stone. Don\u2019t encroach on the fields of the fatherless,","for their Defender is strong. He will plead their case against you.","Apply your heart to instruction, and your ears to the words of knowledge.","Don\u2019t withhold correction from a child. If you punish him with the rod, he will not die.","Punish him with the rod, and save his soul from Sheol.","My son, if your heart is wise, then my heart will be glad, even mine.","Yes, my heart will rejoice when your lips speak what is right.","Don\u2019t let your heart envy sinners, but rather fear Yahweh all day long.","Indeed surely there is a future hope, and your hope will not be cut off.","Listen, my son, and be wise, and keep your heart on the right path!","Don\u2019t be among ones drinking too much wine, or those who gorge themselves on meat:","for the drunkard and the glutton shall become poor; and drowsiness clothes them in rags.","Listen to your father who gave you life, and don\u2019t despise your mother when she is old.","Buy the truth, and don\u2019t sell it. Get wisdom, discipline, and understanding.","The father of the righteous has great joy. Whoever fathers a wise child delights in him.","Let your father and your mother be glad! Let her who bore you rejoice!","My son, give me your heart; and let your eyes keep in my ways.","For a prostitute is a deep pit; and a wayward wife is a narrow well.","Yes, she lies in wait like a robber, and increases the unfaithful among men.","Who has woe? Who has sorrow? Who has strife? Who has complaints? Who has needless bruises? Who has bloodshot eyes?","Those who stay long at the wine; those who go to seek out mixed wine.","Don\u2019t look at the wine when it is red, when it sparkles in the cup, when it goes down smoothly.","In the end, it bites like a snake, and poisons like a viper.","Your eyes will see strange things, and your mind will imagine confusing things.","Yes, you will be as he who lies down in the middle of the sea, or as he who lies on top of the rigging:","\u201CThey hit me, and I was not hurt! They beat me, and I don\u2019t feel it! When will I wake up? I can do it again. I can find another.\u201D"],["Don\u2019t be envious of evil men, neither desire to be with them;","for their hearts plot violence and their lips talk about mischief.","Through wisdom a house is built; by understanding it is established;","by knowledge the rooms are filled with all rare and beautiful treasure.","A wise man has great power; and a knowledgeable man increases strength;","for by wise guidance you wage your war; and victory is in many advisors.","Wisdom is too high for a fool. He doesn\u2019t open his mouth in the gate.","One who plots to do evil will be called a schemer.","The schemes of folly are sin. The mocker is detested by men.","If you falter in the time of trouble, your strength is small.","Rescue those who are being led away to death! Indeed, hold back those who are staggering to the slaughter!","If you say, \u201CBehold, we didn\u2019t know this,\u201D doesn\u2019t he who weighs the hearts consider it? He who keeps your soul, doesn\u2019t he know it? Shall he not render to every man according to his work?","My son, eat honey, for it is good, the droppings of the honeycomb, which are sweet to your taste;","so you shall know wisdom to be to your soul. If you have found it, then there will be a reward: Your hope will not be cut off.","Don\u2019t lay in wait, wicked man, against the habitation of the righteous. Don\u2019t destroy his resting place;","for a righteous man falls seven times and rises up again; but the wicked are overthrown by calamity.","Don\u2019t rejoice when your enemy falls. Don\u2019t let your heart be glad when he is overthrown,","lest Yahweh see it, and it displease him, and he turn away his wrath from him.","Don\u2019t fret yourself because of evildoers, neither be envious of the wicked;","for there will be no reward to the evil man. The lamp of the wicked will be snuffed out.","My son, fear Yahweh and the king. Don\u2019t join those who are rebellious;","for their calamity will rise suddenly. Who knows what destruction may come from them both?","These also are sayings of the wise. To show partiality in judgment is not good.","He who says to the wicked, \u201CYou are righteous,\u201D peoples will curse him, and nations will abhor him\u2014","but it will go well with those who convict the guilty, and a rich blessing will come on them.","An honest answer is like a kiss on the lips.","Prepare your work outside, and get your fields ready. Afterwards, build your house.","Don\u2019t be a witness against your neighbor without cause. Don\u2019t deceive with your lips.","Don\u2019t say, \u201CI will do to him as he has done to me; I will repay the man according to his work.\u201D","I went by the field of the sluggard, by the vineyard of the man void of understanding:","Behold, it was all grown over with thorns. Its surface was covered with nettles, and its stone wall was broken down.","Then I saw, and considered well. I saw, and received instruction:","a little sleep, a little slumber, a little folding of the hands to sleep,","so your poverty will come as a robber and your want as an armed man."],["These also are proverbs of Solomon, which the men of Hezekiah king of Judah copied out.","It is the glory of God to conceal a thing, but the glory of kings is to search out a matter.","As the heavens for height, and the earth for depth, so the hearts of kings are unsearchable.","Take away the dross from the silver, and material comes out for the refiner;","Take away the wicked from the king\u2019s presence, and his throne will be established in righteousness.","Don\u2019t exalt yourself in the presence of the king, or claim a place among great men;","for it is better that it be said to you, \u201CCome up here,\u201D than that you should be put lower in the presence of the prince, whom your eyes have seen.","Don\u2019t be hasty in bringing charges to court. What will you do in the end when your neighbor shames you?","Debate your case with your neighbor, and don\u2019t betray the confidence of another,","lest one who hears it put you to shame, and your bad reputation never depart.","A word fitly spoken is like apples of gold in settings of silver.","As an earring of gold, and an ornament of fine gold, so is a wise reprover to an obedient ear.","As the cold of snow in the time of harvest, so is a faithful messenger to those who send him; for he refreshes the soul of his masters.","As clouds and wind without rain, so is he who boasts of gifts deceptively.","By patience a ruler is persuaded. A soft tongue breaks the bone.","Have you found honey? Eat as much as is sufficient for you, lest you eat too much, and vomit it.","Let your foot be seldom in your neighbor\u2019s house, lest he be weary of you, and hate you.","A man who gives false testimony against his neighbor is like a club, a sword, or a sharp arrow.","Confidence in someone unfaithful in time of trouble is like a bad tooth or a lame foot.","As one who takes away a garment in cold weather, or vinegar on soda, so is one who sings songs to a heavy heart.","If your enemy is hungry, give him food to eat. If he is thirsty, give him water to drink;","for you will heap coals of fire on his head, and Yahweh will reward you.","The north wind produces rain; so a backbiting tongue brings an angry face.","It is better to dwell in the corner of the housetop than to share a house with a contentious woman.","Like cold water to a thirsty soul, so is good news from a far country.","Like a muddied spring and a polluted well, so is a righteous man who gives way before the wicked.","It is not good to eat much honey, nor is it honorable to seek one\u2019s own honor.","Like a city that is broken down and without walls is a man whose spirit is without restraint."],["Like snow in summer, and as rain in harvest, so honor is not fitting for a fool.","Like a fluttering sparrow, like a darting swallow, so the undeserved curse doesn\u2019t come to rest.","A whip is for the horse, a bridle for the donkey, and a rod for the back of fools!","Don\u2019t answer a fool according to his folly, lest you also be like him.","Answer a fool according to his folly, lest he be wise in his own eyes.","One who sends a message by the hand of a fool is cutting off feet and drinking violence.","Like the legs of the lame that hang loose, so is a parable in the mouth of fools.","As one who binds a stone in a sling, so is he who gives honor to a fool.","Like a thorn bush that goes into the hand of a drunkard, so is a parable in the mouth of fools.","As an archer who wounds all, so is he who hires a fool or he who hires those who pass by.","As a dog that returns to his vomit, so is a fool who repeats his folly.","Do you see a man wise in his own eyes? There is more hope for a fool than for him.","The sluggard says, \u201CThere is a lion in the road! A fierce lion roams the streets!\u201D","As the door turns on its hinges, so does the sluggard on his bed.","The sluggard buries his hand in the dish. He is too lazy to bring it back to his mouth.","The sluggard is wiser in his own eyes than seven men who answer with discretion.","Like one who grabs a dog\u2019s ears is one who passes by and meddles in a quarrel not his own.","Like a madman who shoots torches, arrows, and death,","is the man who deceives his neighbor and says, \u201CAm I not joking?\u201D","For lack of wood a fire goes out. Without gossip, a quarrel dies down.","As coals are to hot embers, and wood to fire, so is a contentious man to kindling strife.","The words of a whisperer are as dainty morsels, they go down into the innermost parts.","Like silver dross on an earthen vessel are the lips of a fervent one with an evil heart.","A malicious man disguises himself with his lips, but he harbors evil in his heart.","When his speech is charming, don\u2019t believe him, for there are seven abominations in his heart.","His malice may be concealed by deception, but his wickedness will be exposed in the assembly.","Whoever digs a pit shall fall into it. Whoever rolls a stone, it will come back on him.","A lying tongue hates those it hurts; and a flattering mouth works ruin."],["Don\u2019t boast about tomorrow; for you don\u2019t know what a day may bring.","Let another man praise you, and not your own mouth; a stranger, and not your own lips.","A stone is heavy, and sand is a burden; but a fool\u2019s provocation is heavier than both.","Wrath is cruel, and anger is overwhelming; but who is able to stand before jealousy?","Better is open rebuke than hidden love.","The wounds of a friend are faithful, although the kisses of an enemy are profuse.","A full soul loathes a honeycomb; but to a hungry soul, every bitter thing is sweet.","As a bird that wanders from her nest, so is a man who wanders from his home.","Perfume and incense bring joy to the heart; so does earnest counsel from a man\u2019s friend.","Don\u2019t forsake your friend and your father\u2019s friend. Don\u2019t go to your brother\u2019s house in the day of your disaster. A neighbor who is near is better than a distant brother.","Be wise, my son, and bring joy to my heart, then I can answer my tormentor.","A prudent man sees danger and takes refuge; but the simple pass on, and suffer for it.","Take his garment when he puts up collateral for a stranger. Hold it for a wayward woman!","He who blesses his neighbor with a loud voice early in the morning, it will be taken as a curse by him.","A continual dropping on a rainy day and a contentious wife are alike:","restraining her is like restraining the wind, or like grasping oil in his right hand.","Iron sharpens iron; so a man sharpens his friend\u2019s countenance.","Whoever tends the fig tree shall eat its fruit. He who looks after his master shall be honored.","Like water reflects a face, so a man\u2019s heart reflects the man.","Sheol and Abaddon are never satisfied; and a man\u2019s eyes are never satisfied.","The crucible is for silver, and the furnace for gold; but man is refined by his praise.","Though you grind a fool in a mortar with a pestle along with grain, yet his foolishness will not be removed from him.","Know well the state of your flocks, and pay attention to your herds:","for riches are not forever, nor does the crown endure to all generations.","The hay is removed, and the new growth appears, the grasses of the hills are gathered in.","The lambs are for your clothing, and the goats are the price of a field.","There will be plenty of goats\u2019 milk for your food, for your family\u2019s food, and for the nourishment of your servant girls."],["The wicked flee when no one pursues; but the righteous are as bold as a lion.","In rebellion, a land has many rulers, but order is maintained by a man of understanding and knowledge.","A needy man who oppresses the poor is like a driving rain which leaves no crops.","Those who forsake the law praise the wicked; but those who keep the law contend with them.","Evil men don\u2019t understand justice; but those who seek Yahweh understand it fully.","Better is the poor who walks in his integrity, than he who is perverse in his ways, and he is rich.","Whoever keeps the law is a wise son; but he who is a companion of gluttons shames his father.","He who increases his wealth by excessive interest gathers it for one who has pity on the poor.","He who turns away his ear from hearing the law, even his prayer is an abomination.","Whoever causes the upright to go astray in an evil way, he will fall into his own trap; but the blameless will inherit good.","The rich man is wise in his own eyes; but the poor who has understanding sees through him.","When the righteous triumph, there is great glory; but when the wicked rise, men hide themselves.","He who conceals his sins doesn\u2019t prosper, but whoever confesses and renounces them finds mercy.","Blessed is the man who always fears; but one who hardens his heart falls into trouble.","As a roaring lion or a charging bear, so is a wicked ruler over helpless people.","A tyrannical ruler lacks judgment. One who hates ill-gotten gain will have long days.","A man who is tormented by life blood will be a fugitive until death; no one will support him.","Whoever walks blamelessly is kept safe; but one with perverse ways will fall suddenly.","One who works his land will have an abundance of food; but one who chases fantasies will have his fill of poverty.","A faithful man is rich with blessings; but one who is eager to be rich will not go unpunished.","To show partiality is not good; yet a man will do wrong for a piece of bread.","A stingy man hurries after riches, and doesn\u2019t know that poverty waits for him.","One who rebukes a man will afterward find more favor than one who flatters with the tongue.","Whoever robs his father or his mother and says, \u201CIt\u2019s not wrong,\u201D is a partner with a destroyer.","One who is greedy stirs up strife; but one who trusts in Yahweh will prosper.","One who trusts in himself is a fool; but one who walks in wisdom is kept safe.","One who gives to the poor has no lack; but one who closes his eyes will have many curses.","When the wicked rise, men hide themselves; but when they perish, the righteous thrive."],["He who is often rebuked and stiffens his neck will be destroyed suddenly, with no remedy.","When the righteous thrive, the people rejoice; but when the wicked rule, the people groan.","Whoever loves wisdom brings joy to his father; but a companion of prostitutes squanders his wealth.","The king by justice makes the land stable, but he who takes bribes tears it down.","A man who flatters his neighbor spreads a net for his feet.","An evil man is snared by his sin, but the righteous can sing and be glad.","The righteous care about justice for the poor. The wicked aren\u2019t concerned about knowledge.","Mockers stir up a city, but wise men turn away anger.","If a wise man goes to court with a foolish man, the fool rages or scoffs, and there is no peace.","The bloodthirsty hate a man of integrity; and they seek the life of the upright.","A fool vents all of his anger, but a wise man brings himself under control.","If a ruler listens to lies, all of his officials are wicked.","The poor man and the oppressor have this in common: Yahweh gives sight to the eyes of both.","The king who fairly judges the poor, his throne shall be established forever.","The rod of correction gives wisdom, but a child left to himself causes shame to his mother.","When the wicked increase, sin increases; but the righteous will see their downfall.","Correct your son, and he will give you peace; yes, he will bring delight to your soul.","Where there is no revelation, the people cast off restraint; but one who keeps the law is blessed.","A servant can\u2019t be corrected by words. Though he understands, yet he will not respond.","Do you see a man who is hasty in his words? There is more hope for a fool than for him.","He who pampers his servant from youth will have him become a son in the end.","An angry man stirs up strife, and a wrathful man abounds in sin.","A man\u2019s pride brings him low, but one of lowly spirit gains honor.","Whoever is an accomplice of a thief is an enemy of his own soul. He takes an oath, but dares not testify.","The fear of man proves to be a snare, but whoever puts his trust in Yahweh is kept safe.","Many seek the ruler\u2019s favor, but a man\u2019s justice comes from Yahweh.","A dishonest man detests the righteous, and the upright in their ways detest the wicked."],["The words of Agur the son of Jakeh; the revelation: the man says to Ithiel, to Ithiel and Ucal:","\u201CSurely I am the most ignorant man, and don\u2019t have a man\u2019s understanding.","I have not learned wisdom, neither do I have the knowledge of the Holy One.","Who has ascended up into heaven, and descended? Who has gathered the wind in his fists? Who has bound the waters in his garment? Who has established all the ends of the earth? What is his name, and what is his son\u2019s name, if you know?","\u201CEvery word of God is flawless. He is a shield to those who take refuge in him.","Don\u2019t you add to his words, lest he reprove you, and you be found a liar.","\u201CTwo things I have asked of you. Don\u2019t deny me before I die.","Remove far from me falsehood and lies. Give me neither poverty nor riches. Feed me with the food that is needful for me,","lest I be full, deny you, and say, \u2018Who is Yahweh?\u2019 or lest I be poor, and steal, and so dishonor the name of my God.","\u201CDon\u2019t slander a servant to his master, lest he curse you, and you be held guilty.","There is a generation that curses their father, and doesn\u2019t bless their mother.","There is a generation that is pure in their own eyes, yet are not washed from their filthiness.","There is a generation, oh how lofty are their eyes! Their eyelids are lifted up.","There is a generation whose teeth are like swords, and their jaws like knives, to devour the poor from the earth, and the needy from among men.","\u201CThe leech has two daughters: \u2018Give, give.\u2019 \u201CThere are three things that are never satisfied; four that don\u2019t say, \u2018Enough:\u2019","Sheol, the barren womb; the earth that is not satisfied with water; and the fire that doesn\u2019t say, \u2018Enough.\u2019","\u201CThe eye that mocks at his father, and scorns obedience to his mother: the ravens of the valley shall pick it out, the young eagles shall eat it.","\u201CThere are three things which are too amazing for me, four which I don\u2019t understand:","The way of an eagle in the air, the way of a serpent on a rock, the way of a ship in the middle of the sea, and the way of a man with a maiden.","\u201CSo is the way of an adulterous woman: She eats and wipes her mouth, and says, \u2018I have done nothing wrong.\u2019","\u201CFor three things the earth trembles, and under four, it can\u2019t bear up:","For a servant when he is king, a fool when he is filled with food,","for an unloved woman when she is married, and a servant who is heir to her mistress.","\u201CThere are four things which are little on the earth, but they are exceedingly wise:","The ants are not a strong people, yet they provide their food in the summer.","The hyraxes are but a feeble folk, yet make they their houses in the rocks.","The locusts have no king, yet they advance in ranks.","You can catch a lizard with your hands, yet it is in kings\u2019 palaces.","\u201CThere are three things which are stately in their march, four which are stately in going:","The lion, which is mightiest among animals, and doesn\u2019t turn away for any;","the greyhound; the male goat; and the king against whom there is no rising up.","\u201CIf you have done foolishly in lifting up yourself, or if you have thought evil, put your hand over your mouth.","For as the churning of milk produces butter, and the wringing of the nose produces blood; so the forcing of wrath produces strife.\u201D"],["The words of king Lemuel; the revelation which his mother taught him.","\u201COh, my son! Oh, son of my womb! Oh, son of my vows!","Don\u2019t give your strength to women, nor your ways to that which destroys kings.","It is not for kings, Lemuel, it is not for kings to drink wine, nor for princes to say, \u2018Where is strong drink?\u2019","lest they drink, and forget the law, and pervert the justice due to anyone who is afflicted.","Give strong drink to him who is ready to perish, and wine to the bitter in soul.","Let him drink, and forget his poverty, and remember his misery no more.","Open your mouth for the mute, in the cause of all who are left desolate.","Open your mouth, judge righteously, and serve justice to the poor and needy.\u201D","Who can find a worthy woman? For her price is far above rubies.","The heart of her husband trusts in her. He shall have no lack of gain.","She does him good, and not harm, all the days of her life.","She seeks wool and flax, and works eagerly with her hands.","She is like the merchant ships. She brings her bread from afar.","She rises also while it is yet night, gives food to her household, and portions for her servant girls.","She considers a field, and buys it. With the fruit of her hands, she plants a vineyard.","She arms her waist with strength, and makes her arms strong.","She perceives that her merchandise is profitable. Her lamp doesn\u2019t go out by night.","She lays her hands to the distaff, and her hands hold the spindle.","She opens her arms to the poor; yes, she extends her hands to the needy.","She is not afraid of the snow for her household; for all her household are clothed with scarlet.","She makes for herself carpets of tapestry. Her clothing is fine linen and purple.","Her husband is respected in the gates, when he sits among the elders of the land.","She makes linen garments and sells them, and delivers sashes to the merchant.","Strength and dignity are her clothing. She laughs at the time to come.","She opens her mouth with wisdom. Kind instruction is on her tongue.","She looks well to the ways of her household, and doesn\u2019t eat the bread of idleness.","Her children rise up and call her blessed. Her husband also praises her:","\u201CMany women do noble things, but you excel them all.\u201D","Charm is deceitful, and beauty is vain; but a woman who fears Yahweh, she shall be praised.","Give her of the fruit of her hands! Let her works praise her in the gates!"]];var Vn=Object.fromEntries(ye.deeds.map(n=>[n.id,n])),zd=n=>{var i;let[e,t]=n.split(":").map(Number);return((i=ic[e-1])==null?void 0:i[t-1])||""},Hd=n=>ic[n-1];var mt=n=>Math.round(Date.UTC(+n.slice(0,4),+n.slice(5,7)-1,+n.slice(8,10))/864e5),Je=n=>new Date(n*864e5).toISOString().slice(0,10),Mi=n=>((n+4)%7+7)%7;function Si(n=new Date){return`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`}var ya=n=>typeof n=="string"&&/^\d{4}-\d{2}-\d{2}/.test(n)&&!Number.isNaN(Date.parse(n.slice(0,10))),_g=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Gd=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],js=n=>{let e=Je(n);return`${_g[+e.slice(5,7)-1]} ${+e.slice(8,10)}`},_a=n=>Gd[Mi(n)];function jn(n,e){let t=n-e;return t===0?"today":t===1?"tomorrow":t===-1?"yesterday":t>1&&t<7?Gd[Mi(n)]:t<0&&t>-15?`${-t} days ago`:js(n)}var va=n=>{let e=new Date(n),t=e.getHours(),i=e.getMinutes();return`${t%12||12}${i?":"+String(i).padStart(2,"0"):""} ${t<12?"am":"pm"}`};var bt=(n,e=0,t=100)=>n<e?e:n>t?t:n,Vd=n=>Object.values(n||{}).reduce((e,t)=>e+(Number(t)||0),0);function wa(n,e){let t=0;for(let i in e||{}){let s=Number(e[i])||0,r=n[i];if(!(s<=0)){if(!r){i==="time"&&(t+=s/60);continue}t+=r.perHour>0?s/r.perHour:ye.tending.beyondPriceHours}}return t}var ba=(n,e)=>Vd(e.worth)>0?wa(n,e.worth):Vd(e.cost)>0?wa(n,e.cost):ye.tending.defaultHours;function $r(n){return Object.values(n.area).filter(e=>!e.resting).sort((e,t)=>(e.order??99)-(t.order??99)||(e.id<t.id?-1:1))}function Yr(n,e=$r(n)){let t=[],i=s=>e.filter(r=>r.domain===s);for(let s of ye.roots){let r=i(s.from);for(let o of r)for(let a of i(s.to))o.id!==a.id&&t.push({from:o.id,to:a.id,weight:s.weight/r.length,after:s.after,good:s.good,ill:s.ill,why:s.why,basis:s.basis})}for(let s of Object.values(n.root))e.some(r=>r.id===s.from)&&e.some(r=>r.id===s.to)&&s.from!==s.to&&t.push({id:s.id,from:s.from,to:s.to,weight:bt(s.weight??.3,0,1),after:Math.round(bt(s.after??3,0,60)),why:s.why||"A root you added.",basis:"yours"});return t}var xs=n=>mt(String(n).slice(0,10));function Zs(n,{today:e,ahead:t=60,scenario:i=null,keepCauses:s=45}={}){var it,Fe;let r=$r(n),o=r.length,a=Object.fromEntries(r.map((le,Re)=>[le.id,Re])),h=n.token,l=((it=n.setting.main)==null?void 0:it.restDay)??0,c=r.map(le=>Math.min(le.made?xs(le.made):e,e)),f=e;for(let le of c)f=Math.min(f,le);for(let le of Object.values(n.worship))f=Math.min(f,xs(le.date));f=Math.max(f,e-1100);let p=e+t,u=p-f+1,m=Array.from({length:u},()=>new Float64Array(o)),b=Array.from({length:u},()=>new Float64Array(o)),g=Array.from({length:u},()=>({reading:!1,prayer:!1,for:[]})),_=Array.from({length:u},()=>[]),v=Array.from({length:u},()=>new Float64Array(o)),x=(le,Re)=>{let Ne=xs(le)-f;Ne>=0&&Ne<=e-f&&Re(Ne)};for(let le of Object.values(n.action)){let Re=a[le.area];if(!(Re===void 0||le.gate)&&(le.done&&le.doneAt&&x(le.doneAt,Ne=>{m[Ne][Re]+=ba(h,le),b[Ne][Re]+=1}),le.due)){let Ne=xs(le.due)+1-f,At=(le.done&&le.doneAt?xs(le.doneAt):e)-f;for(let ct=Math.max(0,Ne);ct<At;ct++)v[ct][Re]++;if(!le.done&&Ne<=e-f)for(let ct=e-f;ct<u;ct++)v[ct][Re]++}}for(let le of Object.values(n.tending))a[le.area]!==void 0&&x(le.date,Re=>{m[Re][a[le.area]]+=ba(h,le)});for(let le of Object.values(n.event))a[le.area]!==void 0&&!le.allDay&&!le.missed&&le.end&&Date.parse(le.end)<Date.now()&&x(le.start,Re=>{m[Re][a[le.area]]+=bt((Date.parse(le.end)-Date.parse(le.start))/36e5,0,14)});for(let le of Object.values(n.worship))x(le.date,Re=>{g[Re][le.what==="prayer"?"prayer":"reading"]=!0;for(let Ne of le.for||[])a[Ne]!==void 0&&g[Re].for.push(a[Ne])});for(let le of Object.values(n.project))a[le.area]!==void 0&&le.status==="done"&&le.doneAt&&x(le.doneAt,Re=>_[Re].push({type:"fruit",area:a[le.area],title:le.title}));for(let le of Object.values(n.deed))a[le.area]!==void 0&&Vn[le.deed]&&x(le.date,Re=>_[Re].push({type:"deed",area:a[le.area],deed:Vn[le.deed],id:le.id}));for(let le of Object.values(n.trial))a[le.area]!==void 0&&x(le.date,Re=>_[Re].push({type:"trial",area:a[le.area],weight:le.weight||1,note:le.note}));for(let le of Object.values(n.mercy))x(le.date,Re=>_[Re].push({type:"mercy",area:a[le.area]??-1}));for(let le of(i==null?void 0:i.deeds)||[])a[le.area]!==void 0&&_[e-f].push({type:"deed",area:a[le.area],deed:Vn[le.deed],id:"what-if"});let S=Yr(n,r).map(le=>({...le,f:a[le.from],t:a[le.to]})),E=()=>Array.from({length:u},()=>new Float32Array(o)),T=E(),y=E(),w=E(),I=E(),R=E(),k=E(),z=E(),F=new Float32Array(u),B=new Float64Array(o).fill(55),V=new Float64Array(o).fill(5),Q=new Float64Array(o),$=new Float64Array(o),ce=new Float64Array(o).fill(.35),Z=new Float64Array(o),ie=ye.spring.start,me=[],be=[],Oe=[],ae=Math.min(14,e-f),xe=Math.max(0,7-ae),Ce=xe,Ge=xe;for(let le=e-f-ae;le<e-f;le++)Ce+=g[le].reading?1:0,Ge+=g[le].prayer?1:0;Ce/=ae+xe,Ge/=ae+xe;let Me=null;for(let le=0;le<u;le++){let Re=f+le,Ne=Re===e,At=Re>e,ct=Re>=e-s,ut=(P,Ue,Ie,qe,ge,ne,W,ee)=>{ct&&Math.abs(qe)>=.05&&be.push({day:Re,area:r[P].id,order:Ue,stat:Ie,amount:qe,key:ge,text:ne,verse:W,from:ee===void 0?void 0:r[ee].id})},gt=(P,Ue,Ie)=>{Ue==="vigor"?B[P]=bt(B[P]+Ie):Ue==="thorns"?V[P]=bt(V[P]+Ie):Ue==="rot"?Q[P]=bt(Q[P]+Ie):Ue==="bloom"&&($[P]=bt($[P]+Ie))},qt=g[le],Mt=(qt.reading?ye.spring.reading:0)+(qt.prayer?ye.spring.prayer:0);At&&(Mt=(i==null?void 0:i.worship)!=null?i.worship*(ye.spring.reading+ye.spring.prayer):Ce*ye.spring.reading+Ge*ye.spring.prayer),ie=bt(Ne?ie+Mt*(1-ie/100):ie*ye.spring.keep+Mt);let Bt=bt(ie/ye.spring.fullFlowAt,0,ye.spring.maxFlow),Wt=[];for(let P of me)P.day===Re?(gt(P.area,P.stat,P.amount),ut(P.area,2,P.stat,P.amount,P.key,P.text,P.verse,P.from)):Wt.push(P);me=Wt,At&&!Me&&(Me=r.map((P,Ue)=>{let Ie=Math.min(14,e-c[Ue]),qe=Math.max(0,7-Ie),ge=qe*Math.max(.25,Number(P.hours)||2)/7;for(let ne=e-f-Ie;ne<e-f;ne++)ne>=0&&(ge+=m[ne][Ue]);return ge/(Ie+qe)}));for(let P=0;P<o;P++){if(Re<c[P])continue;let Ue=Math.max(.25,Number(r[P].hours)||2),Ie=Re-c[P],qe;if(At)qe=Math.max(0,(Me[P]*7+(((Fe=i==null?void 0:i.hours)==null?void 0:Fe[r[P].id])||0))/Ue);else{let W=0;for(let ee=0;ee<ye.tending.windowDays&&le-ee>=0;ee++)W+=m[le-ee][P];Ie<ye.tending.windowDays&&(W+=Ue*(ye.tending.windowDays-1-Ie)/ye.tending.windowDays),qe=W/Ue}let ge=Math.min(qe,ye.tending.cap);if(k[le][P]=qe,!Ne||m[le][P]>0){let W=ye.tending.vigorPerDay*ge;B[P]=bt(B[P]+W*Bt),ut(P,1,"vigor",W,"tend","Time and work given here","13:4"),Bt<.97?ut(P,2,"vigor",W*(Bt-1),"dry","The spring ran low, so the work bore less","4:23"):Bt>1.03&&ut(P,2,"vigor",W*(Bt-1),"full","The spring ran full, so the work bore more","4:23"),V[P]=bt(V[P]-ye.neglect.clearPerDay*Math.min(ge,1)*Math.min(1,V[P]/50))}if(!Ne){if(B[P]=bt(B[P]*(1-ye.tending.fadePerDay)),Mi(Re)!==l){let C=Math.max(0,1-ge),M=ye.neglect.perDay*C*(1+V[P]/ye.neglect.compounding);V[P]=bt(V[P]+M),ut(P,1,"thorns",M,"neglect","Left alone","24:31");let D=v[le][P];if(D){let G=Math.min(ye.deferred.thornsCap,D*ye.deferred.thornsPerItem),H=Math.min(ye.deferred.vigorCap,D*ye.deferred.vigorPerItem);V[P]=bt(V[P]+G),B[P]=bt(B[P]-H),ut(P,1,"thorns",G,"late-t","Things put off past their day","3:28"),ut(P,1,"vigor",-H,"late","Things put off past their day","13:12")}}let W=B[P]*ye.neglect.chokePerThorn*V[P],ee=B[P]*ye.neglect.sickenPerRot*Q[P];B[P]=bt(B[P]-W-ee),ut(P,2,"vigor",-W,"choke","Thorns crowding the tree","24:31"),ut(P,2,"vigor",-ee,"sick","Rot in the wood","14:30")}if(ie<ye.spring.rotBelow&&!Ne){let W=ye.spring.rotPerDay*(ye.spring.rotBelow-ie)/ye.spring.rotBelow;Q[P]=bt(Q[P]+W),ut(P,2,"rot",W,"rot","The spring is failing","4:23")}else if(ie>=ye.spring.rotBelow&&Q[P]>0&&(!Ne||Mt>0)){let W=-Math.min(Q[P],ye.spring.healBase+ye.spring.healPerDay*(ie-ye.spring.rotBelow)/(100-ye.spring.rotBelow));Q[P]=bt(Q[P]+W),ut(P,2,"rot",W,"heal","Water from the spring is healing the rot","14:27")}if($[P]=bt($[P]*(Ne?1:.85)+Math.min(40,b[le][P]*10)+(At?Math.min(4,ge*3):0)),ce[P]=bt(ce[P]+(B[P]>25?(B[P]-25)/75*.009*(1-ce[P]):-.002),.2,1),!Ne&&qe>ye.tending.excess.over&&r[P].domain!==ye.tending.excess.domain){for(let W=0;W<o;W++)if(r[W].domain===ye.tending.excess.domain&&Re>=c[W]){let ee=-ye.tending.excess.perDay*Math.min(2,qe-ye.tending.excess.over+.5);B[W]=bt(B[W]+ee),ut(W,2,"vigor",ee,`excess:${r[P].id}`,`Wearied by too much ${r[P].name}`,"23:4",P)}}}if(!Ne)for(let P of S){let Ue=le-P.after;if(Ue<0||f+Ue<c[P.f]||Re<c[P.t])continue;let Ie=(T[Ue][P.f]-50)/50;if(Math.abs(Ie)<.1)continue;let qe=P.weight*Ie;B[P.t]=bt(B[P.t]+qe),ut(P.t,2,"vigor",qe,`root:${P.from}`,Ie>0?`${r[P.f].name} is flourishing, and feeds this`:`${r[P.f].name} is failing, and drains this`,Ie>0?P.good:P.ill,P.f)}for(let P of new Set(qt.for))B[P]=bt(B[P]+ye.spring.prayedFor.vigor),ut(P,1,"vigor",ye.spring.prayedFor.vigor,"prayed","Prayed for","16:3");let jt={mercy:1};for(let P of _[le].sort((Ue,Ie)=>(jt[Ue.type]||0)-(jt[Ie.type]||0)))if(P.type==="deed"){let Ue=P.deed;for(let Ie in Ue.first)gt(P.area,Ie,Ue.first[Ie]),ut(P.area,1,Ie,Ue.first[Ie],`deed:${Ue.id}`,Ue.label,Ue.verses[0]);for(let Ie of Ue.then){let qe=Ie.to==="self"?[P.area]:Ie.to==="household"?r.map((ge,ne)=>ne).filter(ge=>ye.household.includes(r[ge].domain)&&ge!==P.area):r.map((ge,ne)=>ne).filter(ge=>r[ge].domain===Ie.to);for(let ge of qe)for(let ne of["vigor","thorns","rot","bloom"])if(Ie[ne]){let W={day:Re+Ie.after,area:ge,stat:ne,amount:Ie[ne],key:`deed:${Ue.id}`,text:`${Ue.label}. ${Ie.why}`,verse:Ie.verse,from:P.area,ill:Ue.kind==="ill",src:P.area};Ie.after===0?(gt(ge,ne,Ie[ne]),ut(ge,2,ne,Ie[ne],W.key,W.text,Ie.verse,P.area)):me.push(W)}}}else if(P.type==="trial"){let Ue=-ye.trial.vigorPerWeight*P.weight;B[P.area]=bt(B[P.area]+Ue),ut(P.area,1,"vigor",Ue,"trial",P.note?`A trial came: ${P.note}`:"A trial came","24:10"),Oe.push({area:r[P.area].id,day:Re,weight:P.weight})}else if(P.type==="mercy"){for(let Ue of me)Ue.ill&&(P.area<0||Ue.src===P.area)&&(Ue.amount*=ye.mercy.pendingKept);for(let Ue=0;Ue<o;Ue++)if(P.area<0||P.area===Ue){let Ie=-Math.min(Q[Ue],-ye.mercy.rot);Q[Ue]=bt(Q[Ue]+Ie),ut(Ue,1,"rot",Ie,"mercy","Confessed and renounced","28:13")}ie=bt(ie+ye.mercy.spring)}else if(P.type==="fruit"){B[P.area]=bt(B[P.area]+ye.longingFulfilled.vigor),$[P.area]=bt($[P.area]+ye.longingFulfilled.bloom),Z[P.area]++,ut(P.area,1,"vigor",ye.longingFulfilled.vigor,"fruit",`Finished: ${P.title}`,"13:12");for(let Ue=0;Ue<o;Ue++)Ue!==P.area&&me.push({day:Re+ye.longingFulfilled.after,area:Ue,stat:"vigor",amount:ye.longingFulfilled.elsewhere,key:"fruit",text:`A longing fulfilled: ${P.title}`,verse:"13:12",from:P.area})}T[le].set(B),y[le].set(V),w[le].set(Q),I[le].set($),R[le].set(ce),z[le].set(Z),F[le]=ie}return{areas:r,roots:S,start:f,end:p,today:e,causes:be,scars:Oe,pending:me,spring:le=>F[He(le)],at(le,Re){let Ne=He(le);return{vigor:T[Ne][Re],thorns:y[Ne][Re],rot:w[Ne][Re],bloom:I[Ne][Re],growth:R[Ne][Re],tended:k[Ne][Re],fruit:z[Ne][Re]}},index:a};function He(le){return Math.max(0,Math.min(u-1,le-f))}}function xa(n,e,{from:t=n.today-13,to:i=n.today}={}){let s=new Map;for(let o of n.causes){if(o.area!==e||o.day<t||o.day>i||o.stat==="bloom")continue;let a=`${o.key}|${o.stat}|${o.order}|${o.from||""}|${o.key.startsWith("deed")||o.key==="fruit"||o.key==="trial"?o.text:""}`,h=s.get(a);h?(h.amount+=o.amount,h.last=o.day,h.days++):s.set(a,{...o,last:o.day,days:1})}let r=o=>o.stat==="vigor"?o.amount<0:o.amount>0;return[...s.values()].filter(o=>Math.abs(o.amount)>=.4).map(o=>({...o,harm:r(o)})).sort((o,a)=>Math.abs(a.amount)-Math.abs(o.amount))}function Ti(n){return n.rot>45?"rotting":n.thorns>60?"overgrown":n.vigor<18?"nearly bare":n.vigor<36?"withering":n.rot>18?"sickening":n.thorns>32?"thorny":n.vigor>74?n.bloom>15?"in blossom":"flourishing":n.vigor>54?n.bloom>25?"budding":"in leaf":"holding"}var Ms=n=>n>85?"overflowing":n>65?"running clear":n>50?"running low":n>25?"a trickle":"nearly dry";function Ks(n,e,t){let i=n.made?xs(n.made):t;if(i>t)return 0;for(let s of e)if(s.project===n.id&&(s.doneAt||s.date)){let r=xs(s.doneAt||s.date);r<=t&&r>i&&(i=r)}return bt(1-(t-i-8)/34,.08,1)}var qr={time:{name:"Time",unit:"min",perHour:60,order:0},money:{name:"Money",unit:"$",perHour:40,order:1},strength:{name:"Strength",unit:"measures",perHour:1,order:2}},Wd=["marriage","children","church","work","study","home","money","body","neighbor"];function sc(n){let e=new Yi("sample"),t=0,i=(p,u,m)=>e.set(p,u,m,qs(1,t++,"sample")),s=7,r=()=>(s=s*16807%2147483647)/2147483647,o=n-75;i("setting","main",{restDay:0});for(let p in qr)i("token",p,qr[p]);Wd.forEach((p,u)=>i("area",p,{name:ye.domains[p].label,domain:p,hours:ye.domains[p].hours,order:u,made:Je(o)}));let a=[["anniv","marriage","Plan the anniversary trip","the cabin is booked and the children have somewhere to stay"],["dates","marriage","Thursday evenings together","four kept in a row"],["reader","children","Finish the first reader with the middle one","she reads the last story aloud"],["coop","children","Spring co-op classes","all three are enrolled"],["series","church","Sermons on Ruth","four preached"],["visits","church","Visit every household this year","the list is empty"],["audit","work","Chart audit","every chart is signed"],["cme","work","Renew certification","the certificate arrives"],["ch4","study","Chapter four","the draft is with the editor"],["greek","study","Keep up Greek","Mark read through"],["roof","home","Fix the garage roof","it stays dry in a storm"],["files","home","Clear the attic","the floor shows"],["tax","money","File taxes","the return is accepted"],["run","body","Run a 10K","crossed the line"],["table","neighbor","A table open once a month","twelve suppers"]];for(let[p,u,m,b]of a)i("project",p,{area:u,title:m,outcome:b,status:"open",made:Je(o+Math.floor(r()*30))});i("project","fence",{area:"home",title:"Mend the fence",status:"done",made:Je(o),doneAt:Je(n-40)}),i("project","vbs",{area:"church",title:"Harvest supper",status:"done",made:Je(o),doneAt:Je(n-25)});let h={marriage:[.9,1.05],children:[1,.95],church:[1.1,1.15],work:[1.1,1.3],study:[1,.5],home:[.7,.05],money:[.9,.7],body:[.8,.25],neighbor:[.9,1]};for(let p=o;p<n;p++){let u=p>n-28;if(r()<(u?.86:.95)&&i("worship",`r${p}`,{date:Je(p),what:"reading",passage:`Proverbs ${+Je(p).slice(8)}`}),r()<(u?.82:.95)&&i("worship",`p${p}`,{date:Je(p),what:"prayer"}),Mi(p)!==0)for(let m of Wd){let b=ye.domains[m].hours/6*h[m][u?1:0]*60*(.6+r()*.8);b>5&&i("tending",`${m}${p}`,{date:Je(p),area:m,cost:{time:Math.round(b)}})}}let l=0;for(let[p,u]of Object.entries({anniv:[9],dates:[2,9,16],reader:[1,4,8,15],coop:[19],series:[3,6,10,17],visits:[5,20],audit:[1,2,7],cme:[12],ch4:[18],greek:[37],tax:[4],run:[24],table:[6,27]}))for(let m of u){let b=a.find(g=>g[0]===p)[1];i("action",`d${l++}`,{area:b,project:p,title:"A step taken",done:!0,doneAt:Je(n-m),cost:{time:20},made:Je(n-m-3),placedBy:"guess"})}let c=(p,u,m)=>i("deed",`${p}${m}`,{deed:p,area:u,date:Je(n-m)});c("delight","marriage",6),c("gentle","marriage",3),c("give","neighbor",24),c("haste","work",9),c("counsel","church",8),c("correct","children",12),c("harsh","children",5),c("pride","work",4),i("trial","t1",{area:"body",weight:2,note:"flu in the house",date:Je(n-11)});let f=(p,u,m,b,g,_,v={})=>i("action",p,{area:u,project:m,title:b,ctx:g,due:_===null?void 0:Je(n+_),cost:{time:30},done:!1,made:Je(n-12),...v});return f("a1","marriage","anniv","Call the cabin about the third weekend","@Phone",1,{cost:{time:15},energy:"low"}),f("a2","children","reader","Read the harvest story together","@Home",0,{cost:{time:20}}),f("a3","children","coop","Send the co-op forms","@Computer",3,{cost:{time:15},energy:"low"}),f("a4","church","series","Outline Ruth 2","@Computer",2,{cost:{time:90},energy:"high"}),f("a5","church","visits","Visit the Halls","@Errands",4,{cost:{time:60}}),f("a6","work","audit","Sign the last twelve charts","@Work",0,{cost:{time:45}}),f("a7","work","cme","Submit the renewal form","@Computer",9,{cost:{time:25,money:180}}),f("a8","study","ch4","Rewrite the opening of chapter four","@Computer",1,{cost:{time:90},energy:"high"}),f("a9","home","roof","Measure the torn flashing","@Home",-9,{cost:{time:20}}),f("b1","home","roof","Get a price from two roofers","@Phone",-5,{cost:{time:30},energy:"low"}),f("b2","home","files","Carry six boxes down from the attic","@Home",-2,{cost:{time:40}}),f("b3","money","tax","Find last year\u2019s return","@Home",6,{cost:{time:15}}),f("b4","body","run","Run two easy miles","@Home",0,{cost:{time:30,strength:2}}),f("b5","neighbor","table","Ask the new family to supper","@Phone",2,{cost:{time:10},energy:"low"}),f("g1","church",null,"Reply about the nursery rota","@Computer",null,{gate:!0,src:{type:"email",by:"duet"},placedBy:"guess",whyHere:"it mentions \u201Cchurch\u201D"}),f("g2",null,null,"Look at the letter from the township","@Home",null,{gate:!0,src:{type:"email",by:"duet"},placedBy:"guess"}),e}var vg=new Set("a an and are as at be by for from has have i in is it my of on or our re the this to was we will with you your about please new get do make send let all any can up out call email reply text buy look ask find finish start check plan take put give meet".split(" ")),rc=n=>(String(n||"").toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu)||[]).filter(e=>e.length>1&&!vg.has(e)),oc=n=>n.replace(/['’]s$/,"").replace(new RegExp("(?<=[a-z]{3})(ing|ed|es|s)$"),""),Js=(n,e)=>new RegExp(`(^|[^\\p{L}])${e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}(?=$|[^\\p{L}])`,"iu").test(n);function oi(n){var i;let e={},t={};for(let s of[...Object.values(n.action),...Object.values(n.project),...Object.values(n.event)]){if(!s.area||s.gate||!n.area[s.area])continue;let r=s.placedBy==="you"?2:s.placedBy==="guess"?0:1;if(r)for(let o of new Set(rc(`${s.title} ${((i=s.src)==null?void 0:i.from)||""}`).map(oc)))(e[o]??={})[s.area]=(e[o][s.area]||0)+r,t[o]=(t[o]||0)+r}return{seen:e,total:t}}function Ei(n,e){if(!e)return null;let t=String(e).trim().toLowerCase(),i=$r(n);return t&&(i.find(s=>s.id===e)||i.find(s=>s.name.toLowerCase()===t)||i.find(s=>{var r;return s.domain===t||((r=ye.domains[s.domain])==null?void 0:r.label.toLowerCase())===t})||i.find(s=>s.name.toLowerCase().startsWith(t)||t.startsWith(s.name.toLowerCase())))||null}function ac(n,e,t){if(!e)return null;let i=String(e).trim().toLowerCase(),s=Object.values(n.project).filter(r=>r.status!=="done"&&n.area[r.area]&&(!t||r.area===t));return s.find(r=>r.id===e)||s.find(r=>r.title.toLowerCase()===i)||i.length>3&&s.find(r=>r.title.toLowerCase().includes(i)||i.includes(r.title.toLowerCase()))||null}function Ai(n,e,t=oi(n)){var b,g,_;let i=$r(n),s=Object.fromEntries(i.map(v=>[v.id,0])),r={},o=(v,x,S)=>{s[v]+=x,(!r[v]||r[v].x<x)&&(r[v]={x,t:S})},a=new Set(rc(e).map(oc));for(let v of i){Js(e,v.name)&&o(v.id,4,`it names ${v.name}`);for(let x of((b=ye.domains[v.domain])==null?void 0:b.words)||[])Js(e,x)&&o(v.id,x.includes(" ")?2.5:1.5,`it mentions \u201C${x}\u201D`)}let h=null,l=0;for(let v of Object.values(n.project)){if(v.status==="done"||s[v.area]===void 0)continue;let x=[...new Set(rc(v.title).map(oc))],S=x.filter(T=>a.has(T)).length;if(!x.length||!S)continue;let E=S/x.length;E>=.5&&S+E>l&&(l=S+E,h=v)}h&&o(h.area,2+Math.min(3,l),`it matches your project \u201C${h.title}\u201D`);for(let v of a)if(t.total[v]){for(let x in t.seen[v])if(s[x]!==void 0){let S=t.seen[v][x]/t.total[v],E=Math.min(2.5,Math.log2(t.total[v]))*(S-1/Math.max(2,i.length))*1.3;E>.15&&o(x,E,`you have filed \u201C${v}\u201D there before`)}}let c=Object.entries(s).sort((v,x)=>x[1]-v[1]),[f,p]=c[0]||[null,0],u=((g=c[1])==null?void 0:g[1])||0,m=p>=1.5&&p-u>=.75;return{area:p>0?f:null,project:h&&h.area===f?h.id:null,sure:m,score:p,why:((_=r[f])==null?void 0:_.t)||""}}function Ss(n,e=[]){for(let s of e)if(Js(n,s.replace("@","")))return s;let t=null,i=1e9;for(let s in ye.contexts)for(let r of ye.contexts[s])if(Js(n,r)){let o=n.toLowerCase().indexOf(r);o<i&&(i=o,t=s)}return t}var Ts=n=>ye.energy.high.some(e=>Js(n,e))?"high":ye.energy.low.some(e=>Js(n,e))?"low":null,Xd=["sun","mon","tue","wed","thu","fri","sat"],wg=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];function jr(n,e,t={}){let i=` ${n.trim()} `,s={cost:{}},r=(o,a)=>{i=i.replace(o,(...h)=>a(...h)===!1?h[0]:" ")};return r(/\s#([\p{L}][\p{L}\p{N}_-]*)(?=\s)/u,(o,a)=>{s.areaName=a.replace(/[_-]/g," ")}),r(/\s(@[\p{L}][\p{L}\p{N}_-]*)(?=\s)/u,(o,a)=>{let h=Object.keys(ye.contexts).find(l=>l.toLowerCase()===a.toLowerCase());s.ctx=h||a}),r(/\s!(high|low)(?=\s)/i,(o,a)=>{s.energy=a.toLowerCase()}),r(/\s(\d+(?:\.\d+)?)\s?(h|hr|hrs|hours?|m|min|mins|minutes?)(?=[\s,.;])/i,(o,a,h)=>{s.cost.time=Math.round(h[0].toLowerCase()==="h"?a*60:+a)}),r(/\s\$(\d+(?:,\d{3})*(?:\.\d+)?)(?=[\s,.;])/,(o,a)=>{let h=Object.keys(t).find(l=>t[l].unit==="$");if(!h)return!1;s.cost[h]=+a.replace(/,/g,"")}),r(/\severy (day|week|month|year|sunday|monday|tuesday|wednesday|thursday|friday|saturday)(?=[\s,.;])/i,(o,a)=>{let h=Xd.indexOf(a.slice(0,3).toLowerCase());s.repeat=h>=0&&a.length>5?"week":a.toLowerCase(),h>=0&&a.toLowerCase()!=="month"&&!s.due&&(s.due=Je(e+(h-Mi(e)+7)%7))}),r(/\s(?:due |by |on )?(\d{4}-\d{2}-\d{2})(?=[\s,.;])/i,(o,a)=>{s.due=a}),s.due||r(/\s(?:due |by )?(today|tonight|tomorrow|tmrw)(?=[\s,.;])/i,(o,a)=>{s.due=Je(e+(a[0]==="t"&&/^tod|^ton/i.test(a)?0:1))}),s.due||r(/\s(?:due |by |on )?(next )?(sunday|monday|tuesday|wednesday|thursday|friday|saturday|sun|mon|tues?|wed|thur?s?|fri|sat)(?=[\s,.;])/i,(o,a,h)=>{let c=(Xd.indexOf(h.slice(0,3).toLowerCase())-Mi(e)+7)%7||7;a&&c<7&&(c+=7),s.due=Je(e+c)}),s.due||r(/\s(?:due |by |on )?(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? (\d{1,2})(?:st|nd|rd|th)?(?=[\s,.;])/i,(o,a,h)=>{if(+h<1||+h>31)return!1;let l=wg.indexOf(a.toLowerCase())+1,c=+Je(e).slice(0,4),f=p=>`${p}-${String(l).padStart(2,"0")}-${String(h).padStart(2,"0")}`;s.due=mt(f(c))<e-30?f(c+1):f(c)}),s.due||r(/\sin (\d{1,3}) (day|week)s?(?=[\s,.;])/i,(o,a,h)=>{s.due=Je(e+a*(h[0].toLowerCase()==="w"?7:1))}),s.title=i.replace(/\s+/g," ").replace(/\s+([,.;])/g,"$1").replace(/^[\s,;–-]+|[\s,;–-]+$/g,"").trim(),s.title&&(s.title=s.title[0].toUpperCase()+s.title.slice(1)),s}var Qs=Object.keys(ye.contexts);function lc(n,e,t){let i=n?mt(n):t;if(e==="day")i=Math.max(t,i)+1;else if(e==="week")do i+=7;while(i<=t);else{let[s,r,o]=Je(i).split("-").map(Number),a=0;do{a++;let h=new Date(Date.UTC(e==="year"?s+a:s,e==="year"?r-1:r-1+a,1)),l=new Date(Date.UTC(h.getUTCFullYear(),h.getUTCMonth()+1,0)).getUTCDate();i=Math.round(Date.UTC(h.getUTCFullYear(),h.getUTCMonth(),Math.min(o,l))/864e5)}while(i<=t)}return Je(i)}var bg=["plant","project","complete","update","move","tend","worship","deed","trial"],Kt=(n,e=240)=>typeof n=="string"?n.replace(/\s+/g," ").trim().slice(0,e):void 0,xg=n=>{try{let e=new URL(n);return e.protocol==="https:"?e.href.slice(0,600):void 0}catch{return}},hc=(n,e)=>{let t={};for(let i in n||{}){let s=e[i]?i:Object.keys(e).find(o=>e[o].name.toLowerCase()===i.toLowerCase()),r=Number(n[i]);s&&r>0&&r<1e7&&(t[s]=r)}return t};function Mg(n){let e=String(n).replace(/^\uFEFF/,"").replace(/[\u201C\u201D]/g,'"'),t=e.search(/[[{]/),i=Math.max(e.lastIndexOf("]"),e.lastIndexOf("}"));if(t>=0&&i>t)try{let r=JSON.parse(e.slice(t,i+1));return{from:r.from,items:Array.isArray(r)?r:Array.isArray(r.items)?r.items:[r]}}catch{}if(t>=0&&/"(do|title|items)"\s*:/.test(e))return{items:[],error:"It looks like JSON, but it is not complete."};let s=[];for(let r of String(n).split(/\r?\n/)){let o=r.match(/^\s*(?:[-*•]|\d+[.)])\s*(?:\[ ?\]\s*)?(.+)$/);if(!o)continue;let[a,...h]=o[1].split(/\s*\|\s*/),l={do:"plant",line:a};for(let c of h){let f=c.match(/^(tree|area|project|due|context|link|url|time|ref)\s*[:=]\s*(.+)$/i);f?l[{tree:"area",link:"url"}[f[1].toLowerCase()]||f[1].toLowerCase()]=f[2].trim():l.line+=` ${c}`}s.push(l)}return{items:s}}function Ma(n,{fileId:e,text:t,createdMs:i,today:s,from:r}){var _;let o=n.view(),{items:a,from:h,error:l}=Mg(t),c=oi(o),f=Kt(r||h,40)||"assistant",p=[],u=[],m=((_=o.inbox[e])==null?void 0:_.n)||0,b=0,g=()=>qs(i,b++,`zz-${ri(e).slice(0,8)}`);return a.slice(0,300).forEach((v,x)=>{var z,F,B,V,Q,$,ce;if(x<m)return;let S=Z=>u.push({i:x,why:Z,title:Kt((v==null?void 0:v.title)||(v==null?void 0:v.line),80)});if(!v||typeof v!="object")return S("It is not a request.");let E=v.do||"plant";if(!bg.includes(E))return S(`\u201C${Kt(String(E),30)}\u201D is not something an assistant may do.`);let T=n.view(),y={type:Kt(((z=v.source)==null?void 0:z.type)||v.type,20)||"assistant",by:f,from:Kt((F=v.source)==null?void 0:F.from,120),ref:Kt(((B=v.source)==null?void 0:B.ref)||v.ref,200),url:xg(((V=v.source)==null?void 0:V.url)||v.url)},w=ya(v.date)&&v.date.slice(0,10)<=Je(s)?v.date.slice(0,10):Je(s),I=y.ref?`r${ri(`${y.type}:${y.ref}`)}`:`i${ri(`${e}:${x}`)}`;if(E==="plant"||E==="project"){let Z=v.line?jr(v.line,s,o.token):{},ie=Kt(v.title)||Z.title;if(!ie)return S("It has no title.");let me=E==="project"?"project":"action";if(n.has(me,I))return S("It is already planted.");let be=Ei(T,v.area||Z.areaName),Oe=be?null:Ai(T,`${ie} ${v.project||""} ${y.from||""}`,c),ae=ac(T,v.project,be==null?void 0:be.id)||(Oe!=null&&Oe.sure&&Oe.project?T.project[Oe.project]:null),xe=(be==null?void 0:be.id)||(ae==null?void 0:ae.area)||(Oe==null?void 0:Oe.area)||null,Ce=!(be||ae||Oe!=null&&Oe.sure),Ge=ya(v.due)?v.due.slice(0,10):Z.due;if(me==="project")n.set("project",I,{title:ie,area:xe,gate:Ce||void 0,outcome:Kt(v.outcome,400),due:Ge,status:"open",made:Je(s),src:y,placedBy:be?f:"guess"},g());else{let Me=typeof v.context=="string"?Qs.find(He=>He.toLowerCase()===`@${v.context.replace("@","").toLowerCase()}`)||Kt(v.context.startsWith("@")?v.context:`@${v.context}`,24):Z.ctx||Ss(ie);n.set("action",I,{title:ie,area:xe,project:(ae==null?void 0:ae.id)||null,gate:Ce,ctx:Me||"@Computer",energy:["high","low"].includes(v.energy)?v.energy:Z.energy||Ts(ie)||void 0,due:Ge,cost:Object.keys(v.cost||{}).length?hc(v.cost,o.token):Z.cost||{},worth:hc(v.worth,o.token),note:Kt(v.note,600),done:!1,made:Je(s),src:y,placedBy:be||ae?f:"guess",whyHere:be||ae||Oe==null?void 0:Oe.why},g())}return p.push({verb:E,kind:me,id:I,title:ie,area:xe,gate:Ce})}let R=v.id&&(T.action[v.id]?["action",T.action[v.id]]:T.project[v.id]?["project",T.project[v.id]]:null);if(["complete","update","move"].includes(E)){if(!R)return S("No open item has that id.");let[Z,ie]=R,me={};if(E==="complete"){if(ie.done||ie.status==="done")return S("It was already finished.");Object.assign(me,Z==="action"?{done:!0,doneAt:w}:{status:"done",doneAt:w})}v.title&&E==="update"&&(me.title=Kt(v.title)),ya(v.due)&&(me.due=v.due.slice(0,10)),v.note&&(me.note=Kt(v.note,600));let be=Ei(T,v.area);be&&(me.area=be.id,me.gate=!1,me.placedBy=f,Z==="action"&&ie.project&&((Q=T.project[ie.project])==null?void 0:Q.area)!==be.id&&(me.project=null));let Oe=Z==="action"&&ac(T,v.project,(be==null?void 0:be.id)||void 0);return Oe&&(me.project=Oe.id,me.area=Oe.area,me.gate=!1,me.placedBy=f),Object.keys(me).length?(n.set(Z,ie.id,me,g()),p.push({verb:E,kind:Z,id:ie.id,title:ie.title,area:me.area||ie.area,gate:!1})):S("Nothing in it to change.")}if(E==="worship"){let Z=v.what==="prayer"?"prayer":v.what==="reading"?"reading":null;return Z?(n.set("worship",I,{date:w,what:Z,passage:Kt(v.passage,80),min:Number(v.minutes)||void 0,for:((ce=($=v.for||[]).map)==null?void 0:ce.call($,ie=>{var me;return(me=Ei(T,ie))==null?void 0:me.id}).filter(Boolean))||[],src:y},g()),p.push({verb:E,kind:"worship",id:I,title:Z==="prayer"?"Prayer":`Reading${v.passage?`: ${Kt(v.passage,80)}`:""}`})):S("Worship must be \u201Creading\u201D or \u201Cprayer\u201D.")}let k=Ei(T,v.area);if(!k)return S("It does not name one of your trees.");if(E==="tend")return n.set("tending",I,{date:w,area:k.id,cost:v.cost?hc(v.cost,o.token):{time:Number(v.minutes)||30},note:Kt(v.note,200),src:y},g()),p.push({verb:E,kind:"tending",id:I,title:Kt(v.note,80)||"Time given",area:k.id});if(E==="deed")return Vn[v.deed]?(n.set("deed",I,{date:w,area:k.id,deed:v.deed,note:Kt(v.note,200),src:y},g()),p.push({verb:E,kind:"deed",id:I,title:Vn[v.deed].label,area:k.id})):S("That is not a deed in the rules.");if(E==="trial")return n.set("trial",I,{date:w,area:k.id,weight:Math.max(1,Math.min(3,Math.round(Number(v.weight)||1))),note:Kt(v.note,200),src:y},g()),p.push({verb:E,kind:"trial",id:I,title:Kt(v.note,80)||"A trial",area:k.id})}),e&&!l&&n.set("inbox",e,{n:Math.max(m,a.length),at:Je(s),by:f},qs(i,b++,"zz")),{done:p,skipped:u,error:l,by:f}}var Sg,Tg=()=>Sg??=new Promise((n,e)=>{let t=indexedDB.open("kerem",1);t.onupgradeneeded=()=>t.result.createObjectStore("kv"),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)}),cc=async(n,e)=>{let t=await Tg();return new Promise((i,s)=>{let r=t.transaction("kv",n),o=e(r.objectStore("kv"));r.oncomplete=()=>i(o==null?void 0:o.result),r.onerror=r.onabort=()=>s(r.error)})},er={get:n=>cc("readonly",e=>e.get(n)),set:(n,e)=>cc("readwrite",t=>t.put(e,n)),clear:()=>cc("readwrite",n=>n.clear())};var Zr=()=>globalThis.KeremNative,mn=()=>!!Zr(),$d=()=>globalThis.KEREM_CONFIG||{},Sa="https://www.googleapis.com/auth/",tr={drive:{scope:`${Sa}drive.file`,name:"Keep the garden in Google Drive",about:"A folder called Kerem holds your garden. The app can see only the files it makes there.",need:!0},inbox:{scope:`${Sa}drive.readonly`,name:"Let an assistant plant things",about:"Duet, or any assistant that can write to your Drive, leaves a file there and the app picks it up. Google can only grant this as permission to read your Drive; the app looks for titles beginning \u201Ckerem-inbox\u201D and opens nothing else."},calendar:{scope:`${Sa}calendar.events`,name:"Google Calendar",about:"Shows your appointments, counts the time as given to a tree, and puts your blocks of time on the calendar."},tasks:{scope:`${Sa}tasks`,name:"Google Tasks",about:"Brings your tasks in, sorted onto trees, and ticks them off in both places."}},Rn={get:n=>{try{return localStorage.getItem(`kerem.${n}`)}catch{return null}},set:(n,e)=>{try{e===null?localStorage.removeItem(`kerem.${n}`):localStorage.setItem(`kerem.${n}`,e)}catch{}}};var Ta=n=>Object.keys(tr).filter(e=>tr[e].need||n.includes(e)).map(e=>tr[e].scope).sort(),dc=()=>mn()||!!$d().clientId,Ci=class extends Error{constructor(e,t="",i=0){super(`${e} ${t}`.trim()),this.code=e,this.detail=t,this.status=i}},Eg=()=>location.origin+location.pathname.replace(/index\.html$/,"");function fc(n,{hint:e,quiet:t}={}){let i=[...crypto.getRandomValues(new Uint8Array(16))].map(r=>r.toString(16).padStart(2,"0")).join("");Rn.set("state",i),Rn.set("asked",n.join(" "));let s=new URLSearchParams({client_id:$d().clientId,redirect_uri:Eg(),response_type:"token",scope:n.join(" "),state:i,include_granted_scopes:"false"});t&&s.set("prompt","none"),e&&s.set("login_hint",e),location.assign(`https://accounts.google.com/o/oauth2/v2/auth?${s}`)}function Yd(){if(mn()||!/[#&]state=/.test(location.hash))return"";let n=new URLSearchParams(location.hash.slice(1));history.replaceState(null,"",location.pathname+location.search);let e=Rn.get("state");return Rn.set("state",null),!e||n.get("state")!==e?"":n.get("access_token")?(n.get("scope")||"").includes("drive.file")?(Rn.set("token",n.get("access_token")),Rn.set("granted",n.get("scope")),Rn.set("until",String(Date.now()+(Number(n.get("expires_in")||3600)-90)*1e3)),"ok"):"no-drive":n.get("error")||"cancelled"}var Kr=()=>mn()||!!Rn.get("token")&&Number(Rn.get("until"))>Date.now(),qd=n=>mn()||(Rn.get("granted")||"").split(" ").includes(tr[n].scope),uc=new Map,Ag=1;globalThis.__keremReply=(n,e,t)=>{let i=uc.get(n);i&&(uc.delete(n),e==="ok"?i.ok(t):i.no(new Ci(e,t)))};var jd=n=>new Promise((e,t)=>{let i=`c${Ag++}`;uc.set(i,{ok:e,no:t}),n(i)}),Zd=()=>jd(n=>Zr().pickAccount(n)),qi=null;async function Kd(n,e=!1){if(mn()){let t=n.join(" ");if((qi==null?void 0:qi.key)===t&&qi.until>Date.now())return qi.t;let i=await jd(s=>Zr().getToken(s,t,e));return qi={key:t,t:i,until:Date.now()+5*6e4},i}if(!Kr())throw new Ci("consent");return Rn.get("token")}var Jd=n=>Kd(n,!0);function Cg(n){mn()?(Zr().dropToken(n),qi=null):Rn.set("token",null)}function Qd(){mn()&&Zr().signOut();for(let n of["token","until","granted","asked","state"])Rn.set(n,null);qi=null}function ef(n){return async function(t,{method:i="GET",json:s,body:r,type:o,raw:a}={}){let h=t.startsWith("http")?t:`https://www.googleapis.com/${t}`;for(let l=0;;l++){let c=await Kd(n),f;try{f=await fetch(h,{method:i,headers:{Authorization:`Bearer ${c}`,...s?{"Content-Type":"application/json"}:o?{"Content-Type":o}:{}},body:s?JSON.stringify(s):r})}catch{throw new Ci("offline")}if(f.ok)return a?f.text():f.status===204?null:f.json();let p=await f.text().catch(()=>"");if(f.status===401){if(Cg(c),l===0&&mn())continue;throw new Ci("consent")}let u=(p.match(/"reason"\s*:\s*"(\w+)"/)||[])[1]||"";if((f.status===429||f.status>=500||/rateLimit/i.test(u))&&l<3){await new Promise(m=>setTimeout(m,700*2**l+Math.random()*400));continue}throw f.status===403&&/accessNotConfigured|SERVICE_DISABLED/i.test(p)?new Ci("api-off",h.split("/")[3],403):f.status===403&&/insufficient/i.test(p)?new Ci("scope","",403):new Ci(f.status===404?"missing":"refused",`${f.status} ${u}`,f.status)}}}var ji=n=>Math.round(n),Ig=n=>n>0?`+${n}`:n<0?`\u2212${-n}`:"level";function Pg(n,e){let t=Math.abs(n.amount),i=`${n.amount>0?"+":"\u2212"}${t<10?t.toFixed(1):ji(t)} ${n.stat}`;return`${n.text} (${i}, ${n.order===1?"first order":"second order"}, Prov ${n.verse})`}function Jr(n,e=n.today){let t=n.spring(e),i=[`The spring is ${Ms(t)}.`],s=n.areas.map((a,h)=>({a,x:n.at(e,h)})),r=s.filter(({x:a})=>a.vigor<36||a.thorns>32||a.rot>18).sort((a,h)=>h.x.thorns+h.x.rot-h.x.vigor-(a.x.thorns+a.x.rot-a.x.vigor)),o=s.filter(({x:a})=>a.vigor>62&&a.thorns<32).sort((a,h)=>h.x.vigor-a.x.vigor);if(r.length){let a=r.slice(0,2).map(l=>`${l.a.name} is ${Ti(l.x)}`),h=r.length-2;i.push(`${h>0?`${a.join(", ")}, and ${h===1?`${r[2].a.name} is struggling`:`${h} others are struggling`}`:a.join(" and ")}.`)}return o.length&&i.push(`${o[0].a.name} is ${Ti(o[0].x)}.`),!r.length&&!o.length&&i.push("Every tree is holding."),i.join(" ")}var Dg=n=>n.private;function Ea(n,{today:e,now:t=new Date}){let i=Zs(n,{today:e,ahead:30}),s=i.areas,r=[],o=m=>{var b;return((b=n.area[m])==null?void 0:b.name)||"unsorted"},a=new Set(Object.values(n.deed).filter(Dg).map(m=>m.deed)),h=Object.values(n.action),l=h.filter(m=>!m.done),c=m=>m.due?` | due ${m.due} (${jn(mt(m.due),e)})`:"",f=m=>Object.entries(m||{}).filter(([,b])=>b>0).map(([b,g])=>{var _,v,x;return b==="time"?`${g} min`:`${((_=n.token[b])==null?void 0:_.unit)==="$"?"$":""}${g}${((v=n.token[b])==null?void 0:v.unit)==="$"?"":` ${((x=n.token[b])==null?void 0:x.unit)||b}`}`}).join(" + ");r.push("# Kerem: the garden, in words","",`Written by the Kerem app on ${_a(e)}, ${Je(e)}. This file is replaced on every sync, so changes typed into it are lost. To change the garden, use \u201CHow to write back\u201D below.`,""),r.push("## At a glance","",Jr(i),"",`Spring (Bible reading and prayer): ${ji(i.spring(e))} of 100, ${Ms(i.spring(e))}. It multiplies all growth. Below ${ye.spring.rotBelow} every tree begins to rot.`,""),r.push("| Tree | id | Condition | Vigor | Thorns | Rot | Vigor in 30 days if habits hold | Given this week / portion |","|---|---|---|---|---|---|---|---|"),s.forEach((m,b)=>{let g=i.at(e,b),_=i.at(e+30,b);r.push(`| ${m.name} | ${m.id} | ${Ti(g)} | ${ji(g.vigor)} | ${ji(g.thorns)} | ${ji(g.rot)} | ${ji(_.vigor)} (${Ig(ji(_.vigor)-ji(g.vigor))}) | ${(g.tended*m.hours).toFixed(1)} h / ${m.hours} h |`)}),r.push("","## Why each tree stands as it does (last two weeks)","");for(let m of s){let b=xa(i,m.id),g=b.filter(_=>!(_.key.startsWith("deed:")&&a.has(_.key.slice(5)))).slice(0,4);r.push(`- **${m.name}:** ${g.length?g.map(_=>Pg(_)).join("; "):"nothing notable"}${g.length<b.length&&b.some(_=>_.key.startsWith("deed:")&&a.has(_.key.slice(5)))?"; and something kept private":""}`)}r.push("","## Open work","");for(let m of s){let b=Object.values(n.project).filter(v=>v.area===m.id&&v.status!=="done"),g=l.filter(v=>v.area===m.id&&!v.gate&&!(v.project&&n.project[v.project]));if(!b.length&&!g.length)continue;r.push(`### ${m.name}`,"");let _=(v,x="")=>r.push(`${x}- ${v.title} [id ${v.id}] ${v.ctx||""}${v.energy?`, ${v.energy} energy`:""}${f(v.cost)?`, ${f(v.cost)}`:""}${c(v)}${v.repeat?` | every ${v.repeat}`:""}`);for(let v of b){r.push(`- **${v.title}** [project id ${v.id}]${v.outcome?`: done when ${v.outcome}`:""}${c(v)}${Ks(v,[...h,...Object.values(n.tending)],e)<.4?" | no progress lately":""}`);let x=l.filter(S=>S.project===v.id&&!S.gate);x.forEach(S=>_(S,"  ")),x.length||r.push("  - (no next action yet)")}g.forEach(v=>_(v)),r.push("")}let p=l.filter(m=>m.gate);r.push("## Waiting at the gate (not sorted yet)",""),p.length?p.forEach(m=>{var b;return r.push(`- ${m.title} [id ${m.id}]${m.area?`, perhaps ${o(m.area)}`:""}${(b=m.src)!=null&&b.type?`, from ${m.src.type}`:""}`)}):r.push("Nothing.");let u=[...Object.values(n.event),...Object.values(n.block)].filter(m=>m.start&&mt(m.start)>=e&&mt(m.start)<e+7).sort((m,b)=>m.start<b.start?-1:1);return r.push("","## The next seven days",""),u.length?u.forEach(m=>r.push(`- ${m.start.slice(0,16).replace("T"," ")} ${m.ctx?`block for ${m.ctx}`:m.title}${m.area?` (${o(m.area)})`:""}`)):r.push("No appointments known."),r.push("",...Lg(n,s)),r.join(`
`)}function Lg(n,e){var s,r;let t=Object.values(n.token),i=["## How to write back",""];return i.push("Create a **new** file in Google Drive whose title starts with `kerem-inbox`, for example `kerem-inbox 2027-01-04 0730`. Put JSON in it. A Google Doc or a text file both work, in any folder. The app reads each file once, the next time it syncs. Do not edit the app\u2019s own files.",""),i.push("```json",JSON.stringify({from:"duet",items:[{do:"plant",title:"Reply to Mr. Hall about the deacons\u2019 meeting",area:((s=e.find(o=>o.domain==="church"))==null?void 0:s.name)||((r=e[0])==null?void 0:r.name),project:"optional project name or id",context:"@Computer",energy:"low",due:"2027-01-06",cost:{time:15},source:{type:"email",from:"Mr. Hall",ref:"the message id",url:"https://mail.google.com/mail/u/0/#all/\u2026"}},{do:"complete",id:"an id from this file"},{do:"move",id:"an id from this file",area:"another tree"}]},null,1),"```",""),i.push("What you may do:","","- `plant`: a next action. `title` is required. Leave out `area` if you are not sure, and the app will sort it or hold it at the gate.","- `project`: a new outcome with a finish line. Takes `title`, `area`, `outcome` (what \u201Cdone\u201D looks like) and `due`.","- `complete`, `move`, `update`: change something that is already here, by `id`. `update` takes `title`, `due`, `note`.","- `tend`: time given to a tree that was not on a list: `area`, `minutes`, `note`.","- `worship` (`what`: `reading` or `prayer`, `passage`, `minutes`), `deed` (`area`, `deed`), `trial` (`area`, `weight` 1 to 3, `note`): only when the gardener himself has told you so. Never infer these from email or calendar.",""),i.push("How to sort:","","- One email or task makes at most one seed, and only if it calls for something to be done. Skip receipts, newsletters and notices.","- Write the title as the next physical action, starting with a verb: \u201CCall the dentist to move the cleaning\u201D.","- Always fill in `source.ref` with the message, event or task id. The app uses it to avoid planting the same thing twice.","- Put a link in `source.url`, and keep the contents of private emails out of the file.",`- Trees: ${e.map(o=>{var a;return`${o.name} (${(((a=ye.domains[o.domain])==null?void 0:a.words)||[]).slice(0,6).join(", ")||"your own"})`}).join("; ")}.`,`- Contexts: ${Qs.join(", ")}. Energy: high or low.`,`- Tokens of value for \`cost\` and \`worth\`: ${t.map(o=>`\`${o.id}\` (${o.name}, in ${o.unit}${o.perHour?`, ${o.perHour} to the hour`:", beyond price"})`).join("; ")}.`),i}function tf(n,{today:e}){let t=Zs(n,{today:e,ahead:30});return{kerem:1,date:Je(e),spring:+t.spring(e).toFixed(1),trees:t.areas.map((i,s)=>{let r=t.at(e,s);return{id:i.id,name:i.name,domain:i.domain,hoursPerWeek:i.hours,condition:Ti(r),...Object.fromEntries(Object.entries(r).map(([o,a])=>[o,+a.toFixed(2)]))}}),roots:Yr(n).map(({from:i,to:s,weight:r,after:o})=>({from:i,to:s,weight:r,after:o})),projects:Object.values(n.project),actions:Object.values(n.action).filter(i=>!i.done||i.doneAt&&mt(i.doneAt)>e-30),tokens:Object.values(n.token)}}var Qr="drive/v3/files",Aa="https://www.googleapis.com/upload/drive/v3/files",pc="application/vnd.google-apps.folder",nf="application/vnd.google-apps.document",sf=n=>encodeURIComponent(n);async function rf(n,e,t="id,name,modifiedTime,createdTime,mimeType,md5Checksum,appProperties"){let i=[],s="";do{let r=await n(`${Qr}?q=${sf(e)}&fields=${sf(`nextPageToken,files(${t})`)}&pageSize=200&orderBy=createdTime${s?`&pageToken=${s}`:""}`);i.push(...r.files||[]),s=r.nextPageToken}while(s);return i}function of(n,e,t){let i=`kerem${Math.random().toString(36).slice(2)}`;return{type:`multipart/related; boundary=${i}`,body:`--${i}\r
Content-Type: application/json; charset=UTF-8\r
\r
${JSON.stringify(n)}\r
--${i}\r
Content-Type: ${t}; charset=UTF-8\r
\r
${e}\r
--${i}--`}}async function af({call:n,ledger:e,meta:t,device:i,today:s,inbox:r}){var f,p;let o={merged:0,planted:[],skipped:[],problems:[]},a=await rf(n,"appProperties has { key='kerem' and value='1' } and trashed=false"),h=a.find(u=>u.mimeType===pc);h||(h=await n(Qr,{method:"POST",json:{name:"Kerem",mimeType:pc,appProperties:{kerem:"1",part:"folder"}}}),t.seen={},t.sent=null,t.doc=null,t.state=null),t.folder=h.id,t.seen??={};for(let u of a.filter(m=>{var b;return((b=m.appProperties)==null?void 0:b.part)==="ledger"}))if(!(u.appProperties.device===i&&e.rev>0&&((f=t.sent)==null?void 0:f.file)===u.id)&&t.seen[u.id]!==u.md5Checksum)try{let m=JSON.parse(await n(`${Qr}/${u.id}?alt=media`,{raw:!0}));if(m.v>1){o.problems.push("newer");continue}o.merged+=e.merge(m.data),t.seen[u.id]=u.md5Checksum}catch(m){if(m.code&&m.code!=="missing")throw m;o.problems.push(`unreadable:${u.name}`)}if(r){let u=new Date((t.inboxAt||Date.now()-2592e6)-216e5).toISOString().slice(0,19),m=(await rf(n,`name contains 'kerem' and modifiedTime > '${u}' and trashed=false and mimeType != '${pc}'`,"id,name,createdTime,modifiedTime,mimeType,size,ownedByMe")).filter(b=>/^kerem[-_ ]?inbox/i.test(b.name)&&b.ownedByMe!==!1&&Number(b.size||0)<2e6);for(let b of m){if(((p=t.inboxSeen)==null?void 0:p[b.id])===b.modifiedTime)continue;let g=b.mimeType===nf?await n(`${Qr}/${b.id}/export?mimeType=text/plain`,{raw:!0}):await n(`${Qr}/${b.id}?alt=media`,{raw:!0}),_=Ma(e,{fileId:b.id,text:g,createdMs:Date.parse(b.createdTime),today:s});_.error&&Date.now()-Date.parse(b.modifiedTime)<10*6e4||(_.error&&o.problems.push(`inbox:${b.name}`),o.planted.push(..._.done),o.skipped.push(..._.skipped),(t.inboxSeen??={})[b.id]=b.modifiedTime)}t.inboxAt=Date.now()}return{note:o,async finish(){await l(),await c()}};async function l(){var _,v,x;let u=JSON.stringify(e.snapshot()),m=ri(u);if(((_=t.sent)==null?void 0:_.h)===m)return;let b=((v=t.sent)==null?void 0:v.file)||((x=a.find(S=>{var E;return((E=S.appProperties)==null?void 0:E.part)==="ledger"&&S.appProperties.device===i}))==null?void 0:x.id);if(b)try{await n(`${Aa}/${b}?uploadType=media`,{method:"PATCH",body:u,type:"application/json"}),t.sent={h:m,file:b};return}catch(S){if(S.code!=="missing")throw S}let g=await n(`${Aa}?uploadType=multipart&fields=id`,{method:"POST",...of({name:`garden-${i}.json`,parents:[h.id],mimeType:"application/json",appProperties:{kerem:"1",part:"ledger",device:i}},u,"application/json")});t.sent={h:m,file:g.id}}async function c(){let u=e.view();if(!Object.keys(u.area).length)return;let m=async(b,g,_,v,x,S)=>{var I;let E=ri(v),T=t[b];if((T==null?void 0:T.h)===E||T&&Date.now()-T.at<9e4)return;let y=(T==null?void 0:T.id)||((I=a.find(R=>{var k;return((k=R.appProperties)==null?void 0:k.part)===g}))==null?void 0:I.id);if(y)try{await n(`${Aa}/${y}?uploadType=media`,{method:"PATCH",body:v,type:`${x}; charset=UTF-8`}),t[b]={h:E,id:y,at:Date.now()};return}catch(R){if(R.code!=="missing")throw R}let w=await n(`${Aa}?uploadType=multipart&fields=id`,{method:"POST",...of({name:_,parents:[h.id],mimeType:S,appProperties:{kerem:"1",part:g}},v,x)});t[b]={h:E,id:w.id,at:Date.now()}};await m("doc","digest","Kerem garden (for your assistant)",Ea(u,{today:s}),"text/markdown",nf),await m("state","state","kerem-state.json",JSON.stringify(tf(u,{today:s}),null,1),"application/json","application/json")}}var mc="https://www.googleapis.com/calendar/v3/calendars/primary/events",nr="https://tasks.googleapis.com/tasks/v1";async function lf({call:n,ledger:e,today:t}){var u,m,b,g,_,v,x,S,E,T,y;let i=new Date(Date.now()-6912e5),s=new Date(Date.now()+15*864e5),r=[],o="";do{let w=await n(`${mc}?singleEvents=true&orderBy=startTime&maxResults=250&timeMin=${encodeURIComponent(i.toISOString())}&timeMax=${encodeURIComponent(s.toISOString())}${o?`&pageToken=${o}`:""}`);r.push(...w.items||[]),o=w.nextPageToken}while(o);let a=e.view(),h=oi(a),l=new Set,c=new Set,f=0;for(let w of r){let I=(m=(u=w.extendedProperties)==null?void 0:u.private)==null?void 0:m.kerem;if(I){c.add(I);let V=a.block[I];V&&((b=w.start)!=null&&b.dateTime)&&(Date.parse(V.start)!==Date.parse(w.start.dateTime)||Date.parse(V.end)!==Date.parse(w.end.dateTime))&&e.set("block",I,{start:w.start.dateTime,end:w.end.dateTime});continue}if(w.status==="cancelled"||(g=w.attendees)!=null&&g.some(V=>V.self&&V.responseStatus==="declined"))continue;let R=`gc${ri(w.id)}`,k=!((_=w.start)!=null&&_.dateTime),z={title:(w.summary||"Busy").slice(0,200),start:((v=w.start)==null?void 0:v.dateTime)||((x=w.start)==null?void 0:x.date),end:((S=w.end)==null?void 0:S.dateTime)||((E=w.end)==null?void 0:E.date),allDay:k,url:w.htmlLink};if(!z.start)continue;l.add(R);let F=a.event[R],B={};for(let V in z)(!F||F[V]!==z[V])&&(B[V]=z[V]);if(!F&&!e.has("event",R)){let V=Ai(a,z.title,h);V.sure&&Object.assign(B,{area:V.area,placedBy:"guess"}),f++}Object.keys(B).length&&e.set("event",R,B)}for(let w of Object.values(a.event))!l.has(w.id)&&w.id.startsWith("gc")&&Date.parse(w.start)>+i+864e5&&Date.parse(w.start)<+s-864e5&&e.set("event",w.id,{deleted:!0});for(let w of Object.values(a.block))w.g&&!c.has(w.id)&&Date.parse(w.start)>+i+864e5&&Date.parse(w.start)<+s-864e5&&e.set("block",w.id,{deleted:!0});let p=Intl.DateTimeFormat().resolvedOptions().timeZone;for(let w of Object.values(e.view().block))if(!w.g&&Date.parse(w.end)>Date.now()){let I=await n(mc,{method:"POST",json:{summary:gc(w,a),start:{dateTime:new Date(w.start).toISOString(),timeZone:p},end:{dateTime:new Date(w.end).toISOString(),timeZone:p},extendedProperties:{private:{kerem:w.id}}}});e.set("block",w.id,{g:I.id})}for(let w in e.data)if(w.startsWith("block/")){let I=e.data[w];if((T=I.deleted)!=null&&T[0]&&((y=I.g)!=null&&y[0])&&!I.gone){try{await n(`${mc}/${I.g[0]}`,{method:"DELETE"})}catch(R){if(R.status!==404&&R.status!==410)throw R}e.set("block",w.slice(6),{gone:!0})}}return f}var gc=(n,e)=>n.area&&e.area[n.area]?`${e.area[n.area].name}${n.ctx?` ${n.ctx}`:""}`:`${(n.ctx||"Work").replace("@","")} block`;async function hf({call:n,ledger:e,device:t,today:i,push:s}){var f,p;let r=(await n(`${nr}/users/@me/lists?maxResults=100`)).items||[],o=new Map,a=0;for(let u of r){let m="";do{let b=await n(`${nr}/lists/${u.id}/tasks?maxResults=100&showCompleted=true&showHidden=true&completedMin=${encodeURIComponent(new Date(Date.now()-2592e6).toISOString())}${m?`&pageToken=${m}`:""}`);for(let g of b.items||[])o.set(g.id,{...g,list:u});m=b.nextPageToken}while(m)}let h=e.view(),l=oi(h),c=new Map(Object.values(h.action).filter(u=>{var m;return(m=u.g)==null?void 0:m.task}).map(u=>[u.g.task,u]));for(let u of o.values()){let m=`gt${ri(u.id)}`,b=c.get(u.id),g=u.due?u.due.slice(0,10):null,_=u.status==="completed",v={list:u.list.id,task:u.id,title:u.title||"",due:g,done:_};if(!b){if(e.has("action",m)||!((f=u.title)!=null&&f.trim())||u.deleted||_&&mt(u.completed||u.updated)<i-7)continue;let T=/^(my tasks|kerem)$/i.test(u.list.title)?null:Ei(h,u.list.title),y=T?{area:T.id,sure:!0}:Ai(h,u.title,l);e.set("action",m,{title:u.title.slice(0,240),area:y.area,project:y.sure&&y.project||null,gate:!y.sure&&!_,ctx:Ss(u.title)||"@Computer",energy:Ts(u.title)||void 0,due:g||void 0,cost:{},note:(p=u.notes)==null?void 0:p.slice(0,600),done:_,doneAt:_?Si(new Date(u.completed||u.updated)):void 0,made:Je(i),g:v,src:{type:"Google Tasks",url:u.webViewLink},placedBy:T?"list":"guess",whyHere:y.why}),a++;continue}let x=b.g,S={},E={};for(let[T,y,w,I,R]of[["title",b.title,v.title,k=>{S.title=k},k=>{E.title=k}],["due",b.due||null,g,k=>{S.due=k||null},k=>{E.due=k?`${k}T00:00:00.000Z`:null}],["done",!!b.done,_,k=>{S.done=k,S.doneAt=k?Si(new Date(u.completed||u.updated)):null},k=>{E.status=k?"completed":"needsAction",k||(E.completed=null)}]])y!==w&&(w!==x[T]?I(w):R(y));Object.keys(E).length&&(await n(`${nr}/lists/${u.list.id}/tasks/${u.id}`,{method:"PATCH",json:E}),Object.assign(v,{title:b.title,due:b.due||null,done:!!b.done})),(Object.keys(S).length||JSON.stringify(v)!==JSON.stringify(x))&&e.set("action",b.id,{...S,g:v})}if(s){let u=Object.values(e.view().action).filter(b=>!b.g&&!b.done&&!b.gate&&b.dev===t),m=r.find(b=>b.title==="Kerem");u.length&&!m&&(m=await n(`${nr}/users/@me/lists`,{method:"POST",json:{title:"Kerem"}}));for(let b of u.slice(0,50)){let g=await n(`${nr}/lists/${m.id}/tasks`,{method:"POST",json:{title:b.title,notes:b.note||void 0,due:b.due?`${b.due}T00:00:00.000Z`:void 0}});e.set("action",b.id,{g:{list:m.id,task:g.id,title:b.title,due:b.due||null,done:!1}})}}for(let u of c.values())if(!o.has(u.g.task)&&!u.done&&r.some(m=>m.id===u.g.list)){let m=!1;try{m=!!(await n(`${nr}/lists/${u.g.list}/tasks/${u.g.task}`)).deleted}catch(b){if(b.status===404)m=!0;else throw b}m&&e.set("action",u.id,{deleted:!0})}return a}var N={ledger:null,meta:{},db:null,sim:null,today:0,ready:!1,sample:!1,sync:{state:"off",at:0,error:"",detail:""},scenario:null,pulse:[],toast:null,rev:0},vc=new Set,ff=n=>(vc.add(n),()=>vc.delete(n)),Pn=()=>{N.rev++;for(let n of vc)n()},Ca=null,cf=null,yc=null;function to(){N.today=mt(Si()),N.db=N.ledger.view(),N.sim=Zs(N.db,{today:N.today,ahead:60}),N.whatIf=N.scenario?Zs(N.db,{today:N.today,ahead:60,scenario:N.scenario}):null}function Zi(){to(),Pn()}function Ra(){N.sample||(clearTimeout(Ca),Ca=setTimeout(Ri,250))}async function Ri(){N.sample||!N.ledger||(clearTimeout(Ca),Ca=null,await er.set("ledger",N.ledger.snapshot()),await er.set("meta",N.meta))}async function pf(){N.meta=await er.get("meta").catch(()=>null)||{},N.meta.device??=`${mn()?"phone":"web"}-${on().slice(-6)}`,N.meta.on??=["inbox","calendar","tasks"];let n=await er.get("ledger").catch(()=>null);N.ledger=new Yi(N.meta.device,(n==null?void 0:n.data)||{});let e=Yd();if(e==="ok"?N.meta.google=!0:e==="no-drive"?gn("Google Drive was not ticked, so the garden stays on this device for now."):e&&e!=="interaction_required"&&e!=="login_required"&&gn("Google sign-in did not finish. You can try again in Settings."),new URLSearchParams(location.search).has("sample")&&(N.ledger=sc(mt(Si())),N.sample=!0),to(),N.ready=!0,await Ri(),Pn(),setInterval(()=>{mt(Si())!==N.today&&Zi()},3e4),document.addEventListener("visibilitychange",()=>{document.hidden?Ri():(mt(Si())!==N.today&&Zi(),df(),Date.now()-N.sync.at>6e4&&ai())}),addEventListener("online",()=>ai()),addEventListener("pagehide",Ri),setInterval(()=>{document.hidden||ai()},5*6e4),df(),N.meta.google&&!Kr()&&!N.sample&&navigator.onLine&&!sessionStorage.getItem("kerem.quiet")&&!e){sessionStorage.setItem("kerem.quiet","1"),await Ri(),fc(Ta(N.meta.on),{quiet:!0,hint:N.meta.email});return}ai()}var uf=null;function Ut(n,{message:e,pulse:t,undo:i=!0}={}){let s=n.map(([o,a,h])=>{let l=N.ledger.data[`${o}/${a}`];return[o,a,l?Object.fromEntries(Object.keys(h).map(c=>[c,l[c]?l[c][0]:null])):{deleted:!0}]});for(let[o,a,h]of n)N.ledger.set(o,a,h);let r=N.sim;return to(),Ra(),Ia(),uf=i?s:null,e&&gn(e,i?()=>{for(let[o,a,h]of s)N.ledger.set(o,a,h.deleted?h:{...h,deleted:h.deleted??null});uf=null,Zi(),Ra(),Ia()}:null),N.pulse=t?t.flatMap(o=>N.sim.roots.filter(a=>a.from===o)):[],Pn(),r}function gn(n,e=null){let t={text:n,undo:e,id:on()};N.toast=t,Pn(),setTimeout(()=>{N.toast===t&&(N.toast=null,Pn())},e?7e3:5e3)}var In=()=>Je(N.today),Dn={area:n=>{var t;let e=on();return Ut([["area",e,{made:In(),order:Object.keys(N.db.area).length,hours:((t=ye.domains[n.domain])==null?void 0:t.hours)||2,...n}]],{message:`Planted ${n.name}`}),e},project:n=>{let e=on();return Ut([["project",e,{status:"open",made:In(),placedBy:"you",...n}]],{message:"Added a bough"}),e},action:(n,e)=>{let t=on();return Ut([["action",t,{done:!1,made:In(),placedBy:"you",dev:N.meta.device,cost:{},...n}]],{message:e||"Sown"}),t},worship:(n,e={})=>{let t=`${n}${In()}-${on().slice(-4)}`;Ut([["worship",t,{date:In(),what:n,...e}]],{message:n==="prayer"?"Prayer. The spring rises.":"Reading. The spring rises.",pulse:e.for||[]})},deed:(n,e,t={})=>{let i=Vn[n];Ut([["deed",on(),{deed:n,area:e,date:In(),private:i.kind==="ill",...t}]],{message:`${i.label}: recorded`,pulse:[e]})},trial:(n,e,t)=>Ut([["trial",on(),{area:n,weight:e,note:t,date:In()}]],{message:"Recorded as a trial, not a fault",pulse:[n]}),mercy:(n,e={})=>Ut([["mercy",on(),{area:n||"all",date:In(),...e}]],{message:"Whoever confesses and renounces finds mercy"}),tending:(n,e,t={})=>Ut([["tending",on(),{area:n,cost:e,date:In(),...t}]],{message:`Time given to ${N.db.area[n].name}`,pulse:[n]}),block:n=>Ut([["block",on(),n]],{message:"Time set aside"})};function mf(n,e=!0){let t=[["action",n.id,{done:e,doneAt:e?In():null}]];if(e&&n.repeat){let{id:i,g:s,done:r,doneAt:o,...a}=n;t.push(["action",`${n.id.split("~")[0]}~${lc(n.due,n.repeat,N.today)}`,{...a,due:lc(n.due,n.repeat,N.today),done:!1,made:In(),g:null,dev:N.meta.device}])}Ut(t,{message:e?`Done: ${n.title}`:"Back on the list",pulse:e&&n.area?[n.area]:null})}var gf=n=>Ut([["project",n.id,{status:"done",doneAt:In()}]],{message:`A longing fulfilled: ${n.title}`,pulse:[n.area]}),Ii=(n,e,t,i="Saved")=>Ut([[n,e,t]],{message:i}),Ki=(n,e,t="Removed")=>Ut([[n,e,{deleted:!0}]],{message:t}),wc=(n,e,t=null)=>Ut([["action",n.id,{area:e,project:t,gate:!1,placedBy:"you"}]],{message:`Planted under ${N.db.area[e].name}`,pulse:[e]});function yf(n){let e=[["setting","main",{restDay:0}]];for(let t in qr)e.push(["token",t,qr[t]]);n.forEach((t,i)=>e.push(["area",t.id||t.domain,{name:t.name,domain:t.domain,hours:t.hours,order:i,made:In()}])),Ut(e,{undo:!1})}function ir(n){n&&!N.sample?(yc=N.ledger,N.ledger=sc(mt(Si())),N.sample=!0):!n&&N.sample&&(N.ledger=yc||new Yi(N.meta.device),yc=null,N.sample=!1),N.scenario=null,Zi(),n||ai()}function bc(n){N.scenario=n,Zi()}function _f(n){let e=Ma(N.ledger,{fileId:`paste-${on()}`,text:n,createdMs:Date.now(),today:N.today,from:"you"});return Zi(),Ra(),Ia(),e}function xc(){return JSON.stringify(N.ledger.snapshot(),null,1)}function vf(n){let e=JSON.parse(n);if(!e||typeof e.data!="object")throw new Error("not a garden");let t=N.ledger.merge(e.data);return Zi(),Ra(),Ia(),t}function df(){var e,t;let n=(t=(e=globalThis.KeremNative)==null?void 0:e.takeShared)==null?void 0:t.call(e);n&&(N.shared=n,Pn())}var wf=()=>{N.shared=null,Pn()};async function Mc(n){N.meta.on=n;let e=Ta(n);if(mn()){try{let t=await Zd();N.meta.email=t,await Jd(e),N.meta.google=!0,N.meta.nativeScopes=e,await Ri(),Pn(),ai(!0)}catch(t){t.code!=="cancelled"&&(N.sync={...N.sync,state:"error",error:t.code,detail:t.detail},Pn())}return}await Ri(),fc(e,{hint:N.meta.email})}async function bf(){await eo;let n=!mn()&&N.sync.state==="ok"&&N.meta.sentRev===N.ledger.rev;return Qd(),n?(await er.clear(),N.ledger=new Yi(N.meta.device),N.meta={device:N.meta.device,on:N.meta.on}):N.meta={device:N.meta.device,on:N.meta.on},N.sync={state:"off",at:0,error:"",detail:""},Zi(),await Ri(),n}function Ia(){clearTimeout(cf),cf=setTimeout(()=>ai(),4e3)}var eo=null,_c=!1;function ai(n=!1){if(!(!N.meta.google||N.sample||!N.ready))return eo?(n&&(_c=!0),eo):eo=Ng(n).finally(()=>{if(eo=null,_c)return _c=!1,ai(!0)})}async function Ng(n){var a;if(!navigator.onLine){N.sync={...N.sync,state:"offline"},Pn();return}N.sync={...N.sync,state:"busy",error:""},n&&Pn();let e=Ta(N.meta.on),t=ef(e),i=h=>N.meta.on.includes(h)&&qd(h),s=N.ledger.rev,r=[],o=0;try{let h=await af({call:t,ledger:N.ledger,meta:N.meta,device:N.meta.device,today:N.today,inbox:i("inbox")});if(i("calendar"))try{o+=await lf({call:t,ledger:N.ledger,today:N.today})}catch(c){if(["consent","offline"].includes(c.code))throw c;r.push(["calendar",c])}if(i("tasks"))try{o+=await hf({call:t,ledger:N.ledger,device:N.meta.device,today:N.today,push:N.meta.push!==!1})}catch(c){if(["consent","offline"].includes(c.code))throw c;r.push(["tasks",c])}await h.finish(),N.meta.sentRev=N.ledger.rev,N.sync={state:r.length?"part":"ok",at:Date.now(),error:((a=r[0])==null?void 0:a[1].code)||"",detail:r.map(([c])=>c).join(" and "),problems:h.note.problems};let l=h.note.planted.length+o;N.ledger.rev!==s&&to(),Pn(),l&&gn(l===1?"One new seed arrived":`${l} new seeds arrived`)}catch(h){N.sync={...N.sync,state:h.code==="offline"?"offline":"error",error:h.code||"failed",detail:h.detail||h.message},h.code||console.error(h),N.ledger.rev!==s&&to(),Pn()}await Ri()}var ls={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},sp=0,su=1,rp=2;var zo=1,op=2,Pr=3,cs=0,nn=1,Gt=2,ks=0,Dr=1,ru=2,ou=3,au=4,ap=5;var Fs=100,lp=101,hp=102,cp=103,up=104,dp=200,fp=201,pp=202,mp=203,lu=204,hu=205,gp=206,yp=207,_p=208,vp=209,wp=210,bp=211,xp=212,Mp=213,Sp=214,al=0,ll=1,hl=2,vr=3,cl=4,ul=5,dl=6,fl=7,Xl=0,Tp=1,Ep=2,gi=0,cu=1,uu=2,du=3,fu=4,pu=5,mu=6,gu=7;var yu=300,Hi=301,us=302,Ho=303,Go=304,pl=1e3,ci=1001,ml=1002,Ot=1003,$l=1004;var _u=1005;var vn=1006,Ap=1007;var Us=1008;var Mn=1009,vu=1010,wu=1011,Lr=1012,Yl=1013,ti=1014,Hn=1015,ni=1016,ql=1017,jl=1018,Os=1020,bu=35902,xu=35899,Mu=1021,Su=1022,ii=1023,di=1026,yi=1027,Zl=1028,Kl=1029,ds=1030,Jl=1031;var Ql=1033,Vo=33776,Wo=33777,Xo=33778,$o=33779,eh=35840,th=35841,nh=35842,ih=35843,sh=36196,rh=37492,oh=37496,ah=37488,lh=37489,Yo=37490,hh=37491,ch=37808,uh=37809,dh=37810,fh=37811,ph=37812,mh=37813,gh=37814,yh=37815,_h=37816,vh=37817,wh=37818,bh=37819,xh=37820,Mh=37821,Sh=36492,Th=36494,Eh=36495,Ah=36283,Ch=36284,qo=36285,Rh=36286;var fo=2300,gl=2301,rl=2302,jc=2303,Zc=2400,Kc=2401,Jc=2402;var Cp=3200;var Ih=0,Rp=1,Gi="",kn="srgb",po="srgb-linear",mo="linear",xt="srgb";var ol=7680;var Ip=519,Pp=512,Dp=513,Lp=514,Tu=515,Np=516,kp=517,Eu=518,Au=519,Fp=35044;var Cu="300 es",Xn=2e3,wr=2001;function kg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Fg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fg.Float16Array=Float16Array);function Ug(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Up(){let n=go("canvas");return n.style.display="block",n}var xf={},br=null;function Ru(...n){let e="THREE."+n.shift();br?br("log",e,...n):console.log(e,...n)}function Op(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ze(...n){n=Op(n);let e="THREE."+n.shift();if(br)br("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function je(...n){n=Op(n);let e="THREE."+n.shift();if(br)br("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ui(...n){let e=n.join(" ");e in xf||(xf[e]=!0,Ze(...n))}function Bp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var zp={[al]:al,[hl]:dl,[cl]:cl,[vr]:ul,[ll]:ll,[dl]:hl,[fl]:fl,[ul]:vr},ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mf=1234567,lo=Math.PI/180,xr=180/Math.PI;function Nr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function Iu(n,e){return(n%e+e)%e}function Og(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Bg(n,e,t){return n!==e?(t-n)/(e-n):0}function ho(n,e,t){return(1-t)*n+t*e}function zg(n,e,t,i){return ho(n,e,1-Math.exp(-t*i))}function Hg(n,e=1){return e-Math.abs(Iu(n,e*2)-e)}function Gg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Vg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Wg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Xg(n,e){return n+Math.random()*(e-n)}function $g(n){return n*(.5-Math.random())}function Yg(n){n!==void 0&&(Mf=n);let e=Mf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qg(n){return n*lo}function jg(n){return n*xr}function Zg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Kg(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function jo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Jg(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),h=o(t/2),l=r((e+i)/2),c=o((e+i)/2),f=r((e-i)/2),p=o((e-i)/2),u=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*c,h*f,h*p,a*l);break;case"YZY":n.set(h*p,a*c,h*f,a*l);break;case"ZXZ":n.set(h*f,h*p,a*c,a*l);break;case"XZX":n.set(a*c,h*m,h*u,a*l);break;case"YXY":n.set(h*u,a*c,h*m,a*l);break;case"ZYZ":n.set(h*m,h*u,a*c,a*l);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Pu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Gp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Pu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Du={DEG2RAD:lo,RAD2DEG:xr,generateUUID:Nr,clamp:st,euclideanModulo:Iu,mapLinear:Og,inverseLerp:Bg,lerp:ho,damp:zg,pingpong:Hg,smoothstep:Gg,smootherstep:Vg,randInt:Wg,randFloat:Xg,randFloatSpread:$g,seededRandom:Yg,degToRad:qg,radToDeg:jg,isPowerOfTwo:Zg,ceilPowerOfTwo:Kg,floorPowerOfTwo:jo,setQuaternionFromProperEuler:Jg,normalize:Gp,denormalize:Hp},Ou=class Ou{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ou.prototype.isVector2=!0;var Ee=Ou,kt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let h=i[s+0],l=i[s+1],c=i[s+2],f=i[s+3],p=r[o+0],u=r[o+1],m=r[o+2],b=r[o+3];if(f!==b||h!==p||l!==u||c!==m){let g=h*p+l*u+c*m+f*b;g<0&&(p=-p,u=-u,m=-m,b=-b,g=-g);let _=1-a;if(g<.9995){let v=Math.acos(g),x=Math.sin(v);_=Math.sin(_*v)/x,a=Math.sin(a*v)/x,h=h*_+p*a,l=l*_+u*a,c=c*_+m*a,f=f*_+b*a}else{h=h*_+p*a,l=l*_+u*a,c=c*_+m*a,f=f*_+b*a;let v=1/Math.sqrt(h*h+l*l+c*c+f*f);h*=v,l*=v,c*=v,f*=v}}e[t]=h,e[t+1]=l,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],h=i[s+1],l=i[s+2],c=i[s+3],f=r[o],p=r[o+1],u=r[o+2],m=r[o+3];return e[t]=a*m+c*f+h*u-l*p,e[t+1]=h*m+c*p+l*f-a*u,e[t+2]=l*m+c*u+a*p-h*f,e[t+3]=c*m-a*f-h*p-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,l=a(i/2),c=a(s/2),f=a(r/2),p=h(i/2),u=h(s/2),m=h(r/2);switch(o){case"XYZ":this._x=p*c*f+l*u*m,this._y=l*u*f-p*c*m,this._z=l*c*m+p*u*f,this._w=l*c*f-p*u*m;break;case"YXZ":this._x=p*c*f+l*u*m,this._y=l*u*f-p*c*m,this._z=l*c*m-p*u*f,this._w=l*c*f+p*u*m;break;case"ZXY":this._x=p*c*f-l*u*m,this._y=l*u*f+p*c*m,this._z=l*c*m+p*u*f,this._w=l*c*f-p*u*m;break;case"ZYX":this._x=p*c*f-l*u*m,this._y=l*u*f+p*c*m,this._z=l*c*m-p*u*f,this._w=l*c*f+p*u*m;break;case"YZX":this._x=p*c*f+l*u*m,this._y=l*u*f+p*c*m,this._z=l*c*m-p*u*f,this._w=l*c*f-p*u*m;break;case"XZY":this._x=p*c*f-l*u*m,this._y=l*u*f-p*c*m,this._z=l*c*m+p*u*f,this._w=l*c*f+p*u*m;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],l=t[2],c=t[6],f=t[10],p=i+a+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(c-h)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(c-h)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(h+c)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(h+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,l=t._z,c=t._w;return this._x=i*c+o*a+s*l-r*h,this._y=s*c+o*h+r*a-i*l,this._z=r*c+o*l+i*h-s*a,this._w=o*c-i*a-s*h-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let h=1-t;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);h=Math.sin(h*l)/c,t=Math.sin(t*l)/c,this._x=this._x*h+i*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this._onChangeCallback()}else this._x=this._x*h+i*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bu=class Bu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,l=2*(o*s-a*i),c=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+h*l+o*f-a*c,this.y=i+h*c+a*l-r*f,this.z=s+h*f+r*c-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-i*h,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sc.copy(this).projectOnVector(e),this.sub(Sc)}reflect(e){return this.sub(Sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bu.prototype.isVector3=!0;var U=Bu,Sc=new U,Sf=new kt,zu=class zu{constructor(e,t,i,s,r,o,a,h,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,h,l)}set(e,t,i,s,r,o,a,h,l){let c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=r,c[5]=h,c[6]=i,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],h=i[6],l=i[1],c=i[4],f=i[7],p=i[2],u=i[5],m=i[8],b=s[0],g=s[3],_=s[6],v=s[1],x=s[4],S=s[7],E=s[2],T=s[5],y=s[8];return r[0]=o*b+a*v+h*E,r[3]=o*g+a*x+h*T,r[6]=o*_+a*S+h*y,r[1]=l*b+c*v+f*E,r[4]=l*g+c*x+f*T,r[7]=l*_+c*S+f*y,r[2]=p*b+u*v+m*E,r[5]=p*g+u*x+m*T,r[8]=p*_+u*S+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],l=e[7],c=e[8];return t*o*c-t*a*l-i*r*c+i*a*h+s*r*l-s*o*h}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],l=e[7],c=e[8],f=c*o-a*l,p=a*h-c*r,u=l*r-o*h,m=t*f+i*p+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=f*b,e[1]=(s*l-c*i)*b,e[2]=(a*i-s*o)*b,e[3]=p*b,e[4]=(c*t-s*h)*b,e[5]=(s*r-a*t)*b,e[6]=u*b,e[7]=(i*h-l*t)*b,e[8]=(o*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let h=Math.cos(r),l=Math.sin(r);return this.set(i*h,i*l,-i*(h*o+l*a)+o+e,-s*l,s*h,-s*(-l*o+h*a)+a+t,0,0,1),this}scale(e,t){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tc.makeScale(e,t)),this}rotate(e){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tc.makeRotation(-e)),this}translate(e,t){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};zu.prototype.isMatrix3=!0;var et=zu,Tc=new et,Tf=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ef=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qg(){let n={enabled:!0,workingColorSpace:po,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[po]:{primaries:e,whitePoint:i,transfer:mo,toXYZ:Tf,fromXYZ:Ef,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:Tf,fromXYZ:Ef,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),n}var ht=Qg();function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var sr,yl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{sr===void 0&&(sr=go("canvas")),sr.width=e.width,sr.height=e.height;let s=sr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=sr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=go("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fi(t[i]/255)*255):t[i]=Fi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},e0=0,Mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ec(s[o].image)):r.push(Ec(s[o]))}else r=Ec(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ec(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var t0=0,Ac=new U,xn=class n extends ei{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ci,s=ci,r=vn,o=Us,a=ii,h=Mn,l=n.DEFAULT_ANISOTROPY,c=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Nr(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ac).x}get height(){return this.source.getSize(Ac).y}get depth(){return this.source.getSize(Ac).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pl:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pl:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=yu;xn.DEFAULT_ANISOTROPY=1;var Hu=class Hu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,h=e.elements,l=h[0],c=h[4],f=h[8],p=h[1],u=h[5],m=h[9],b=h[2],g=h[6],_=h[10];if(Math.abs(c-p)<.01&&Math.abs(f-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+p)<.1&&Math.abs(f+b)<.1&&Math.abs(m+g)<.1&&Math.abs(l+u+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,S=(u+1)/2,E=(_+1)/2,T=(c+p)/4,y=(f+b)/4,w=(m+g)/4;return x>S&&x>E?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=T/i,r=y/i):S>E?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=T/s,r=w/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=y/r,s=w/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(f-b)*(f-b)+(p-c)*(p-c));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-b)/v,this.z=(p-c)/v,this.w=Math.acos((l+u+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hu.prototype.isVector4=!0;var Pt=Hu,_l=class extends ei{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],h=a.images?a.images[0]:a.image;h.width=e,h.height=t,h.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=h.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Mr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends _l{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},yo=class extends xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Wl=class Wl{constructor(e,t,i,s,r,o,a,h,l,c,f,p,u,m,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,h,l,c,f,p,u,m,b,g)}set(e,t,i,s,r,o,a,h,l,c,f,p,u,m,b,g){let _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=h,_[2]=l,_[6]=c,_[10]=f,_[14]=p,_[3]=u,_[7]=m,_[11]=b,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/rr.setFromMatrixColumn(e,0).length(),r=1/rr.setFromMatrixColumn(e,1).length(),o=1/rr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),h=Math.cos(s),l=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=o*c,u=o*f,m=a*c,b=a*f;t[0]=h*c,t[4]=-h*f,t[8]=l,t[1]=u+m*l,t[5]=p-b*l,t[9]=-a*h,t[2]=b-p*l,t[6]=m+u*l,t[10]=o*h}else if(e.order==="YXZ"){let p=h*c,u=h*f,m=l*c,b=l*f;t[0]=p+b*a,t[4]=m*a-u,t[8]=o*l,t[1]=o*f,t[5]=o*c,t[9]=-a,t[2]=u*a-m,t[6]=b+p*a,t[10]=o*h}else if(e.order==="ZXY"){let p=h*c,u=h*f,m=l*c,b=l*f;t[0]=p-b*a,t[4]=-o*f,t[8]=m+u*a,t[1]=u+m*a,t[5]=o*c,t[9]=b-p*a,t[2]=-o*l,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){let p=o*c,u=o*f,m=a*c,b=a*f;t[0]=h*c,t[4]=m*l-u,t[8]=p*l+b,t[1]=h*f,t[5]=b*l+p,t[9]=u*l-m,t[2]=-l,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){let p=o*h,u=o*l,m=a*h,b=a*l;t[0]=h*c,t[4]=b-p*f,t[8]=m*f+u,t[1]=f,t[5]=o*c,t[9]=-a*c,t[2]=-l*c,t[6]=u*f+m,t[10]=p-b*f}else if(e.order==="XZY"){let p=o*h,u=o*l,m=a*h,b=a*l;t[0]=h*c,t[4]=-f,t[8]=l*c,t[1]=p*f+b,t[5]=o*c,t[9]=u*f-m,t[2]=m*f-u,t[6]=a*c,t[10]=b*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(n0,e,i0)}lookAt(e,t,i){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Ji.crossVectors(i,Ln),Ji.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Ji.crossVectors(i,Ln)),Ji.normalize(),Pa.crossVectors(Ln,Ji),s[0]=Ji.x,s[4]=Pa.x,s[8]=Ln.x,s[1]=Ji.y,s[5]=Pa.y,s[9]=Ln.y,s[2]=Ji.z,s[6]=Pa.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],h=i[8],l=i[12],c=i[1],f=i[5],p=i[9],u=i[13],m=i[2],b=i[6],g=i[10],_=i[14],v=i[3],x=i[7],S=i[11],E=i[15],T=s[0],y=s[4],w=s[8],I=s[12],R=s[1],k=s[5],z=s[9],F=s[13],B=s[2],V=s[6],Q=s[10],$=s[14],ce=s[3],Z=s[7],ie=s[11],me=s[15];return r[0]=o*T+a*R+h*B+l*ce,r[4]=o*y+a*k+h*V+l*Z,r[8]=o*w+a*z+h*Q+l*ie,r[12]=o*I+a*F+h*$+l*me,r[1]=c*T+f*R+p*B+u*ce,r[5]=c*y+f*k+p*V+u*Z,r[9]=c*w+f*z+p*Q+u*ie,r[13]=c*I+f*F+p*$+u*me,r[2]=m*T+b*R+g*B+_*ce,r[6]=m*y+b*k+g*V+_*Z,r[10]=m*w+b*z+g*Q+_*ie,r[14]=m*I+b*F+g*$+_*me,r[3]=v*T+x*R+S*B+E*ce,r[7]=v*y+x*k+S*V+E*Z,r[11]=v*w+x*z+S*Q+E*ie,r[15]=v*I+x*F+S*$+E*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],l=e[13],c=e[2],f=e[6],p=e[10],u=e[14],m=e[3],b=e[7],g=e[11],_=e[15],v=h*u-l*p,x=a*u-l*f,S=a*p-h*f,E=o*u-l*c,T=o*p-h*c,y=o*f-a*c;return t*(b*v-g*x+_*S)-i*(m*v-g*E+_*T)+s*(m*x-b*E+_*y)-r*(m*S-b*T+g*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],h=e[2],l=e[6],c=e[10];return t*(o*c-a*l)-i*(r*c-a*h)+s*(r*l-o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],l=e[7],c=e[8],f=e[9],p=e[10],u=e[11],m=e[12],b=e[13],g=e[14],_=e[15],v=t*a-i*o,x=t*h-s*o,S=t*l-r*o,E=i*h-s*a,T=i*l-r*a,y=s*l-r*h,w=c*b-f*m,I=c*g-p*m,R=c*_-u*m,k=f*g-p*b,z=f*_-u*b,F=p*_-u*g,B=v*F-x*z+S*k+E*R-T*I+y*w;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return e[0]=(a*F-h*z+l*k)*V,e[1]=(s*z-i*F-r*k)*V,e[2]=(b*y-g*T+_*E)*V,e[3]=(p*T-f*y-u*E)*V,e[4]=(h*R-o*F-l*I)*V,e[5]=(t*F-s*R+r*I)*V,e[6]=(g*S-m*y-_*x)*V,e[7]=(c*y-p*S+u*x)*V,e[8]=(o*z-a*R+l*w)*V,e[9]=(i*R-t*z-r*w)*V,e[10]=(m*T-b*S+_*v)*V,e[11]=(f*S-c*T-u*v)*V,e[12]=(a*I-o*k-h*w)*V,e[13]=(t*k-i*I+s*w)*V,e[14]=(b*x-m*E-g*v)*V,e[15]=(c*E-f*x+p*v)*V,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,h=e.z,l=r*o,c=r*a;return this.set(l*o+i,l*a-s*h,l*h+s*a,0,l*a+s*h,c*a+i,c*h-s*o,0,l*h-s*a,c*h+s*o,r*h*h+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,l=r+r,c=o+o,f=a+a,p=r*l,u=r*c,m=r*f,b=o*c,g=o*f,_=a*f,v=h*l,x=h*c,S=h*f,E=i.x,T=i.y,y=i.z;return s[0]=(1-(b+_))*E,s[1]=(u+S)*E,s[2]=(m-x)*E,s[3]=0,s[4]=(u-S)*T,s[5]=(1-(p+_))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(m+x)*y,s[9]=(g-v)*y,s[10]=(1-(p+b))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=rr.set(s[0],s[1],s[2]).length(),a=rr.set(s[4],s[5],s[6]).length(),h=rr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zn.copy(this);let l=1/o,c=1/a,f=1/h;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=c,Zn.elements[5]*=c,Zn.elements[6]*=c,Zn.elements[8]*=f,Zn.elements[9]*=f,Zn.elements[10]*=f,t.setFromRotationMatrix(Zn),i.x=o,i.y=a,i.z=h,this}makePerspective(e,t,i,s,r,o,a=Xn,h=!1){let l=this.elements,c=2*r/(t-e),f=2*r/(i-s),p=(t+e)/(t-e),u=(i+s)/(i-s),m,b;if(h)m=r/(o-r),b=o*r/(o-r);else if(a===Xn)m=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===wr)m=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Xn,h=!1){let l=this.elements,c=2/(t-e),f=2/(i-s),p=-(t+e)/(t-e),u=-(i+s)/(i-s),m,b;if(h)m=1/(o-r),b=o/(o-r);else if(a===Xn)m=-2/(o-r),b=-(o+r)/(o-r);else if(a===wr)m=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Wl.prototype.isMatrix4=!0;var rt=Wl,rr=new U,Zn=new rt,n0=new U(0,0,0),i0=new U(1,1,1),Ji=new U,Pa=new U,Ln=new U,Af=new rt,Cf=new kt,On=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],l=s[5],c=s[9],f=s[2],p=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Af.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Af,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cf.setFromEuler(this),this.setFromQuaternion(Cf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},s0=0,Rf=new U,or=new kt,Pi=new rt,Da=new U,no=new U,r0=new U,o0=new kt,If=new U(1,0,0),Pf=new U(0,1,0),Df=new U(0,0,1),Lf={type:"added"},a0={type:"removed"},ar={type:"childadded",child:null},Cc={type:"childremoved",child:null},Rc=!0,Ic=!0,wn=class n extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new On,i=new kt,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new et}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=Rc,this.matrixWorldAutoUpdate=Ic,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(If,e)}rotateY(e){return this.rotateOnAxis(Pf,e)}rotateZ(e){return this.rotateOnAxis(Df,e)}translateOnAxis(e,t){return Rf.copy(e).applyQuaternion(this.quaternion),this.position.add(Rf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(If,e)}translateY(e){return this.translateOnAxis(Pf,e)}translateZ(e){return this.translateOnAxis(Df,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Da.copy(e):Da.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(no,Da,this.up):Pi.lookAt(Da,no,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Pi),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lf),ar.child=e,this.dispatchEvent(ar),ar.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(a0),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lf),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,e,r0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,o0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let f=h[l];r(e.shapes,f)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,l=this.material.length;h<l;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){let a=o(e.geometries),h=o(e.materials),l=o(e.textures),c=o(e.images),f=o(e.shapes),p=o(e.skeletons),u=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),h.length>0&&(i.materials=h),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let h=[];for(let l in a){let c=a[l];delete c.metadata,h.push(c)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ic}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ic=e}};wn.DEFAULT_UP=new U(0,1,0);var Fn=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},l0={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,i),_=this._getHandJoint(l,b);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let c=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=c.position.distanceTo(f.position),u=.02,m=.005;l.inputState.pinching&&p>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(l0)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Fn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Es={h:0,s:0,l:0};function Pc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=Iu(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Pc(o,r,e+1/3),this.g=Pc(o,r,e),this.b=Pc(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=kn){function i(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kn){let i=Vp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kn){return ht.workingToColorSpace(un.copy(this),e),Math.round(st(un.r*255,0,255))*65536+Math.round(st(un.g*255,0,255))*256+Math.round(st(un.b*255,0,255))}getHexString(e=kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(un.copy(this),t);let i=un.r,s=un.g,r=un.b,o=Math.max(i,s,r),a=Math.min(i,s,r),h,l,c=(a+o)/2;if(a===o)h=0,l=0;else{let f=o-a;switch(l=c<=.5?f/(o+a):f/(2-o-a),o){case i:h=(s-r)/f+(s<r?6:0);break;case s:h=(r-i)/f+2;break;case r:h=(i-s)/f+4;break}h/=6}return e.h=h,e.s=l,e.l=c,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=kn){ht.workingToColorSpace(un.copy(this),e);let t=un.r,i=un.g,s=un.b;return e!==kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(Es),Kn.s===0&&(Kn.h=Es.h),Es.s===0&&(Es.h=Kn.h);let i=ho(Kn.h,Es.h,t),s=ho(Kn.s,Es.s,t),r=ho(Kn.l,Es.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new We;We.NAMES=Vp;var _o=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vo=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new U,Di=new U,Dc=new U,Li=new U,lr=new U,hr=new U,Nf=new U,Lc=new U,Nc=new U,kc=new U,Fc=new Pt,Uc=new Pt,Oc=new Pt,wo=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Jn.subVectors(s,t),Di.subVectors(i,t),Dc.subVectors(e,t);let o=Jn.dot(Jn),a=Jn.dot(Di),h=Jn.dot(Dc),l=Di.dot(Di),c=Di.dot(Dc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(l*h-a*c)*p,m=(o*c-a*h)*p;return r.set(1-u-m,m,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,i,s,r,o,a,h){return this.getBarycoord(e,t,i,s,Li)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Li.x),h.addScaledVector(o,Li.y),h.addScaledVector(a,Li.z),h)}static getInterpolatedAttribute(e,t,i,s,r,o){return Fc.setScalar(0),Uc.setScalar(0),Oc.setScalar(0),Fc.fromBufferAttribute(e,t),Uc.fromBufferAttribute(e,i),Oc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Fc,r.x),o.addScaledVector(Uc,r.y),o.addScaledVector(Oc,r.z),o}static isFrontFacing(e,t,i,s){return Jn.subVectors(i,t),Di.subVectors(e,t),Jn.cross(Di).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),Jn.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,i),hr.subVectors(r,i),Lc.subVectors(e,i);let h=lr.dot(Lc),l=hr.dot(Lc);if(h<=0&&l<=0)return t.copy(i);Nc.subVectors(e,s);let c=lr.dot(Nc),f=hr.dot(Nc);if(c>=0&&f<=c)return t.copy(s);let p=h*f-c*l;if(p<=0&&h>=0&&c<=0&&h-c>0)return o=h/(h-c),t.copy(i).addScaledVector(lr,o);kc.subVectors(e,r);let u=lr.dot(kc),m=hr.dot(kc);if(m>=0&&u<=m)return t.copy(r);let b=u*l-h*m;if(b<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(hr,a);let g=c*m-u*f;if(g<=0&&f-c>=0&&u-m>=0)return Nf.subVectors(r,s),a=(f-c)/(f-c+(u-m)),t.copy(s).addScaledVector(Nf,a);let _=1/(g+b+p);return o=b*_,a=p*_,t.copy(i).addScaledVector(lr,o).addScaledVector(hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),La.copy(i.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(io),Na.subVectors(this.max,io),cr.subVectors(e.a,io),ur.subVectors(e.b,io),dr.subVectors(e.c,io),!Bc(h0,cr,ur,dr,Na)))return!1;Qi.subVectors(ur,cr),es.subVectors(dr,ur),As.subVectors(cr,dr);let t=[0,-Qi.z,Qi.y,0,-es.z,es.y,0,-As.z,As.y,Qi.z,0,-Qi.x,es.z,0,-es.x,As.z,0,-As.x,-Qi.y,Qi.x,0,-es.y,es.x,0,-As.y,As.x,0];return Bc(t,cr,ur,dr,Na)?(ka.crossVectors(Qi,es),t=[ka.x,ka.y,ka.z],Bc(t,cr,ur,dr,Na)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new U,new U,new U,new U,new U,new U,new U,new U],Qn=new U,La=new fi,cr=new U,ur=new U,dr=new U,Qi=new U,es=new U,As=new U,io=new U,Na=new U,ka=new U,Cs=new U,h0=[1,0,0,0,1,0,0,0,1];function Bc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Cs.fromArray(n,r);let a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),h=e.dot(Cs),l=t.dot(Cs),c=i.dot(Cs);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>a)return!1}return!0}var $t=new U,Fa=new Ee,c0=0,Ht=class extends ei{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Fp,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?Pu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fa.fromBufferAttribute(this,t),Fa.applyMatrix3(e),this.setXY(t,Fa.x,Fa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gp(e,this.array)}};var bo=class extends Ht{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var xo=class extends Ht{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var $e=class extends Ht{constructor(e,t,i){super(new Float32Array(e),t,i)}},u0=new fi,so=new U,zc=new U,Ui=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):u0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let t=so.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(so,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(zc)),this.expandByPoint(so.copy(e.center).sub(zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},d0=0,Wn=new rt,Hc=new wn,fr=new U,Nn=new fi,ro=new fi,li=new U,Ua=new U,Oa=new U,Nt=class n extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kg(e)?xo:bo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,i){return Wn.makeTranslation(e,t,i),this.applyMatrix4(Wn),this}scale(e,t,i){return Wn.makeScale(e,t,i),this.applyMatrix4(Wn),this}lookAt(e){return Hc.lookAt(e),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ua.addVectors(this.boundingBox.min,Nn.min),Oa.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Ua),this.boundingBox.expandByPoint(Oa)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(Ua.addVectors(Nn.min,ro.min),Oa.addVectors(Nn.max,ro.max),Nn.expandByPoint(Ua),Nn.expandByPoint(Oa)):(Nn.expandByPoint(ro.min),Nn.expandByPoint(ro.max))}Nn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)li.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(li));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],h=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)li.fromBufferAttribute(a,l),h&&(fr.fromBufferAttribute(e,l),li.add(fr)),s=Math.max(s,i.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ht(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],h=[],l=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new U,h[I]=new U;let c=new U,f=new U,p=new U,u=new Ee,m=new Ee,b=new Ee,g=new U,_=new U;function v(I,R,k){l[I]=l[R]=l[k]=1,c.fromBufferAttribute(i,I),f.fromBufferAttribute(i,R),p.fromBufferAttribute(i,k),u.fromBufferAttribute(r,I),m.fromBufferAttribute(r,R),b.fromBufferAttribute(r,k),f.sub(c),p.sub(c),m.sub(u),b.sub(u);let z=1/(m.x*b.y-b.x*m.y);isFinite(z)&&(g.copy(f).multiplyScalar(b.y).addScaledVector(p,-m.y).multiplyScalar(z),_.copy(p).multiplyScalar(m.x).addScaledVector(f,-b.x).multiplyScalar(z),a[I].add(g),a[R].add(g),a[k].add(g),h[I].add(_),h[R].add(_),h[k].add(_))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let I=0,R=x.length;I<R;++I){let k=x[I],z=k.start,F=k.count;for(let B=z,V=Math.min(e.count,z+F);B<V;B+=3)v(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new U,E=new U,T=new U,y=new U;function w(I){T.fromBufferAttribute(s,I),y.copy(T);let R=a[I];S.copy(R),S.sub(T.multiplyScalar(T.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(y.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(y,S).normalize()),E.crossVectors(y,R);let z=E.dot(h[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,z)}for(let I=0,R=i.count;I<R;++I)l[I]&&w(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new U,r=new U,o=new U,a=new U,h=new U,l=new U,c=new U,f=new U;if(e)for(let p=0,u=e.count;p<u;p+=3){let m=e.getX(p+0),b=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,g),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),a.fromBufferAttribute(i,m),h.fromBufferAttribute(i,b),l.fromBufferAttribute(i,g),a.add(c),h.add(c),l.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(b,h.x,h.y,h.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,u=t.count;p<u;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),i.setXYZ(p+0,c.x,c.y,c.z),i.setXYZ(p+1,c.x,c.y,c.z),i.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)li.fromBufferAttribute(e,t),li.normalize(),e.setXYZ(t,li.x,li.y,li.z)}toNonIndexed(){function e(a,h){let l=a.array,c=a.itemSize,f=a.normalized,p=new l.constructor(h.length*c),u=0,m=0;for(let b=0,g=h.length;b<g;b++){a.isInterleavedBufferAttribute?u=h[b]*a.data.stride+a.offset:u=h[b]*c;for(let _=0;_<c;_++)p[m++]=l[u++]}return new Ht(p,c,f)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let h=s[a],l=e(h,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let h=[],l=r[a];for(let c=0,f=l.length;c<f;c++){let p=l[c],u=e(p,i);h.push(u)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(e[l]=h[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let h in i){let l=i[h];e.data.attributes[h]=l.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let f=0,p=l.length;f<p;f++){let u=l[f];c.push(u.toJSON(e.data))}c.length>0&&(s[h]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],f=r[l];for(let p=0,u=f.length;p<u;p++)c.push(f[p].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,c=o.length;l<c;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gc=new U,f0=new U,p0=new et,yn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Gc.subVectors(i,t).cross(f0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||p0.getNormalMatrix(e),s=this.coplanarPoint(Gc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},m0=0,Oi=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=Dr,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lu,this.blendDst=hu,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ol,this.stencilZFail=ol,this.stencilZPass=ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new yn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ee().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ki=new U,Vc=new U,Ba=new U,za=new U,ns=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Vc.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),za.copy(this.origin).sub(Vc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ba),a=za.dot(this.direction),h=-za.dot(Ba),l=za.lengthSq(),c=Math.abs(1-o*o),f,p,u,m;if(c>0)if(f=o*h-a,p=o*a-h,m=r*c,f>=0)if(p>=-m)if(p<=m){let b=1/c;f*=b,p*=b,u=f*(f+o*p+2*a)+p*(o*f+p+2*h)+l}else p=r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*h)+l;else p=-r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*h)+l;else p<=-m?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-h),r),u=-f*f+p*(p+2*h)+l):p<=m?(f=0,p=Math.min(Math.max(-r,-h),r),u=p*(p+2*h)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-h),r),u=-f*f+p*(p+2*h)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*h)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Vc).addScaledVector(Ba,p),u}intersectSphere(e,t){if(e.radius<0)return null;ki.subVectors(e.center,this.origin);let i=ki.dot(this.direction),s=ki.dot(ki)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,h=i+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,h,l=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),c>=0?(r=(e.min.y-p.y)*c,o=(e.max.y-p.y)*c):(r=(e.max.y-p.y)*c,o=(e.min.y-p.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-p.z)*f,h=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,h=(e.min.z-p.z)*f),i>h||a>s)||((a>i||i!==i)&&(i=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,h=a.x,l=a.y,c=a.z,f=e.x-o.x,p=e.y-o.y,u=e.z-o.z,m=t.x-o.x,b=t.y-o.y,g=t.z-o.z,_=i.x-o.x,v=i.y-o.y,x=i.z-o.z,S=Math.abs(h),E=Math.abs(l),T=Math.abs(c),y,w,I,R,k,z,F,B,V,Q,$,ce;if(S>=E&&S>=T?(I=h,z=f,V=m,ce=_,h>=0?(y=l,w=c,R=p,k=u,F=b,B=g,Q=v,$=x):(y=c,w=l,R=u,k=p,F=g,B=b,Q=x,$=v)):E>=T?(I=l,z=p,V=b,ce=v,l>=0?(y=c,w=h,R=u,k=f,F=g,B=m,Q=x,$=_):(y=h,w=c,R=f,k=u,F=m,B=g,Q=_,$=x)):(I=c,z=u,V=g,ce=x,c>=0?(y=h,w=l,R=f,k=p,F=m,B=b,Q=_,$=v):(y=l,w=h,R=p,k=f,F=b,B=m,Q=v,$=_)),I===0)return null;let Z=y/I,ie=w/I,me=1/I,be=R-Z*z,Oe=k-ie*z,ae=F-Z*V,xe=B-ie*V,Ce=Q-Z*ce,Ge=$-ie*ce,Me=Ce*xe-Ge*ae,He=be*Ge-Oe*Ce,it=ae*Oe-xe*be;if(s){if(Me<0||He<0||it<0)return null}else if((Me<0||He<0||it<0)&&(Me>0||He>0||it>0))return null;let Fe=Me+He+it;if(Fe===0)return null;let le=me*(Me*z+He*V+it*ce);return(Fe>0?le<0:le>0)?null:this.at(le/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ps=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kf=new rt,Rs=new ns,Ha=new Ui,Ff=new U,Ga=new U,Va=new U,Wa=new U,Uf=new U,Of=new U,Bf=new U,Xa=new Ee,$a=new Ee,Ya=new Ee,Wc=new Pt,qa=new Pt,zf=new U,ja=new U,Et=class extends wn{constructor(e=new Nt,t=new Ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let h=this.morphTargetInfluences;if(o&&h){qa.setScalar(0);for(let l=0,c=o.length;l<c;l++){let f=h[l];f!==0&&(Wc.fromBufferAttribute(o[l],t),a?qa.addScaledVector(Wc,f):qa.addScaledVector(Wc.sub(i),f))}i.add(qa)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ha.copy(i.boundingSphere),Ha.applyMatrix4(r),Rs.copy(e.ray).recast(e.near),!(Ha.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Ha,Ff)===null||Rs.origin.distanceToSquared(Ff)>(e.far-e.near)**2))&&(kf.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(kf),!(i.boundingBox!==null&&Rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,b=p.length;m<b;m++){let g=p[m],_=o[g.materialIndex],v=Math.max(g.start,u.start),x=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let S=v,E=x;S<E;S+=3){let T=a.getX(S),y=a.getX(S+1),w=a.getX(S+2);s=Za(this,_,e,i,l,c,f,T,y,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),b=Math.min(a.count,u.start+u.count);for(let g=m,_=b;g<_;g+=3){let v=a.getX(g),x=a.getX(g+1),S=a.getX(g+2);s=Za(this,o,e,i,l,c,f,v,x,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let m=0,b=p.length;m<b;m++){let g=p[m],_=o[g.materialIndex],v=Math.max(g.start,u.start),x=Math.min(h.count,Math.min(g.start+g.count,u.start+u.count));for(let S=v,E=x;S<E;S+=3){let T=S,y=S+1,w=S+2;s=Za(this,_,e,i,l,c,f,T,y,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),b=Math.min(h.count,u.start+u.count);for(let g=m,_=b;g<_;g+=3){let v=g,x=g+1,S=g+2;s=Za(this,o,e,i,l,c,f,v,x,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function g0(n,e,t,i,s,r,o,a){let h;if(e.side===nn?h=i.intersectTriangle(o,r,s,!0,a):h=i.intersectTriangle(s,r,o,e.side===cs,a),h===null)return null;ja.copy(a),ja.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ja);return l<t.near||l>t.far?null:{distance:l,point:ja.clone(),object:n}}function Za(n,e,t,i,s,r,o,a,h,l){n.getVertexAttribute("position",a,Ga),n.getVertexAttribute("position",h,Va),n.getVertexAttribute("position",l,Wa);let c=g0(n,e,t,i,Ga,Va,Wa,zf);if(c){let f=new U;wo.getBarycoord(zf,Ga,Va,Wa,f),s&&(n.getVertexAttribute("uv",a,Xa),n.getVertexAttribute("uv",h,$a),n.getVertexAttribute("uv",l,Ya),c.uv=new Ee().addScaledVector(Xa,f.x).addScaledVector($a,f.y).addScaledVector(Ya,f.z)),r&&(n.getVertexAttribute("uv1",a,Xa),n.getVertexAttribute("uv1",h,$a),n.getVertexAttribute("uv1",l,Ya),c.uv1=new Ee().addScaledVector(Xa,f.x).addScaledVector($a,f.y).addScaledVector(Ya,f.z)),o&&(n.getVertexAttribute("normal",a,Uf),n.getVertexAttribute("normal",h,Of),n.getVertexAttribute("normal",l,Bf),c.normal=new U().addScaledVector(Uf,f.x).addScaledVector(Of,f.y).addScaledVector(Bf,f.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let p={a,b:h,c:l,normal:new U,materialIndex:0};wo.getNormal(Ga,Va,Wa,p.normal),c.face=p,c.barycoord=f}return c}var Mo=class extends xn{constructor(e=null,t=1,i=1,s,r,o,a,h,l=Ot,c=Ot,f,p){super(null,o,a,h,l,c,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ds=class extends Ht{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pr=new rt,Hf=new rt,Ka=[],Gf=new fi,y0=new rt,oo=new Et,ao=new Ui,Bn=class extends Et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,y0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,pr),Gf.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(Gf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,pr),ao.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(i),e.ray.intersectsSphere(ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),Hf.multiplyMatrices(i,pr),oo.matrixWorld=Hf,oo.raycast(e,Ka);for(let o=0,a=Ka.length;o<a;o++){let h=Ka[o];h.instanceId=r,h.object=this,t.push(h)}Ka.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Mo(new Float32Array(s*this.count),s,this.count,Zl,Hn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;return r[h]=a,r.set(i,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Is=new Ui,_0=new Ee(.5,.5),Ja=new U,is=class{constructor(e=new yn,t=new yn,i=new yn,s=new yn,r=new yn,o=new yn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],l=r[3],c=r[4],f=r[5],p=r[6],u=r[7],m=r[8],b=r[9],g=r[10],_=r[11],v=r[12],x=r[13],S=r[14],E=r[15];if(s[0].setComponents(l-o,u-c,_-m,E-v).normalize(),s[1].setComponents(l+o,u+c,_+m,E+v).normalize(),s[2].setComponents(l+a,u+f,_+b,E+x).normalize(),s[3].setComponents(l-a,u-f,_-b,E-x).normalize(),i)s[4].setComponents(h,p,g,S).normalize(),s[5].setComponents(l-h,u-p,_-g,E-S).normalize();else if(s[4].setComponents(l-h,u-p,_-g,E-S).normalize(),t===Xn)s[5].setComponents(l+h,u+p,_+g,E+S).normalize();else if(t===wr)s[5].setComponents(h,p,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(e){Is.center.set(0,0,0);let t=_0.distanceTo(e.center);return Is.radius=.7071067811865476+t,Is.applyMatrix4(e.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ja.x=s.normal.x>0?e.max.x:e.min.x,Ja.y=s.normal.y>0?e.max.y:e.min.y,Ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vf=new rt,wl=class n{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Vf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new is),i[s].setFromProjectionMatrix(Vf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new is),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var bl=class extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wf=new rt,Qc=new ns,Qa=new Ui,el=new U,So=class extends wn{constructor(e=new Nt,t=new bl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qa.copy(i.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,e.ray.intersectsSphere(Qa)===!1)return;Wf.copy(s).invert(),Qc.copy(e.ray).applyMatrix4(Wf);let a=r/s.getMaxScaleOnAxis(),h=a*a,l=i.index,f=i.attributes.position;if(l!==null){let p=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let m=p,b=u;m<b;m++){let g=l.getX(m);el.fromBufferAttribute(f,g),Xf(el,g,h,s,e,t,this)}}else{let p=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let m=p,b=u;m<b;m++)el.fromBufferAttribute(f,m),Xf(el,m,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xf(n,e,t,i,s,r,o){let a=Qc.distanceSqToPoint(n);if(a<t){let h=new U;Qc.closestPointToPoint(n,h),h.applyMatrix4(i);let l=s.ray.origin.distanceTo(h);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var To=class extends xn{constructor(e=[],t=Hi,i,s,r,o,a,h,l,c){super(e,t,i,s,r,o,a,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Bi=class extends xn{constructor(e,t,i=ti,s,r,o,a=Ot,h=Ot,l,c=di,f=1){if(c!==di&&c!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,s,r,o,a,h,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Eo=class extends Bi{constructor(e,t=ti,i=Hi,s,r,o=Ot,a=Ot,h,l=di){let c={width:e,height:e,depth:1},f=[c,c,c,c,c,c];super(e,e,t,i,s,r,o,a,h,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ao=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ss=class n extends Nt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],l=[],c=[],f=[],p=0,u=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(h),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(f,2));function m(b,g,_,v,x,S,E,T,y,w,I){let R=S/y,k=E/w,z=S/2,F=E/2,B=T/2,V=y+1,Q=w+1,$=0,ce=0,Z=new U;for(let ie=0;ie<Q;ie++){let me=ie*k-F;for(let be=0;be<V;be++){let Oe=be*R-z;Z[b]=Oe*v,Z[g]=me*x,Z[_]=B,l.push(Z.x,Z.y,Z.z),Z[b]=0,Z[g]=0,Z[_]=T>0?1:-1,c.push(Z.x,Z.y,Z.z),f.push(be/y),f.push(1-ie/w),$+=1}}for(let ie=0;ie<w;ie++)for(let me=0;me<y;me++){let be=p+me+V*ie,Oe=p+me+V*(ie+1),ae=p+(me+1)+V*(ie+1),xe=p+(me+1)+V*ie;h.push(be,Oe,xe),h.push(Oe,ae,xe),ce+=6}a.addGroup(u,ce,I),u+=ce,p+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var pi=class n extends Nt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],h=[],l=new U,c=new Ee;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){let u=i+f/t*s;l.x=e*Math.cos(u),l.y=e*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(o[p]/e+1)/2,c.y=(o[p+1]/e+1)/2,h.push(c.x,c.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},mi=class n extends Nt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};let l=this;s=Math.floor(s),r=Math.floor(r);let c=[],f=[],p=[],u=[],m=0,b=[],g=i/2,_=0;v(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new $e(f,3)),this.setAttribute("normal",new $e(p,3)),this.setAttribute("uv",new $e(u,2));function v(){let S=new U,E=new U,T=0,y=(t-e)/i;for(let w=0;w<=r;w++){let I=[],R=w/r,k=R*(t-e)+e;for(let z=0;z<=s;z++){let F=z/s,B=F*h+a,V=Math.sin(B),Q=Math.cos(B);E.x=k*V,E.y=-R*i+g,E.z=k*Q,f.push(E.x,E.y,E.z),S.set(V,y,Q).normalize(),p.push(S.x,S.y,S.z),u.push(F,1-R),I.push(m++)}b.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let R=b[I][w],k=b[I+1][w],z=b[I+1][w+1],F=b[I][w+1];(e>0||I!==0)&&(c.push(R,k,F),T+=3),(t>0||I!==r-1)&&(c.push(k,z,F),T+=3)}l.addGroup(_,T,0),_+=T}function x(S){let E=m,T=new Ee,y=new U,w=0,I=S===!0?e:t,R=S===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,g*R,0),p.push(0,R,0),u.push(.5,.5),m++;let k=m;for(let z=0;z<=s;z++){let B=z/s*h+a,V=Math.cos(B),Q=Math.sin(B);y.x=I*Q,y.y=g*R,y.z=I*V,f.push(y.x,y.y,y.z),p.push(0,R,0),T.x=V*.5+.5,T.y=Q*.5*R+.5,u.push(T.x,T.y),m++}for(let z=0;z<s;z++){let F=E+z,B=k+z;S===!0?c.push(B,B+1,F):c.push(B+1,B,F),w+=3}l.addGroup(_,w,S===!0?1:2),_+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Er=class n extends mi{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Co=class n extends Nt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),c(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let x=new U,S=new U,E=new U;for(let T=0;T<t.length;T+=3)u(t[T+0],x),u(t[T+1],S),u(t[T+2],E),h(x,S,E,v)}function h(v,x,S,E){let T=E+1,y=[];for(let w=0;w<=T;w++){y[w]=[];let I=v.clone().lerp(S,w/T),R=x.clone().lerp(S,w/T),k=T-w;for(let z=0;z<=k;z++)z===0&&w===T?y[w][z]=I:y[w][z]=I.clone().lerp(R,z/k)}for(let w=0;w<T;w++)for(let I=0;I<2*(T-w)-1;I++){let R=Math.floor(I/2);I%2===0?(p(y[w][R+1]),p(y[w+1][R]),p(y[w][R])):(p(y[w][R+1]),p(y[w+1][R+1]),p(y[w+1][R]))}}function l(v){let x=new U;for(let S=0;S<r.length;S+=3)x.x=r[S+0],x.y=r[S+1],x.z=r[S+2],x.normalize().multiplyScalar(v),r[S+0]=x.x,r[S+1]=x.y,r[S+2]=x.z}function c(){let v=new U;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let S=g(v)/2/Math.PI+.5,E=_(v)/Math.PI+.5;o.push(S,1-E)}m(),f()}function f(){for(let v=0;v<o.length;v+=6){let x=o[v+0],S=o[v+2],E=o[v+4],T=Math.max(x,S,E),y=Math.min(x,S,E);T>.9&&y<.1&&(x<.2&&(o[v+0]+=1),S<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function p(v){r.push(v.x,v.y,v.z)}function u(v,x){let S=v*3;x.x=e[S+0],x.y=e[S+1],x.z=e[S+2]}function m(){let v=new U,x=new U,S=new U,E=new U,T=new Ee,y=new Ee,w=new Ee;for(let I=0,R=0;I<r.length;I+=9,R+=6){v.set(r[I+0],r[I+1],r[I+2]),x.set(r[I+3],r[I+4],r[I+5]),S.set(r[I+6],r[I+7],r[I+8]),T.set(o[R+0],o[R+1]),y.set(o[R+2],o[R+3]),w.set(o[R+4],o[R+5]),E.copy(v).add(x).add(S).divideScalar(3);let k=g(E);b(T,R+0,v,k),b(y,R+2,x,k),b(w,R+4,S,k)}}function b(v,x,S,E){E<0&&v.x===1&&(o[x]=v.x-1),S.x===0&&S.z===0&&(o[x]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function _(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,h=r-1,l;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)h=s-1;else{h=s;break}if(s=h,i[s]===o)return s/(r-1);let c=i[s],p=i[s+1]-c,u=(o-c)/p;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new Ee:new U);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,s=[],r=[],o=[],a=new U,h=new rt;for(let u=0;u<=e;u++){let m=u/e;s[u]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,c=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);c<=l&&(l=c,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(st(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(h.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(st(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let m=1;m<=e;m++)r[m].applyMatrix4(h.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ro=class extends $n{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new Ee){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,h=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=h-this.aX,u=l-this.aY;h=p*c-u*f+this.aX,l=p*f+u*c+this.aY}return i.set(h,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xl=class extends Ro{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Lu(){let n=0,e=0,t=0,i=0;function s(r,o,a,h){n=r,e=a,t=-3*r+3*o-2*a-h,i=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,l){s(o,a,l*(a-r),l*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,l,c,f){let p=(o-r)/l-(a-r)/(l+c)+(a-o)/c,u=(a-o)/c-(h-o)/(c+f)+(h-a)/f;p*=c,u*=c,s(o,a,p,u)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var $f=new U,Yf=new U,Xc=new Lu,$c=new Lu,Yc=new Lu,Ar=class extends $n{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let l,c;this.closed||a>0?l=s[(a-1)%r]:(Yf.subVectors(s[0],s[1]).add(s[0]),l=Yf);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:($f.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=$f),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),u),b=Math.pow(f.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(c),u);b<1e-4&&(b=1),m<1e-4&&(m=b),g<1e-4&&(g=b),Xc.initNonuniformCatmullRom(l.x,f.x,p.x,c.x,m,b,g),$c.initNonuniformCatmullRom(l.y,f.y,p.y,c.y,m,b,g),Yc.initNonuniformCatmullRom(l.z,f.z,p.z,c.z,m,b,g)}else this.curveType==="catmullrom"&&(Xc.initCatmullRom(l.x,f.x,p.x,c.x,this.tension),$c.initCatmullRom(l.y,f.y,p.y,c.y,this.tension),Yc.initCatmullRom(l.z,f.z,p.z,c.z,this.tension));return i.set(Xc.calc(h),$c.calc(h),Yc.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function qf(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,h=n*a;return(2*t-2*i+r+o)*h+(-3*t+3*i-2*r-o)*a+r*n+t}function v0(n,e){let t=1-n;return t*t*e}function w0(n,e){return 2*(1-n)*n*e}function b0(n,e){return n*n*e}function co(n,e,t,i){return v0(n,e)+w0(n,t)+b0(n,i)}function x0(n,e){let t=1-n;return t*t*t*e}function M0(n,e){let t=1-n;return 3*t*t*n*e}function S0(n,e){return 3*(1-n)*n*n*e}function T0(n,e){return n*n*n*e}function uo(n,e,t,i,s){return x0(n,e)+M0(n,t)+S0(n,i)+T0(n,s)}var Ml=class extends $n{constructor(e=new Ee,t=new Ee,i=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ee){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(uo(e,s.x,r.x,o.x,a.x),uo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sl=class extends $n{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(uo(e,s.x,r.x,o.x,a.x),uo(e,s.y,r.y,o.y,a.y),uo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tl=class extends $n{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends $n{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends $n{constructor(e=new Ee,t=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ee){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(co(e,s.x,r.x,o.x),co(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ls=class extends $n{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(co(e,s.x,r.x,o.x),co(e,s.y,r.y,o.y),co(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],l=s[o],c=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(qf(a,h.x,l.x,c.x,f.x),qf(a,h.y,l.y,c.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},E0=Object.freeze({__proto__:null,ArcCurve:xl,CatmullRomCurve3:Ar,CubicBezierCurve:Ml,CubicBezierCurve3:Sl,EllipseCurve:Ro,LineCurve:Tl,LineCurve3:El,QuadraticBezierCurve:Al,QuadraticBezierCurve3:Ls,SplineCurve:Cl});var Cr=class n extends Co{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Io=class n extends Co{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ns=class n extends Nt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),h=Math.floor(s),l=a+1,c=h+1,f=e/a,p=t/h,u=[],m=[],b=[],g=[];for(let _=0;_<c;_++){let v=_*p-o;for(let x=0;x<l;x++){let S=x*f-r;m.push(S,-v,0),b.push(0,0,1),g.push(x/a),g.push(1-_/h)}}for(let _=0;_<h;_++)for(let v=0;v<a;v++){let x=v+l*_,S=v+l*(_+1),E=v+1+l*(_+1),T=v+1+l*_;u.push(x,S,T),u.push(S,E,T)}this.setIndex(u),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(b,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var zi=class n extends Nt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let h=Math.min(o+a,Math.PI),l=0,c=[],f=new U,p=new U,u=[],m=[],b=[],g=[];for(let _=0;_<=i;_++){let v=[],x=_/i,S=o+x*a,E=e*Math.cos(S),T=Math.sqrt(e*e-E*E),y=0;_===0&&o===0?y=.5/t:_===i&&h===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let I=w/t,R=s+I*r;f.x=-T*Math.cos(R),f.y=E,f.z=T*Math.sin(R),m.push(f.x,f.y,f.z),p.copy(f).normalize(),b.push(p.x,p.y,p.z),g.push(I+y,1-x),v.push(l++)}c.push(v)}for(let _=0;_<i;_++)for(let v=0;v<t;v++){let x=c[_][v+1],S=c[_][v],E=c[_+1][v],T=c[_+1][v+1];(_!==0||o>0)&&u.push(x,S,T),(_!==i-1||h<Math.PI)&&u.push(S,E,T)}this.setIndex(u),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(b,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Po=class n extends Nt{constructor(e=new Ls(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,h=new U,l=new Ee,c=new U,f=[],p=[],u=[],m=[];b(),this.setIndex(m),this.setAttribute("position",new $e(f,3)),this.setAttribute("normal",new $e(p,3)),this.setAttribute("uv",new $e(u,2));function b(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),v(),_()}function g(x){c=e.getPointAt(x/t,c);let S=o.normals[x],E=o.binormals[x];for(let T=0;T<=s;T++){let y=T/s*Math.PI*2,w=Math.sin(y),I=-Math.cos(y);h.x=I*S.x+w*E.x,h.y=I*S.y+w*E.y,h.z=I*S.z+w*E.z,h.normalize(),p.push(h.x,h.y,h.z),a.x=c.x+i*h.x,a.y=c.y+i*h.y,a.z=c.z+i*h.z,f.push(a.x,a.y,a.z)}}function _(){for(let x=1;x<=t;x++)for(let S=1;S<=s;S++){let E=(s+1)*(x-1)+(S-1),T=(s+1)*x+(S-1),y=(s+1)*x+S,w=(s+1)*(x-1)+S;m.push(E,T,w),m.push(T,y,w)}}function v(){for(let x=0;x<=t;x++)for(let S=0;S<=s;S++)l.x=x/t,l.y=S/s,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new E0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Bs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(jf(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(jf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function dn(n){let e={};for(let t=0;t<n.length;t++){let i=Bs(n[t]);for(let s in i)e[s]=i[s]}return e}function jf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function A0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Nu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Wp={clone:Bs,merge:dn},C0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C0,this.fragmentShader=R0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=A0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new et().fromArray(s.value);break;case"m4":this.uniforms[i].value=new rt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Rl=class extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ft=class extends Oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ih,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Xl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Il=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pl=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function tl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var rs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dl=class extends rs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zc,endingEnd:Zc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kc:r=e,a=2*t-i;break;case Jc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(h===void 0)switch(this.getSettings_().endingEnd){case Kc:o=e,h=2*i-t;break;case Jc:o=1,h=i+s[1]-s[0];break;default:o=e-1,h=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(h-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,l=h-a,c=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,m=(i-t)/(s-t),b=m*m,g=b*m,_=-p*g+2*p*b-p*m,v=(1+p)*g+(-1.5-2*p)*b+(-.5+p)*m+1,x=(-1-u)*g+(1.5+u)*b+.5*m,S=u*g-u*b;for(let E=0;E!==a;++E)r[E]=_*o[c+E]+v*o[l+E]+x*o[h+E]+S*o[f+E];return r}},Ll=class extends rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,l=h-a,c=(i-t)/(s-t),f=1-c;for(let p=0;p!==a;++p)r[p]=o[l+p]*f+o[h+p]*c;return r}},Nl=class extends rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kl=class extends rs{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,l=h-a,c=this.inTangents,f=this.outTangents;if(!c||!f){let m=(i-t)/(s-t),b=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*b+o[h+g]*m;return r}let p=a*2,u=e-1;for(let m=0;m!==a;++m){let b=o[l+m],g=o[h+m],_=u*p+m*2,v=f[_],x=f[_+1],S=e*p+m*2,E=c[S],T=c[S+1],y=P0(i,t,v,E,s);r[m]=Xp(y,b,x,T,g)}return r}};function Xp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function I0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function P0(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Xp(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let h=I0(r,e,t,i,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-a/h))}return r}var zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mr(t,this.TimeBufferType),this.values=mr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:mr(e.times,Array),values:mr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),tl(e.settings)&&(i.settings={inTangents:mr(e.settings.inTangents,Array),outTangents:mr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new kl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fo:t=this.InterpolantFactoryMethodDiscrete;break;case gl:t=this.InterpolantFactoryMethodLinear;break;case rl:t=this.InterpolantFactoryMethodSmooth;break;case jc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return gl;case this.InterpolantFactoryMethodSmooth:return rl;case this.InterpolantFactoryMethodBezier:return jc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;tl(this.settings)&&(Zf(this.settings.inTangents,e),Zf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;tl(this.settings)&&(Kf(this.settings.inTangents,e),Kf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let h=i[a];if(typeof h=="number"&&isNaN(h)){je("KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){je("KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(s!==void 0&&Ug(s))for(let a=0,h=s.length;a!==h;++a){let l=s[a];if(isNaN(l)){je("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===rl,r=e.length-1,o=1;for(let a=1;a<r;++a){let h=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(s)h=!0;else{let f=a*i,p=f-i,u=f+i;for(let m=0;m!==i;++m){let b=t[f+m];if(b!==t[p+m]||b!==t[u+m]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];let f=a*i,p=o*i;for(let u=0;u!==i;++u)t[p+u]=t[f+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,h=o*i,l=0;l!==i;++l)t[h+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,tl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Kf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=gl;var os=class extends zn{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=fo;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}};Fl.prototype.ValueTypeName="color";var Ul=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}};Ul.prototype.ValueTypeName="number";var Ol=class extends rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(i-t)/(s-t),l=e*a;for(let c=l+a;l!==c;l+=4)kt.slerpFlat(r,0,o,l-a,o,l,h);return r}},Do=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}};Do.prototype.ValueTypeName="quaternion";Do.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends zn{constructor(e,t,i){super(e,t,i)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=fo;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}};Bl.prototype.ValueTypeName="vector";var zl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,h,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,f){return l.push(c,f),this},this.removeHandler=function(c){let f=l.indexOf(c);return f!==-1&&l.splice(f,2),this},this.getHandler=function(c){for(let f=0,p=l.length;f<p;f+=2){let u=l[f],m=l[f+1];if(u.global&&(u.lastIndex=0),u.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$p=new zl,Hl=class{constructor(e){this.manager=e!==void 0?e:$p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lo=class extends wn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},No=class extends Lo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},qc=new rt,Jf=new U,Qf=new U,Gl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Jf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jf),Qf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){qc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(qc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,h=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===wr||e.reversedDepth?t.set(.5*o,0,0,.5*o+h,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+h,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nl=new U,il=new kt,hi=new U,ko=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nl,il,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(nl,il,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ts=new U,ep=new Ee,tp=new Ee,_n=class extends ko{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,ep,tp),t.subVectors(tp,ep)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*i/l,s*=o.width/h,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Fo=class extends ko{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=c*this.view.offsetY,h=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eu=class extends Gl{constructor(){super(new Fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Uo=class extends Lo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new eu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var gr=-90,yr=1,Rr=class extends wn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(gr,yr,e,t);s.layers=this.layers,this.add(s);let r=new _n(gr,yr,e,t);r.layers=this.layers,this.add(r);let o=new _n(gr,yr,e,t);o.layers=this.layers,this.add(o);let a=new _n(gr,yr,e,t);a.layers=this.layers,this.add(a);let h=new _n(gr,yr,e,t);h.layers=this.layers,this.add(h);let l=new _n(gr,yr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,h]=t;for(let l of t)this.remove(l);if(e===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===wr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,l,c]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(f,p,u),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Vl=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ku="\\[\\]\\.:\\/",D0=new RegExp("["+ku+"]","g"),Fu="[^"+ku+"]",L0="[^"+ku.replace("\\.","")+"]",N0=/((?:WC+[\/:])*)/.source.replace("WC",Fu),k0=/(WCOD+)?/.source.replace("WCOD",L0),F0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),U0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),O0=new RegExp("^"+N0+k0+F0+U0+"$"),B0=["material","materials","bones","map"],sl=["__proto__","constructor","prototype"],tu=class{constructor(e,t,i){let s=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(D0,"")}static parseTrackName(e){let t=O0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);B0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let h=i(a.children);if(h)return h}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(sl.includes(i)||sl.includes(t.objectIndex)||sl.includes(s)||sl.includes(r)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=tu;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zx=new Float32Array(1);var np=new rt,Oo=class{constructor(e,t,i=0,s=1/0){this.ray=new ns(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return np.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(np),this}intersectObject(e,t=!0,i=[]){return nu(e,this,i,t),i.sort(ip),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)nu(e[s],this,i,t);return i.sort(ip),i}};function ip(n,e){return n.distance-e.distance}function nu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)nu(r[o],e,t,!0)}}var Ir=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=st(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(st(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Gu=class Gu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Gu.prototype.isMatrix2=!0;var iu=Gu;var Bo=class extends ei{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Uu(n,e,t,i){let s=z0(i);switch(t){case Mu:return n*e;case Zl:return n*e/s.components*s.byteLength;case Kl:return n*e/s.components*s.byteLength;case ds:return n*e*2/s.components*s.byteLength;case Jl:return n*e*2/s.components*s.byteLength;case Su:return n*e*3/s.components*s.byteLength;case ii:return n*e*4/s.components*s.byteLength;case Ql:return n*e*4/s.components*s.byteLength;case Vo:case Wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xo:case $o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case th:case ih:return Math.max(n,16)*Math.max(e,8)/4;case eh:case nh:return Math.max(n,8)*Math.max(e,8)/2;case sh:case rh:case ah:case lh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oh:case Yo:case hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case fh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case mh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case gh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _h:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case vh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case bh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case xh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Mh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Sh:case Th:case Eh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ah:case Ch:return Math.ceil(n/4)*Math.ceil(e/4)*8;case qo:case Rh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function z0(n){switch(n){case Mn:case vu:return{byteLength:1,components:1};case Lr:case wu:case ni:return{byteLength:2,components:1};case ql:case jl:return{byteLength:2,components:4};case ti:case Yl:case Hn:return{byteLength:4,components:1};case bu:case xu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function pm(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function G0(n){let e=new WeakMap;function t(h,l){let c=h.array,f=h.usage,p=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,f),h.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:h.version,size:p}}function i(h,l,c){let f=l.array,p=l.updateRanges;if(n.bindBuffer(c,h),p.length===0)n.bufferSubData(c,0,f);else{p.sort(s);let u=0;for(let m=1;m<p.length;m++){let b=p[u],g=p[m];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++u,p[u]=g)}p.length=u+1;for(let m=0,b=p.length;m<b;m++){let g=p[m];n.bufferSubData(c,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(h,l){return h.start-l.start}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let l=e.get(h);l&&(n.deleteBuffer(l.buffer),e.delete(h))}function a(h,l){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let f=e.get(h);(!f||f.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let c=e.get(h);if(c===void 0)e.set(h,t(h,l));else if(c.version<h.version){if(c.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,h,l),c.version=h.version}}return{get:r,remove:o,update:a}}var V0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,X0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,K0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,J0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ey=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ty=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ny=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,iy=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,uy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,dy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,fy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,py=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,my=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_y="gl_FragColor = linearToOutputTexel( gl_FragColor );",vy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,by=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,My=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ty=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ey=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ay=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ry=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Iy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Py=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ly=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ny=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ky=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Oy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,By=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,zy=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Hy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$y=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ky=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Jy=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,i_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,r_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,a_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,l_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,d_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,__=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,E_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,A_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,C_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,I_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,D_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,F_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,U_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,H_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,j_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Z_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,K_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,tv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,iv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ov=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,av=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,hv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,fv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,yv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_v=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ot={alphahash_fragment:V0,alphahash_pars_fragment:W0,alphamap_fragment:X0,alphamap_pars_fragment:$0,alphatest_fragment:Y0,alphatest_pars_fragment:q0,aomap_fragment:j0,aomap_pars_fragment:Z0,batching_pars_vertex:K0,batching_vertex:J0,begin_vertex:Q0,beginnormal_vertex:ey,bsdfs:ty,iridescence_fragment:ny,bumpmap_pars_fragment:iy,clipping_planes_fragment:sy,clipping_planes_pars_fragment:ry,clipping_planes_pars_vertex:oy,clipping_planes_vertex:ay,color_fragment:ly,color_pars_fragment:hy,color_pars_vertex:cy,color_vertex:uy,common:dy,defaultnormal_vertex:fy,displacementmap_pars_vertex:py,displacementmap_vertex:my,emissivemap_fragment:gy,emissivemap_pars_fragment:yy,colorspace_fragment:_y,colorspace_pars_fragment:vy,envmap_fragment:wy,envmap_common_pars_fragment:by,envmap_pars_fragment:xy,envmap_pars_vertex:My,envmap_physical_pars_fragment:Ny,envmap_vertex:Sy,fog_vertex:Ty,fog_pars_vertex:Ey,fog_fragment:Ay,fog_pars_fragment:Cy,gradientmap_pars_fragment:Ry,lightmap_pars_fragment:Iy,lights_lambert_fragment:Py,lights_lambert_pars_fragment:Dy,lights_pars_begin:Ly,lights_toon_fragment:ky,lights_toon_pars_fragment:Fy,lights_phong_fragment:Uy,lights_phong_pars_fragment:Oy,lights_physical_fragment:By,lights_physical_pars_fragment:zy,lights_fragment_begin:Hy,lights_fragment_maps:Gy,lights_fragment_end:Vy,lightprobes_pars_fragment:Wy,logdepthbuf_fragment:Xy,logdepthbuf_pars_fragment:$y,logdepthbuf_pars_vertex:Yy,logdepthbuf_vertex:qy,map_fragment:jy,map_pars_fragment:Zy,map_particle_fragment:Ky,map_particle_pars_fragment:Jy,metalnessmap_fragment:Qy,metalnessmap_pars_fragment:e_,morphinstance_vertex:t_,morphcolor_vertex:n_,morphnormal_vertex:i_,morphtarget_pars_vertex:s_,morphtarget_vertex:r_,normal_fragment_begin:o_,normal_fragment_maps:a_,normal_pars_fragment:l_,normal_pars_vertex:h_,normal_vertex:c_,normalmap_pars_fragment:u_,clearcoat_normal_fragment_begin:d_,clearcoat_normal_fragment_maps:f_,clearcoat_pars_fragment:p_,iridescence_pars_fragment:m_,opaque_fragment:g_,packing:y_,premultiplied_alpha_fragment:__,project_vertex:v_,dithering_fragment:w_,dithering_pars_fragment:b_,roughnessmap_fragment:x_,roughnessmap_pars_fragment:M_,shadowmap_pars_fragment:S_,shadowmap_pars_vertex:T_,shadowmap_vertex:E_,shadowmask_pars_fragment:A_,skinbase_vertex:C_,skinning_pars_vertex:R_,skinning_vertex:I_,skinnormal_vertex:P_,specularmap_fragment:D_,specularmap_pars_fragment:L_,tonemapping_fragment:N_,tonemapping_pars_fragment:k_,transmission_fragment:F_,transmission_pars_fragment:U_,uv_pars_fragment:O_,uv_pars_vertex:B_,uv_vertex:z_,worldpos_vertex:H_,background_vert:G_,background_frag:V_,backgroundCube_vert:W_,backgroundCube_frag:X_,cube_vert:$_,cube_frag:Y_,depth_vert:q_,depth_frag:j_,distance_vert:Z_,distance_frag:K_,equirect_vert:J_,equirect_frag:Q_,linedashed_vert:ev,linedashed_frag:tv,meshbasic_vert:nv,meshbasic_frag:iv,meshlambert_vert:sv,meshlambert_frag:rv,meshmatcap_vert:ov,meshmatcap_frag:av,meshnormal_vert:lv,meshnormal_frag:hv,meshphong_vert:cv,meshphong_frag:uv,meshphysical_vert:dv,meshphysical_frag:fv,meshtoon_vert:pv,meshtoon_frag:mv,points_vert:gv,points_frag:yv,shadow_vert:_v,shadow_frag:vv,sprite_vert:wv,sprite_frag:bv},Jo=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new To(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ss(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:ks});r.uniforms.tEquirect.value=t;let o=new Et(s,r),a=t.minFilter;return t.minFilter===Us&&(t.minFilter=vn),new Rr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Lh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Rr(1,10,null),this._boxMesh=new Et(new ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Hi||e.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=qp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Nh(n,e,t){return new Jo(n,{minFilter:Us,generateMipmaps:e,type:ni,colorSpace:po,depthBuffer:t})}function Fr(n,e,t){return new an({name:n,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:nn,blending:ks,depthTest:!1,depthWrite:!1})}function Yp(n){return Fr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function qp(n){return Fr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xv=256,jp=256,Mv=512,Xu=class{constructor(e){this._cubeMapGenerator=new Lh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(jo(6/r),16),xv),a=Math.min(2*o,jp),h=2/a,l=2/o,c=Math.max(Math.sqrt(Math.max(r*r-l*l/3-h*h/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Nh(o,!1,!1),i.texture.minFilter=vn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Sv());let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(c*c),p.level.value=Math.log2(f.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*c/h):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Hi||e.mapping===us?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(jo(s),jp),Mv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Sv(){return Fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ae={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},vi={basic:{uniforms:dn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:dn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:dn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:dn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:dn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new We(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:dn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:dn([Ae.points,Ae.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:dn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:dn([Ae.common,Ae.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:dn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:dn([Ae.sprite,Ae.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:dn([Ae.common,Ae.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:dn([Ae.lights,Ae.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};vi.physical={uniforms:dn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Ph={r:0,b:0,g:0},Tv=new rt,mm=new et;mm.set(-1,0,0,0,1,0,0,0,1);function Ev(n,e,t,i,s,r){let o=new We(0),a=s===!0?0:1,h,l,c=null,f=0,p=null,u=new WeakMap,m=null;function b(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let y=T.mapping;(y===Hi||y===us||y===Ho||y===Go)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(E):T=e.get(T)}return T}function g(E){let T=E.background,y=u.get(E);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},u.set(E,y));let w=E.backgroundBlurriness;if(y.texture!==T||y.version!==T.pmremVersion||y.blurriness!==w){let I=T.image;if(!(I&&(T.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new Xu(n)),y.renderTarget=m.fromTexture(T,w,y.renderTarget),y.texture!==T&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),T.addEventListener("dispose",y.onTextureDispose),y.texture=T),y.version=T.pmremVersion,y.blurriness=w}return y.renderTarget.texture}function _(E){let T=!1,y=b(E);y===null?x(o,a):y&&y.isColor&&(x(y,1),T=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(E,T){let y=b(T);y&&y.isCubeTexture?(l===void 0&&(l=new Et(new ss(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Bs(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mm),l.material.toneMapped=ht.getTransfer(y.colorSpace)!==xt,(c!==y||f!==y.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,c=y,f=y.version,p=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new Et(new Ns(2,2),new an({name:"BackgroundMaterial",uniforms:Bs(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.toneMapped=ht.getTransfer(y.colorSpace)!==xt,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||f!==y.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,c=y,f=y.version,p=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null))}function x(E,T){E.getRGB(Ph,Nu(n)),t.buffers.color.setClear(Ph.r,Ph.g,Ph.b,T,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),u=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(E,T=1){o.set(E),a=T,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,x(o,a)},render:_,addToRenderList:v,dispose:S}}function Av(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(k,z,F,B,V){let Q=!1,$=f(k,B,F,z);r!==$&&(r=$,l(r.object)),Q=u(k,B,F,V),Q&&m(k,B,F,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,S(k,z,F,B),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function h(){return n.createVertexArray()}function l(k){return n.bindVertexArray(k)}function c(k){return n.deleteVertexArray(k)}function f(k,z,F,B){let V=B.wireframe===!0,Q=i[z.id];Q===void 0&&(Q={},i[z.id]=Q);let $=k.isInstancedMesh===!0?k.id:0,ce=Q[$];ce===void 0&&(ce={},Q[$]=ce);let Z=ce[F.id];Z===void 0&&(Z={},ce[F.id]=Z);let ie=Z[V];return ie===void 0&&(ie=p(h()),Z[V]=ie),ie}function p(k){let z=[],F=[],B=[];for(let V=0;V<t;V++)z[V]=0,F[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:F,attributeDivisors:B,object:k,attributes:{},index:null}}function u(k,z,F,B){let V=r.attributes,Q=z.attributes,$=0,ce=F.getAttributes();for(let Z in ce)if(ce[Z].location>=0){let me=V[Z],be=Q[Z];if(be===void 0&&(Z==="instanceMatrix"&&k.instanceMatrix&&(be=k.instanceMatrix),Z==="instanceColor"&&k.instanceColor&&(be=k.instanceColor)),me===void 0||me.attribute!==be||be&&me.data!==be.data)return!0;$++}return r.attributesNum!==$||r.index!==B}function m(k,z,F,B){let V={},Q=z.attributes,$=0,ce=F.getAttributes();for(let Z in ce)if(ce[Z].location>=0){let me=Q[Z];me===void 0&&(Z==="instanceMatrix"&&k.instanceMatrix&&(me=k.instanceMatrix),Z==="instanceColor"&&k.instanceColor&&(me=k.instanceColor));let be={};be.attribute=me,me&&me.data&&(be.data=me.data),V[Z]=be,$++}r.attributes=V,r.attributesNum=$,r.index=B}function b(){let k=r.newAttributes;for(let z=0,F=k.length;z<F;z++)k[z]=0}function g(k){_(k,0)}function _(k,z){let F=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;F[k]=1,B[k]===0&&(n.enableVertexAttribArray(k),B[k]=1),V[k]!==z&&(n.vertexAttribDivisor(k,z),V[k]=z)}function v(){let k=r.newAttributes,z=r.enabledAttributes;for(let F=0,B=z.length;F<B;F++)z[F]!==k[F]&&(n.disableVertexAttribArray(F),z[F]=0)}function x(k,z,F,B,V,Q,$){$===!0?n.vertexAttribIPointer(k,z,F,V,Q):n.vertexAttribPointer(k,z,F,B,V,Q)}function S(k,z,F,B){b();let V=B.attributes,Q=F.getAttributes(),$=z.defaultAttributeValues;for(let ce in Q){let Z=Q[ce];if(Z.location>=0){let ie=V[ce];if(ie===void 0&&(ce==="instanceMatrix"&&k.instanceMatrix&&(ie=k.instanceMatrix),ce==="instanceColor"&&k.instanceColor&&(ie=k.instanceColor)),ie!==void 0){let me=ie.normalized,be=ie.itemSize,Oe=e.get(ie);if(Oe===void 0)continue;let ae=Oe.buffer,xe=Oe.type,Ce=Oe.bytesPerElement,Ge=xe===n.INT||xe===n.UNSIGNED_INT||ie.gpuType===Yl;if(ie.isInterleavedBufferAttribute){let Me=ie.data,He=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,it=ie.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Fe=0;Fe<Z.locationSize;Fe++)_(Z.location+Fe,Me.meshPerAttribute);k.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Fe=0;Fe<Z.locationSize;Fe++)g(Z.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let Fe=0;Fe<Z.locationSize;Fe++)x(Z.location+Fe,be/Z.locationSize,xe,me,He*Ce,(it+be/Z.locationSize*Fe)*Ce,Ge)}else{if(ie.isInstancedBufferAttribute){for(let Me=0;Me<Z.locationSize;Me++)_(Z.location+Me,ie.meshPerAttribute);k.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Me=0;Me<Z.locationSize;Me++)g(Z.location+Me);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let Me=0;Me<Z.locationSize;Me++)x(Z.location+Me,be/Z.locationSize,xe,me,be*Ce,be/Z.locationSize*Me*Ce,Ge)}}else if($!==void 0){let me=$[ce];if(me!==void 0)switch(me.length){case 2:n.vertexAttrib2fv(Z.location,me);break;case 3:n.vertexAttrib3fv(Z.location,me);break;case 4:n.vertexAttrib4fv(Z.location,me);break;default:n.vertexAttrib1fv(Z.location,me)}}}}v()}function E(){I();for(let k in i){let z=i[k];for(let F in z){let B=z[F];for(let V in B){let Q=B[V];for(let $ in Q)c(Q[$].object),delete Q[$];delete B[V]}}delete i[k]}}function T(k){if(i[k.id]===void 0)return;let z=i[k.id];for(let F in z){let B=z[F];for(let V in B){let Q=B[V];for(let $ in Q)c(Q[$].object),delete Q[$];delete B[V]}}delete i[k.id]}function y(k){for(let z in i){let F=i[z];for(let B in F){let V=F[B];if(V[k.id]===void 0)continue;let Q=V[k.id];for(let $ in Q)c(Q[$].object),delete Q[$];delete V[k.id]}}}function w(k){for(let z in i){let F=i[z],B=k.isInstancedMesh===!0?k.id:0,V=F[B];if(V!==void 0){for(let Q in V){let $=V[Q];for(let ce in $)c($[ce].object),delete $[ce];delete V[Q]}delete F[B],Object.keys(F).length===0&&delete i[z]}}}function I(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:b,enableAttribute:g,disableUnusedAttributes:v}}function Cv(n,e,t){let i;function s(h){i=h}function r(h,l){n.drawArrays(i,h,l),t.update(l,i,1)}function o(h,l,c){c!==0&&(n.drawArraysInstanced(i,h,l,c),t.update(l,i,c))}function a(h,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,l,0,c);let p=0;for(let u=0;u<c;u++)p+=l[u];t.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Rv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==ii&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let w=y===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Mn&&y!==Hn&&!w&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function h(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=h(l);c!==l&&(Ze("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:S,maxSamples:E,samples:T}}function Iv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new yn,a=new et,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||i!==0||s;return s=p,i=f.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=c(f,p,0)},this.setState=function(f,p,u){let m=f.clippingPlanes,b=f.clipIntersection,g=f.clipShadows,_=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?c(null):l();else{let v=r?0:i,x=v*4,S=_.clippingState||null;h.value=S,S=c(m,p,x,u);for(let E=0;E!==x;++E)S[E]=t[E];_.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){h.value!==t&&(h.value=t,h.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,p,u,m){let b=f!==null?f.length:0,g=null;if(b!==0){if(g=h.value,m!==!0||g===null){let _=u+b*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<_)&&(g=new Float32Array(_));for(let x=0,S=u;x!==b;++x,S+=4)o.copy(f[x]).applyMatrix4(v,a),o.normal.toArray(g,S),g[S+3]=o.constant}h.value=g,h.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var Zp=256,Pv=3,Dv=20,gm=256,ym=16,Lv=3,Nv=new U,kv=new We,kh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Nv}=r,h=this._renderer;this._setSize(o);let l=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let f=h.autoClear,p=h.autoClearColor,u=h.autoClearDepth,m=h.autoClearStencil,b=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,b===null&&(e.background=h.getClearColor(kv));let g=new Rr(i,s,c);return g.position.copy(a),g.update(h,e),h.autoClear=f,h.autoClearColor=p,h.autoClearDepth=u,h.autoClearStencil=m,e.background=b,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zp,jo(e))}_fromTexture(e,t){e.mapping===Hi||e.mapping===us?this._setSize(e.image.length===0?Zp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Nh(e,!1,!1),i=Math.log2(e)-Pv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Nh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Fv(),this._integrationMaterial=Uv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ym);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Lv)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let h=a>0?Math.log2(t)+.5*Math.log2(6/(gm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=h,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ov());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Fv(){return Fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Uv(){return Fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ym}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ov(){return Fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Bv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(p,u=!1){return p==null?null:u?o(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===Ho||u===Go)if(e.has(p)){let m=e.get(p).texture;return a(m,p.mapping)}else{let m=p.image;if(m&&m.height>0){let b=new Jo(m.height);return b.fromEquirectangularTexture(n,p),e.set(p,b),p.addEventListener("dispose",l),a(b.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,m=u===Ho||u===Go,b=u===Hi||u===us;if(m||b){let g=t.get(p),_=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==_)return i===null&&(i=new kh(n)),g=m?i.fromEquirectangular(p,g):i.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,t.set(p,g),g.texture;if(g!==void 0)return g.texture;{let v=p.image;return m&&v&&v.height>0||b&&v&&h(v)?(i===null&&(i=new kh(n)),g=m?i.fromEquirectangular(p):i.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,t.set(p,g),p.addEventListener("dispose",c),g.texture):null}}}return p}function a(p,u){return u===Ho?p.mapping=Hi:u===Go&&(p.mapping=us),p}function h(p){let u=0,m=6;for(let b=0;b<m;b++)p[b]!==void 0&&u++;return u===m}function l(p){let u=p.target;u.removeEventListener("dispose",l);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function c(p){let u=p.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function zv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ui("WebGLRenderer: "+i+" extension not supported."),s}}}function Hv(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){h(m.target)}function h(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let b=r.get(m);b&&(e.remove(b),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),t.memory.geometries++),b}function c(m){let b=m.attributes;for(let g in b)e.update(b[g],n.ARRAY_BUFFER)}function f(m){let b=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let v=b!==null?b.count:g.count-1,x=g.count>=65535?xo:bo,S=new x(Math.ceil(v/3)*6,1),E=S.array;if(b!==null){let y=b.array;_=b.version;for(let w=0,I=0;w<v;w+=3){let R=y[w+0],k=y[w+1],z=y[w+2];E[I++]=R,E[I++]=k,E[I++]=k,E[I++]=z,E[I++]=z,E[I++]=R}}else{_=g.version;for(let y=0,w=0;y<v;y+=3){let I=y+0,R=y+1,k=y+2;E[w++]=I,E[w++]=R,E[w++]=R,E[w++]=k,E[w++]=k,E[w++]=I}}S.version=_;let T=r.get(m);T&&e.remove(T),r.set(m,S)}function p(m){let b=r.get(m);if(b){let g=m.index;g!==null&&b.version<g.version&&f(m)}else f(m);return r.get(m)}function u(){for(let m in s){let b=s[m].deref();b!==void 0&&h(b)}}return{get:l,update:c,getWireframeAttribute:p,dispose:u}}function Gv(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function h(f,p){n.drawElements(i,p,r,f*o),t.update(p,i,1)}function l(f,p,u){u!==0&&(n.drawElementsInstanced(i,p,r,f*o,u),t.update(p,i,u))}function c(f,p,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,u);let b=0;for(let g=0;g<u;g++)b+=p[g];t.update(b,i,1)}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=l,this.renderMultiDraw=c}function Vv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Wv(n,e,t){let i=new WeakMap,s=new Pt;function r(o,a,h){let l=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0,p=i.get(a);if(p===void 0||p.count!==f){let I=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",I)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;u===!0&&(x=1),m===!0&&(x=2),b===!0&&(x=3);let S=a.attributes.position.count*x,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*E*4*f),y=new yo(T,S,E,f);y.type=Hn,y.needsUpdate=!0;let w=x*4;for(let R=0;R<f;R++){let k=g[R],z=_[R],F=v[R],B=S*E*4*R;for(let V=0;V<k.count;V++){let Q=V*w;u===!0&&(s.fromBufferAttribute(k,V),T[B+Q+0]=s.x,T[B+Q+1]=s.y,T[B+Q+2]=s.z,T[B+Q+3]=0),m===!0&&(s.fromBufferAttribute(z,V),T[B+Q+4]=s.x,T[B+Q+5]=s.y,T[B+Q+6]=s.z,T[B+Q+7]=0),b===!0&&(s.fromBufferAttribute(F,V),T[B+Q+8]=s.x,T[B+Q+9]=s.y,T[B+Q+10]=s.z,T[B+Q+11]=F.itemSize===4?s.w:1)}}p={count:f,texture:y,size:new Ee(S,E)},i.set(a,p),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let u=0;for(let b=0;b<l.length;b++)u+=l[b];let m=a.morphTargetsRelative?1:1-u;h.getUniforms().setValue(n,"morphTargetBaseInfluence",m),h.getUniforms().setValue(n,"morphTargetInfluences",l)}h.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Xv(n,e,t,i,s){let r=new WeakMap;function o(l){let c=s.render.frame,f=l.geometry,p=e.get(l,f);if(r.get(p)!==c&&(e.update(p),r.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",h)===!1&&l.addEventListener("dispose",h),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return p}function a(){r=new WeakMap}function h(l){let c=l.target;c.removeEventListener("dispose",h),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}var $v={[cu]:"LINEAR_TONE_MAPPING",[uu]:"REINHARD_TONE_MAPPING",[du]:"CINEON_TONE_MAPPING",[fu]:"ACES_FILMIC_TONE_MAPPING",[mu]:"AGX_TONE_MAPPING",[gu]:"NEUTRAL_TONE_MAPPING",[pu]:"CUSTOM_TONE_MAPPING"};function Yv(n,e,t,i,s,r){let o=new Un(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,h=null,l=null,c=new Nt;c.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new $e([0,2,0,0,2,0],2));let f=new Rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new Et(c,f),u=new Fo(-1,1,1,-1,0,1),m=null,b=null,g=!1,_,v=null,x=[],S=!1,E=performance.now();this.setSize=function(T,y){o.setSize(T,y),a!==null&&a.setSize(T,y),h!==null&&h.setSize(T,y);for(let w=0;w<x.length;w++){let I=x[w];I.setSize&&I.setSize(T,y)}},this.setEffects=function(T){x=T,S=x.length>0&&x[0].isRenderPass===!0;let y=o.width,w=o.height;x.length>0&&a===null&&(a=new Un(y,w,{type:ni,depthBuffer:!1,stencilBuffer:!1}),h=new Un(y,w,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&x.some(R=>R.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&l===null&&(l=new Bi(y,w),r===!0&&(l.format=yi,l.type=Os)),o.dispose(),o.depthTexture=I?l:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let R=0;R<x.length;R++){let k=x[R];k.setSize&&k.setSize(y,w),I&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(l)}},this.begin=function(T,y){if(g||T.toneMapping===gi&&x.length===0)return!1;if(v=y,y!==null){let w=y.width,I=y.height;(o.width!==w||o.height!==I)&&this.setSize(w,I)}return S===!1&&T.setRenderTarget(o),_=T.toneMapping,T.toneMapping=gi,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=_,g=!0;let y=performance.now(),w=(y-E)/1e3;E=y;let I=o,R=a;for(let k=0;k<x.length;k++){let z=x[k];z.enabled!==!1&&(z.render(T,R,I,w),z.needsSwap!==!1&&(I=R,R=R===a?h:a))}if(m!==T.outputColorSpace||b!==T.toneMapping){m=T.outputColorSpace,b=T.toneMapping,f.defines={},ht.getTransfer(m)===xt&&(f.defines.SRGB_TRANSFER="");let k=$v[b];k&&(f.defines[k]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,T.setRenderTarget(v),T.render(p,u),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),h!==null&&h.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}var _m=new xn,vm=new Bi(1,1),wm=new Eo(1),bm=new yo,xm=new vl,Mm=new To,Kp=[],Jp=[],Qp=new Float32Array(16),em=new Float32Array(9),tm=new Float32Array(4);function Ur(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Kp[s];if(r===void 0&&(r=new Float32Array(s),Kp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Uh(n,e){let t=Jp[e];t===void 0&&(t=new Int32Array(e),Jp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function Zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function Kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function Jv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;tm.set(i),n.uniformMatrix2fv(this.addr,!1,tm),Qt(t,i)}}function Qv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;em.set(i),n.uniformMatrix3fv(this.addr,!1,em),Qt(t,i)}}function ew(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;Qp.set(i),n.uniformMatrix4fv(this.addr,!1,Qp),Qt(t,i)}}function tw(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function nw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function iw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function sw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function rw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ow(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function aw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function lw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function Oh(n){return n.version===0&&(n.compareFunction=Au,n.needsUpdate=!0),n}function hw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Oh(vm):r=_m,t.setTexture2D(e||r,s)}function cw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||xm,s)}function uw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Oh(wm):r=Mm,t.setTextureCube(e||r,s)}function dw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||bm,s)}function fw(n){switch(n){case 5126:return qv;case 35664:return jv;case 35665:return Zv;case 35666:return Kv;case 35674:return Jv;case 35675:return Qv;case 35676:return ew;case 5124:case 35670:return tw;case 35667:case 35671:return nw;case 35668:case 35672:return iw;case 35669:case 35673:return sw;case 5125:return rw;case 36294:return ow;case 36295:return aw;case 36296:return lw;case 35678:case 36198:case 36298:case 36306:case 35682:return hw;case 35679:case 36299:case 36307:return cw;case 35680:case 36300:case 36308:case 36293:return uw;case 36289:case 36303:case 36311:case 36292:return dw}}function pw(n,e){n.uniform1fv(this.addr,e)}function mw(n,e){let t=Ur(e,this.size,2);n.uniform2fv(this.addr,t)}function gw(n,e){let t=Ur(e,this.size,3);n.uniform3fv(this.addr,t)}function yw(n,e){let t=Ur(e,this.size,4);n.uniform4fv(this.addr,t)}function _w(n,e){let t=Ur(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function vw(n,e){let t=Ur(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ww(n,e){let t=Ur(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function bw(n,e){n.uniform1iv(this.addr,e)}function xw(n,e){n.uniform2iv(this.addr,e)}function Mw(n,e){n.uniform3iv(this.addr,e)}function Sw(n,e){n.uniform4iv(this.addr,e)}function Tw(n,e){n.uniform1uiv(this.addr,e)}function Ew(n,e){n.uniform2uiv(this.addr,e)}function Aw(n,e){n.uniform3uiv(this.addr,e)}function Cw(n,e){n.uniform4uiv(this.addr,e)}function Rw(n,e,t){let i=this.cache,s=e.length,r=Uh(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Oh(vm):o=_m;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Iw(n,e,t){let i=this.cache,s=e.length,r=Uh(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xm,r[o])}function Pw(n,e,t){let i=this.cache,s=e.length,r=Uh(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Oh(wm):o=Mm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Dw(n,e,t){let i=this.cache,s=e.length,r=Uh(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||bm,r[o])}function Lw(n){switch(n){case 5126:return pw;case 35664:return mw;case 35665:return gw;case 35666:return yw;case 35674:return _w;case 35675:return vw;case 35676:return ww;case 5124:case 35670:return bw;case 35667:case 35671:return xw;case 35668:case 35672:return Mw;case 35669:case 35673:return Sw;case 5125:return Tw;case 36294:return Ew;case 36295:return Aw;case 36296:return Cw;case 35678:case 36198:case 36298:case 36306:case 35682:return Rw;case 35679:case 36299:case 36307:return Iw;case 35680:case 36300:case 36308:case 36293:return Pw;case 36289:case 36303:case 36311:case 36292:return Dw}}var $u=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=fw(t.type)}},Yu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lw(t.type)}},qu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function nm(n,e){n.seq.push(e),n.map[e.id]=e}function Nw(n,e,t){let i=n.name,s=i.length;for(Vu.lastIndex=0;;){let r=Vu.exec(i),o=Vu.lastIndex,a=r[1],h=r[2]==="]",l=r[3];if(h&&(a=a|0),l===void 0||l==="["&&o+2===s){nm(t,l===void 0?new $u(a,n,e):new Yu(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new qu(a),nm(t,f)),t=f}}}var kr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),h=e.getUniformLocation(t,a.name);Nw(a,h,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],h=i[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function im(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var kw=37297,Fw=0;function Uw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var sm=new et;function Ow(n){ht._getMatrix(sm,ht.workingColorSpace,n);let e=`mat3( ${sm.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case mo:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function rm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Uw(n.getShaderSource(e),a)}else return r}function Bw(n,e){let t=Ow(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zw={[cu]:"Linear",[uu]:"Reinhard",[du]:"Cineon",[fu]:"ACESFilmic",[mu]:"AgX",[gu]:"Neutral",[pu]:"Custom"};function Hw(n,e){let t=zw[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dh=new U;function Gw(){ht.getLuminanceCoefficients(Dh);let n=Dh.x.toFixed(4),e=Dh.y.toFixed(4),t=Dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function Ww(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Xw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ko(n){return n!==""}function om(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function am(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $w=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(n){return n.replace($w,Yw)}function Yw(n,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ju(t)}var qw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lm(n){return n.replace(qw,jw)}function jw(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hm(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Zw={[zo]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function Kw(n){return Zw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jw={[us]:"ENVMAP_MODE_REFRACTION"};function Qw(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Jw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var eb={[Xl]:"ENVMAP_BLENDING_MULTIPLY",[Tp]:"ENVMAP_BLENDING_MIX",[Ep]:"ENVMAP_BLENDING_ADD"};function tb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":eb[n.combine]||"ENVMAP_BLENDING_NONE"}function nb(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,h=Kw(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Qw(t),f=tb(t),p=Vw(t),u=Ww(r),m=s.createProgram(),b,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ko).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ko).join(`
`),g.length>0&&(g+=`
`)):(b=[hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),g=[hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?ot.tonemapping_pars_fragment:"",t.toneMapping!==gi?Hw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Bw("linearToOutputTexel",t.outputColorSpace),Gw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ko).join(`
`)),o=ju(o),o=om(o,t),o=am(o,t),a=ju(a),a=om(a,t),a=am(a,t),o=lm(o),a=lm(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,b=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=_+b+o,x=_+g+a,S=im(s,s.VERTEX_SHADER,v),E=im(s,s.FRAGMENT_SHADER,x);s.attachShader(m,S),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(R){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(m)||"",z=s.getShaderInfoLog(S)||"",F=s.getShaderInfoLog(E)||"",B=k.trim(),V=z.trim(),Q=F.trim(),$=!0,ce=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,S,E);else{let Z=rm(s,S,"vertex"),ie=rm(s,E,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+Z+`
`+ie)}else B!==""?Ze("WebGLProgram: Program Info Log:",B):(V===""||Q==="")&&(ce=!1);ce&&(R.diagnostics={runnable:$,programLog:B,vertexShader:{log:V,prefix:b},fragmentShader:{log:Q,prefix:g}})}s.deleteShader(S),s.deleteShader(E),y=new kr(s,m),w=Xw(s,m)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,kw)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fw++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=E,this}var ib=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ku(e),t.set(e,i)),i}},Ku=class{constructor(e){this.id=ib++,this.code=e,this.usedTimes=0}};function sb(n){return n===ds||n===Yo||n===qo}function rb(n,e,t,i,s,r){let o=new Sr,a=new Zu,h=new Set,l=[],c=new Map,f=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return h.add(y),y===0?"uv":`uv${y}`}function m(y,w,I,R,k,z){let F=R.fog,B=k.geometry,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,Q=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,$=e.get(y.envMap||V,Q),ce=p[y.type],Z=i.precision;y.precision!==null&&(Z=i.getMaxPrecision(y.precision),Z!==y.precision&&Ze("WebGLProgram.getParameters:",y.precision,"not supported, using",Z,"instead."));let ie=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,me=ie!==void 0?ie.length:0,be=0;B.morphAttributes.position!==void 0&&(be=1),B.morphAttributes.normal!==void 0&&(be=2),B.morphAttributes.color!==void 0&&(be=3);let Oe,ae,xe,Ce;if(ce){let pe=vi[ce];Oe=pe.vertexShader,ae=pe.fragmentShader}else{Oe=y.vertexShader,ae=y.fragmentShader;let pe=a.getVertexShaderStage(y),ke=a.getFragmentShaderStage(y);a.update(y,pe,ke),xe=pe.id,Ce=ke.id}let Ge=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),He=k.isInstancedMesh===!0,it=k.isBatchedMesh===!0,Fe=!!y.map,le=!!y.matcap,Re=!!$,Ne=Re&&$.isPMREMTexture===!0,At=!!y.aoMap,ct=!!y.lightMap,ut=!!y.bumpMap&&y.wireframe===!1,gt=!!y.normalMap,qt=!!y.displacementMap,Mt=!!y.emissiveMap,Bt=!!y.metalnessMap,Wt=!!y.roughnessMap,jt=y.anisotropy>0,P=y.clearcoat>0,Ue=y.diffuseRoughness>0,Ie=y.dispersion>0,qe=y.retroreflectivity>0,ge=y.iridescence>0,ne=y.sheen>0,W=y.transmission>0,ee=jt&&!!y.anisotropyMap,C=P&&!!y.clearcoatMap,M=P&&!!y.clearcoatNormalMap,D=P&&!!y.clearcoatRoughnessMap,G=Ue&&!!y.diffuseRoughnessMap,H=ge&&!!y.iridescenceMap,q=ge&&!!y.iridescenceThicknessMap,oe=ne&&!!y.sheenColorMap,j=ne&&!!y.sheenRoughnessMap,Y=!!y.specularMap,ue=!!y.specularColorMap,ve=!!y.specularIntensityMap,L=W&&!!y.transmissionMap,X=W&&!!y.thicknessMap,te=!!y.gradientMap,he=!!y.alphaMap,de=y.alphaTest>0,fe=!!y.alphaHash,_e=!!y.extensions,re=gi;y.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(re=n.toneMapping);let De=Ne?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,we={shaderID:ce,shaderType:y.type,shaderName:y.name,vertexShader:Oe,fragmentShader:ae,defines:y.defines,customVertexShaderID:xe,customFragmentShaderID:Ce,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Z,batching:it,batchingColor:it&&k._colorsTexture!==null,instancing:He,instancingColor:He&&k.instanceColor!==null,instancingMorph:He&&k.morphTexture!==null,outputColorSpace:Ge===null?n.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Fe,matcap:le,envMap:Re,envMapMode:Re&&$.mapping,envMapPMREM:Ne,envMapMaxLod:Ne?De.length-1:null,envMapSize:Ne?De[0].width:null,aoMap:At,lightMap:ct,bumpMap:ut,normalMap:gt,displacementMap:qt,emissiveMap:Mt,normalMapObjectSpace:gt&&y.normalMapType===Rp,normalMapTangentSpace:gt&&y.normalMapType===Ih,packedNormalMap:gt&&y.normalMapType===Ih&&sb(y.normalMap.format),metalnessMap:Bt,roughnessMap:Wt,anisotropy:jt,anisotropyMap:ee,clearcoat:P,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:D,diffuseRoughness:Ue,diffuseRoughnessMap:G,dispersion:Ie,retroreflection:qe,iridescence:ge,iridescenceMap:H,iridescenceThicknessMap:q,sheen:ne,sheenColorMap:oe,sheenRoughnessMap:j,specularMap:Y,specularColorMap:ue,specularIntensityMap:ve,transmission:W,transmissionMap:L,thicknessMap:X,gradientMap:te,opaque:y.transparent===!1&&y.blending===Dr&&y.alphaToCoverage===!1,alphaMap:he,alphaTest:de,alphaHash:fe,combine:y.combine,mapUv:Fe&&u(y.map.channel),aoMapUv:At&&u(y.aoMap.channel),lightMapUv:ct&&u(y.lightMap.channel),bumpMapUv:ut&&u(y.bumpMap.channel),normalMapUv:gt&&u(y.normalMap.channel),displacementMapUv:qt&&u(y.displacementMap.channel),emissiveMapUv:Mt&&u(y.emissiveMap.channel),metalnessMapUv:Bt&&u(y.metalnessMap.channel),roughnessMapUv:Wt&&u(y.roughnessMap.channel),anisotropyMapUv:ee&&u(y.anisotropyMap.channel),clearcoatMapUv:C&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:M&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&u(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:G&&u(y.diffuseRoughnessMap.channel),iridescenceMapUv:H&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:q&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:j&&u(y.sheenRoughnessMap.channel),specularMapUv:Y&&u(y.specularMap.channel),specularColorMapUv:ue&&u(y.specularColorMap.channel),specularIntensityMapUv:ve&&u(y.specularIntensityMap.channel),transmissionMapUv:L&&u(y.transmissionMap.channel),thicknessMapUv:X&&u(y.thicknessMap.channel),alphaMapUv:he&&u(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(gt||jt),vertexNormals:!!B.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!B.attributes.uv&&(Fe||he),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||B.attributes.normal===void 0&&gt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Me,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:be,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(pe=>pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:Fe&&y.map.isVideoTexture===!0&&ht.getTransfer(y.map.colorSpace)===xt,decodeVideoTextureEmissive:Mt&&y.emissiveMap.isVideoTexture===!0&&ht.getTransfer(y.emissiveMap.colorSpace)===xt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Gt,flipSided:y.side===nn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:_e&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&y.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return we.vertexUv1s=h.has(1),we.vertexUv2s=h.has(2),we.vertexUv3s=h.has(3),h.clear(),we}function b(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)w.push(I),w.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(g(w,y),_(w,y)),w.push(y.customProgramCacheKey),w.join()}function g(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function _(y,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let w=p[y.type],I;if(w){let R=vi[w];I=Wp.clone(R.uniforms)}else I=y.uniforms;return I}function x(y,w){let I=c.get(w);return I!==void 0?++I.usedTimes:(I=new nb(n,w,y,s),l.push(I),c.set(w,I)),I}function S(y){if(--y.usedTimes===0){let w=l.indexOf(y);l[w]=l[l.length-1],l.pop(),c.delete(y.cacheKey),y.destroy()}}function E(y){a.remove(y)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:v,acquireProgram:x,releaseProgram:S,releaseShaderCache:E,programs:l,dispose:T}}function ob(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,h){n.get(o)[a]=h}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function ab(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function cm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function um(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function a(p,u,m,b,g,_){let v=n[e];return v===void 0?(v={id:p.id,object:p,geometry:u,material:m,materialVariant:o(p),groupOrder:b,renderOrder:p.renderOrder,z:g,group:_},n[e]=v):(v.id=p.id,v.object=p,v.geometry=u,v.material=m,v.materialVariant=o(p),v.groupOrder=b,v.renderOrder=p.renderOrder,v.z=g,v.group=_),e++,v}function h(p,u,m,b,g,_,v){v.reversedDepth===!0&&(g=-g);let x=a(p,u,m,b,g,_);m.transmission>0?i.push(x):m.transparent===!0?s.push(x):t.push(x)}function l(p,u,m,b,g,_){let v=a(p,u,m,b,g,_);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function c(p,u){t.length>1&&t.sort(p||ab),i.length>1&&i.sort(u||cm),s.length>1&&s.sort(u||cm)}function f(){for(let p=e,u=n.length;p<u;p++){let m=n[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:h,unshift:l,finish:f,sort:c}}function lb(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new um,n.set(i,[o])):s>=r.length?(o=new um,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function hb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new We};break;case"SpotLight":t={position:new U,direction:new U,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function cb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ub=0;function db(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function fb(n){let e=new hb,t=cb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new rt,o=new rt;function a(l){let c=0,f=0,p=0,u=0,m=0,b=0,g=0,_=0,v=0,x=0,S=0,E=0,T=0,y=0,w=0,I=0;l.sort(db);for(let k=0,z=l.length;k<z;k++){let F=l[k],B=F.color,V=F.intensity,Q=F.distance,$=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ds?$=F.shadow.map.texture:$=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)c+=B.r*V,f+=B.g*V,p+=B.b*V;else if(F.isSunLight){let ce=e.get(F);if(ce.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Z=F.shadow,ie=t.get(F);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[m]=ie,i.sunShadowMap[m]=$;let me=Z.getViewportCount();for(let be=0;be<me;be++)i.sunShadowMatrix[b+be]=Z.getMatrix(be),i.sunShadowCascade[b+be]=Z._cascadeData[be];b+=me,m++}i.sun[u]=ce,u++}else if(F.isDirectionalLight){let ce=e.get(F);if(ce.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Z=F.shadow,ie=t.get(F);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,i.directionalShadow[g]=ie,i.directionalShadowMap[g]=$,i.directionalShadowMatrix[g]=F.shadow.matrix,E++}i.directional[g]=ce,g++}else if(F.isSpotLight){let ce=e.get(F);ce.position.setFromMatrixPosition(F.matrixWorld),ce.color.copy(B).multiplyScalar(V),ce.distance=Q,ce.coneCos=Math.cos(F.angle),ce.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ce.decay=F.decay,i.spot[v]=ce;let Z=F.shadow;if(F.map&&(i.spotLightMap[w]=F.map,w++,Z.updateMatrices(F),F.castShadow&&I++),i.spotLightMatrix[v]=Z.matrix,F.castShadow){let ie=t.get(F);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,i.spotShadow[v]=ie,i.spotShadowMap[v]=$,y++}v++}else if(F.isRectAreaLight){let ce=e.get(F);ce.color.copy(B).multiplyScalar(V),ce.halfWidth.set(F.width*.5,0,0),ce.halfHeight.set(0,F.height*.5,0),i.rectArea[x]=ce,x++}else if(F.isPointLight){let ce=e.get(F);if(ce.color.copy(F.color).multiplyScalar(F.intensity),ce.distance=F.distance,ce.decay=F.decay,F.castShadow){let Z=F.shadow,ie=t.get(F);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,ie.shadowCameraNear=Z.camera.near,ie.shadowCameraFar=Z.camera.far,i.pointShadow[_]=ie,i.pointShadowMap[_]=$,i.pointShadowMatrix[_]=F.shadow.matrix,T++}i.point[_]=ce,_++}else if(F.isHemisphereLight){let ce=e.get(F);ce.skyColor.copy(F.color).multiplyScalar(V),ce.groundColor.copy(F.groundColor).multiplyScalar(V),i.hemi[S]=ce,S++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=p;let R=i.hash;(R.sunLength!==u||R.directionalLength!==g||R.pointLength!==_||R.spotLength!==v||R.rectAreaLength!==x||R.hemiLength!==S||R.numSunShadows!==m||R.numDirectionalShadows!==E||R.numPointShadows!==T||R.numSpotShadows!==y||R.numSpotMaps!==w)&&(i.sun.length=u,i.directional.length=g,i.spot.length=v,i.rectArea.length=x,i.point.length=_,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+w-I,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=I,R.sunLength=u,R.directionalLength=g,R.pointLength=_,R.spotLength=v,R.rectAreaLength=x,R.hemiLength=S,R.numSunShadows=m,R.numDirectionalShadows=E,R.numPointShadows=T,R.numSpotShadows=y,R.numSpotMaps=w,i.version=ub++)}function h(l,c){let f=0,p=0,u=0,m=0,b=0,g=0,_=c.matrixWorldInverse;for(let v=0,x=l.length;v<x;v++){let S=l[v];if(S.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(_),f++}else if(S.isDirectionalLight){let E=i.directional[p];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),p++}else if(S.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),m++}else if(S.isRectAreaLight){let E=i.rectArea[b];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(_),o.identity(),r.copy(S.matrixWorld),r.premultiply(_),o.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),b++}else if(S.isPointLight){let E=i.point[u];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(_),u++}else if(S.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(_),g++}}}return{setup:a,setupView:h,state:i}}function dm(n){let e=new fb(n),t=[],i=[],s=[];function r(f){c.camera=f,t.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){i.push(f)}function h(){e.setup(t),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:h,setupLightsView:l,pushLight:o,pushShadow:a}}function pb(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new dm(n),e.set(s,[a])):r>=o.length?(a=new dm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var mb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yb=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],_b=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],fm=new rt,Zo=new U,Wu=new U;function vb(n,e,t){let i=new is,s=new Ee,r=new Ee,o=new Pt,a=new Il,h=new Pl,l={},c=t.maxTextureSize,f={[cs]:nn,[nn]:cs,[Gt]:Gt},p=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:mb,fragmentShader:gb}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let m=new Nt;m.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Et(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zo;let _=this.type;this.render=function(T,y,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===op&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zo);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),z=n.state;z.setBlending(ks),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let F=_!==this.type;F&&y.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=T.length;B<V;B++){let Q=T[B],$=Q.shadow;if($===void 0){Ze("WebGLShadowMap:",Q,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ce=$.getFrameExtents();s.multiply(ce),r.copy($.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/ce.x),s.x=r.x*ce.x,$.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/ce.y),s.y=r.y*ce.y,$.mapSize.y=r.y));let Z=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=Z,$.map===null||F===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Pr){if(Q.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Un(s.x,s.y,{format:ds,type:ni,minFilter:vn,magFilter:vn,generateMipmaps:!1}),$.map.texture.name=Q.name+".shadowMap",$.map.depthTexture=new Bi(s.x,s.y,Hn),$.map.depthTexture.name=Q.name+".shadowMapDepth",$.map.depthTexture.format=di,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ot,$.map.depthTexture.magFilter=Ot}else Q.isPointLight?($.map=new Jo(s.x),$.map.depthTexture=new Eo(s.x,ti)):($.map=new Un(s.x,s.y),$.map.depthTexture=new Bi(s.x,s.y,ti)),$.map.depthTexture.name=Q.name+".shadowMap",$.map.depthTexture.format=di,this.type===zo?($.map.depthTexture.compareFunction=Z?Eu:Tu,$.map.depthTexture.minFilter=vn,$.map.depthTexture.magFilter=vn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ot,$.map.depthTexture.magFilter=Ot);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let ie=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Q.isPointLight!==!0&&$.updateMatrices(Q,w);let me=($.camera.layers.mask&4294967294)!==0?$.camera.layers:w.layers;for(let be=0;be<ie;be++){let Oe=$.getCamera(be);if(Q.isPointLight){let ae=$.camera,xe=$.matrix,Ce=Q.distance||ae.far;Ce!==ae.far&&(ae.far=Ce,ae.updateProjectionMatrix()),Zo.setFromMatrixPosition(Q.matrixWorld),ae.position.copy(Zo),Wu.copy(ae.position),Wu.add(yb[be]),ae.up.copy(_b[be]),ae.lookAt(Wu),ae.updateMatrixWorld(),xe.makeTranslation(-Zo.x,-Zo.y,-Zo.z),fm.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),$._frustum.setFromProjectionMatrix(fm,ae.coordinateSystem,ae.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,be),n.clear();else{be===0&&(n.setRenderTarget($.map),n.clear());let ae=$.getViewport(be);o.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),z.viewport(o)}i=$.getFrustum(be),S(y,w,Oe,Q,me,this.type)}$.isPointLightShadow!==!0&&this.type===Pr&&v($,w),$.needsUpdate=!1}_=this.type,g.needsUpdate=!1,n.setRenderTarget(I,R,k)};function v(T,y){let w=e.update(b);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new Un(s.x,s.y,{format:ds,type:ni}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(y,null,w,p,b,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(y,null,w,u,b,null)}function x(T,y,w,I){let R=null,k=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)R=k;else if(R=w.isPointLight===!0?h:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let z=R.uuid,F=y.uuid,B=l[z];B===void 0&&(B={},l[z]=B);let V=B[F];V===void 0&&(V=R.clone(),B[F]=V,y.addEventListener("dispose",E)),R=V}if(R.visible=y.visible,R.wireframe=y.wireframe,I===Pr?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:f[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=n.properties.get(R);z.light=w}return R}function S(T,y,w,I,R,k){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&k===Pr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let B=e.update(T),V=T.material;if(Array.isArray(V)){let Q=B.groups;for(let $=0,ce=Q.length;$<ce;$++){let Z=Q[$],ie=V[Z.materialIndex];if(ie&&ie.visible){let me=x(T,ie,I,k);T.onBeforeShadow(n,T,y,w,B,me,Z),n.renderBufferDirect(w,null,B,me,T,Z),T.onAfterShadow(n,T,y,w,B,me,Z)}}}else if(V.visible){let Q=x(T,V,I,k);T.onBeforeShadow(n,T,y,w,B,Q,null),n.renderBufferDirect(w,null,B,Q,T,null),T.onAfterShadow(n,T,y,w,B,Q,null)}}let F=T.children;for(let B=0,V=F.length;B<V;B++)S(F[B],y,w,I,R,k)}function E(T){T.target.removeEventListener("dispose",E);for(let w in l){let I=l[w],R=T.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function wb(n,e){function t(){let L=!1,X=new Pt,te=null,he=new Pt(0,0,0,0);return{setMask:function(de){te!==de&&!L&&(n.colorMask(de,de,de,de),te=de)},setLocked:function(de){L=de},setClear:function(de,fe,_e,re,De){De===!0&&(de*=re,fe*=re,_e*=re),X.set(de,fe,_e,re),he.equals(X)===!1&&(n.clearColor(de,fe,_e,re),he.copy(X))},reset:function(){L=!1,te=null,he.set(-1,0,0,0)}}}function i(){let L=!1,X=!1,te=null,he=null,de=null;return{setReversed:function(fe){if(X!==fe){let _e=e.get("EXT_clip_control");fe?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),X=fe;let re=de;de=null,this.setClear(re)}},getReversed:function(){return X},setTest:function(fe){fe?Me(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(fe){te!==fe&&!L&&(n.depthMask(fe),te=fe)},setFunc:function(fe){if(X&&(fe=zp[fe]),he!==fe){switch(fe){case al:n.depthFunc(n.NEVER);break;case ll:n.depthFunc(n.ALWAYS);break;case hl:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case cl:n.depthFunc(n.EQUAL);break;case ul:n.depthFunc(n.GEQUAL);break;case dl:n.depthFunc(n.GREATER);break;case fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=fe}},setLocked:function(fe){L=fe},setClear:function(fe){de!==fe&&(de=fe,X&&(fe=1-fe),n.clearDepth(fe))},reset:function(){L=!1,te=null,he=null,de=null,X=!1}}}function s(){let L=!1,X=null,te=null,he=null,de=null,fe=null,_e=null,re=null,De=null;return{setTest:function(we){L||(we?Me(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(we){X!==we&&!L&&(n.stencilMask(we),X=we)},setFunc:function(we,pe,ke){(te!==we||he!==pe||de!==ke)&&(n.stencilFunc(we,pe,ke),te=we,he=pe,de=ke)},setOp:function(we,pe,ke){(fe!==we||_e!==pe||re!==ke)&&(n.stencilOp(we,pe,ke),fe=we,_e=pe,re=ke)},setLocked:function(we){L=we},setClear:function(we){De!==we&&(n.clearStencil(we),De=we)},reset:function(){L=!1,X=null,te=null,he=null,de=null,fe=null,_e=null,re=null,De=null}}}let r=new t,o=new i,a=new s,h={},l=new WeakMap,c={},f={},p={},u=new WeakMap,m=[],b=null,g=!1,_=null,v=null,x=null,S=null,E=null,T=null,y=null,w=new We(0,0,0),I=0,R=!1,k=null,z=null,F=null,B=null,V=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ce=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(Z)[1]),$=ce>=1):Z.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),$=ce>=2);let ie=null,me={},be=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),ae=new Pt().fromArray(be),xe=new Pt().fromArray(Oe);function Ce(L,X,te,he){let de=new Uint8Array(4),fe=n.createTexture();n.bindTexture(L,fe),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _e=0;_e<te;_e++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(X+_e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return fe}let Ge={};Ge[n.TEXTURE_2D]=Ce(n.TEXTURE_2D,n.TEXTURE_2D,1),Ge[n.TEXTURE_CUBE_MAP]=Ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[n.TEXTURE_2D_ARRAY]=Ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ge[n.TEXTURE_3D]=Ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(n.DEPTH_TEST),o.setFunc(vr),gt(!1),qt(su),Me(n.CULL_FACE),ct(ks);function Me(L){c[L]!==!0&&(n.enable(L),c[L]=!0)}function He(L){c[L]!==!1&&(n.disable(L),c[L]=!1)}function it(L,X){return L===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===X&&p[n.READ_FRAMEBUFFER]===X?!1:(n.bindFramebuffer(n.FRAMEBUFFER,X),p[n.DRAW_FRAMEBUFFER]=X,p[n.READ_FRAMEBUFFER]=X,!0):p[L]===X?!1:(n.bindFramebuffer(L,X),p[L]=X,!0)}function Fe(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),p[L]||null}function le(L,X){let te=m,he=!1;if(L){te=u.get(X),te===void 0&&(te=[],u.set(X,te));let de=L.textures;if(te.length!==de.length||te[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,_e=de.length;fe<_e;fe++)te[fe]=n.COLOR_ATTACHMENT0+fe;te.length=de.length,he=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,he=!0);he&&n.drawBuffers(te)}function Re(L){return b!==L?(n.useProgram(L),b=L,!0):!1}let Ne={[Fs]:n.FUNC_ADD,[lp]:n.FUNC_SUBTRACT,[hp]:n.FUNC_REVERSE_SUBTRACT};Ne[cp]=n.MIN,Ne[up]=n.MAX;let At={[dp]:n.ZERO,[fp]:n.ONE,[pp]:n.SRC_COLOR,[lu]:n.SRC_ALPHA,[wp]:n.SRC_ALPHA_SATURATE,[_p]:n.DST_COLOR,[gp]:n.DST_ALPHA,[mp]:n.ONE_MINUS_SRC_COLOR,[hu]:n.ONE_MINUS_SRC_ALPHA,[vp]:n.ONE_MINUS_DST_COLOR,[yp]:n.ONE_MINUS_DST_ALPHA,[bp]:n.CONSTANT_COLOR,[xp]:n.ONE_MINUS_CONSTANT_COLOR,[Mp]:n.CONSTANT_ALPHA,[Sp]:n.ONE_MINUS_CONSTANT_ALPHA};function ct(L,X,te,he,de,fe,_e,re,De,we){if(L===ks){g===!0&&(He(n.BLEND),g=!1);return}if(g===!1&&(Me(n.BLEND),g=!0),L!==ap){if(L!==_||we!==R){if((v!==Fs||E!==Fs)&&(n.blendEquation(n.FUNC_ADD),v=Fs,E=Fs),we)switch(L){case Dr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ru:n.blendFunc(n.ONE,n.ONE);break;case ou:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case au:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:je("WebGLState: Invalid blending: ",L);break}else switch(L){case Dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ru:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ou:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",L);break}x=null,S=null,T=null,y=null,w.set(0,0,0),I=0,_=L,R=we}return}de=de||X,fe=fe||te,_e=_e||he,(X!==v||de!==E)&&(n.blendEquationSeparate(Ne[X],Ne[de]),v=X,E=de),(te!==x||he!==S||fe!==T||_e!==y)&&(n.blendFuncSeparate(At[te],At[he],At[fe],At[_e]),x=te,S=he,T=fe,y=_e),(re.equals(w)===!1||De!==I)&&(n.blendColor(re.r,re.g,re.b,De),w.copy(re),I=De),_=L,R=!1}function ut(L,X){L.side===Gt?He(n.CULL_FACE):Me(n.CULL_FACE);let te=L.side===nn;X&&(te=!te),gt(te),L.blending===Dr&&L.transparent===!1?ct(ks):ct(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let he=L.stencilWrite;a.setTest(he),he&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Bt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function gt(L){k!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),k=L)}function qt(L){L!==sp?(Me(n.CULL_FACE),L!==z&&(L===su?n.cullFace(n.BACK):L===rp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),z=L}function Mt(L){L!==F&&($&&n.lineWidth(L),F=L)}function Bt(L,X,te){L?(Me(n.POLYGON_OFFSET_FILL),(B!==X||V!==te)&&(B=X,V=te,o.getReversed()&&(X=-X,te=-te),n.polygonOffset(X,te))):He(n.POLYGON_OFFSET_FILL)}function Wt(L){L?Me(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function jt(L){L===void 0&&(L=n.TEXTURE0+Q-1),ie!==L&&(n.activeTexture(L),ie=L)}function P(L,X,te){te===void 0&&(ie===null?te=n.TEXTURE0+Q-1:te=ie);let he=me[te];he===void 0&&(he={type:void 0,texture:void 0},me[te]=he),(he.type!==L||he.texture!==X)&&(ie!==te&&(n.activeTexture(te),ie=te),n.bindTexture(L,X||Ge[L]),he.type=L,he.texture=X)}function Ue(){let L=me[ie];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ie(){try{n.compressedTexImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function qe(){try{n.compressedTexImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function ge(){try{n.texSubImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function ne(){try{n.texSubImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function W(){try{n.compressedTexSubImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function ee(){try{n.compressedTexSubImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function C(){try{n.texStorage2D(...arguments)}catch(L){je("WebGLState:",L)}}function M(){try{n.texStorage3D(...arguments)}catch(L){je("WebGLState:",L)}}function D(){try{n.texImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function G(){try{n.texImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function H(L){return f[L]!==void 0?f[L]:n.getParameter(L)}function q(L,X){f[L]!==X&&(n.pixelStorei(L,X),f[L]=X)}function oe(L){ae.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),ae.copy(L))}function j(L){xe.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),xe.copy(L))}function Y(L,X){let te=l.get(X);te===void 0&&(te=new WeakMap,l.set(X,te));let he=te.get(L);he===void 0&&(he=n.getUniformBlockIndex(X,L.name),n.uniformBlockBinding(X,he,he),te.set(L,he))}function ue(L,X,te){let de=l.get(X).get(L);h[de]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,de,te),h[de]=te)}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},f={},ie=null,me={},p={},h={},u=new WeakMap,m=[],b=null,g=!1,_=null,v=null,x=null,S=null,E=null,T=null,y=null,w=new We(0,0,0),I=0,R=!1,k=null,z=null,F=null,B=null,V=null,ae.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Me,disable:He,bindFramebuffer:it,getBoundFramebuffer:Fe,drawBuffers:le,useProgram:Re,setBlending:ct,setMaterial:ut,setFlipSided:gt,setCullFace:qt,setLineWidth:Mt,setPolygonOffset:Bt,setScissorTest:Wt,activeTexture:jt,bindTexture:P,unbindTexture:Ue,compressedTexImage2D:Ie,compressedTexImage3D:qe,texImage2D:D,texImage3D:G,pixelStorei:q,getParameter:H,updateUBOMapping:Y,uniformBlockBinding:ue,texStorage2D:C,texStorage3D:M,texSubImage2D:ge,texSubImage3D:ne,compressedTexSubImage2D:W,compressedTexSubImage3D:ee,scissor:oe,viewport:j,reset:ve}}function bb(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,c=new WeakMap,f=new Set,p,u=new WeakMap,m=new Set,b=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,M){return g?new OffscreenCanvas(C,M):go("canvas")}function v(C,M,D){let G=1,H=ee(C);if((H.width>D||H.height>D)&&(G=D/Math.max(H.width,H.height)),G<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let q=Math.floor(G*H.width),oe=Math.floor(G*H.height);p===void 0&&(p=_(q,oe));let j=M?_(q,oe):p;return j.width=q,j.height=oe,j.getContext("2d").drawImage(C,0,0,q,oe),Ze("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+q+"x"+oe+")."),j}else return"data"in C&&Ze("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),C;return C}function x(C){return C.type===Hn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,M,D,G,H,q=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let oe;G&&(oe=e.get("EXT_texture_norm16"),oe||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===n.RED&&(D===n.FLOAT&&(j=n.R32F),D===n.HALF_FLOAT&&(j=n.R16F),D===n.UNSIGNED_BYTE&&(j=n.R8),D===n.UNSIGNED_SHORT&&oe&&(j=oe.R16_EXT),D===n.SHORT&&oe&&(j=oe.R16_SNORM_EXT)),M===n.RED_INTEGER&&(D===n.UNSIGNED_BYTE&&(j=n.R8UI),D===n.UNSIGNED_SHORT&&(j=n.R16UI),D===n.UNSIGNED_INT&&(j=n.R32UI),D===n.BYTE&&(j=n.R8I),D===n.SHORT&&(j=n.R16I),D===n.INT&&(j=n.R32I)),M===n.RG&&(D===n.FLOAT&&(j=n.RG32F),D===n.HALF_FLOAT&&(j=n.RG16F),D===n.UNSIGNED_BYTE&&(j=n.RG8),D===n.UNSIGNED_SHORT&&oe&&(j=oe.RG16_EXT),D===n.SHORT&&oe&&(j=oe.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(D===n.UNSIGNED_BYTE&&(j=n.RG8UI),D===n.UNSIGNED_SHORT&&(j=n.RG16UI),D===n.UNSIGNED_INT&&(j=n.RG32UI),D===n.BYTE&&(j=n.RG8I),D===n.SHORT&&(j=n.RG16I),D===n.INT&&(j=n.RG32I)),M===n.RGB_INTEGER&&(D===n.UNSIGNED_BYTE&&(j=n.RGB8UI),D===n.UNSIGNED_SHORT&&(j=n.RGB16UI),D===n.UNSIGNED_INT&&(j=n.RGB32UI),D===n.BYTE&&(j=n.RGB8I),D===n.SHORT&&(j=n.RGB16I),D===n.INT&&(j=n.RGB32I)),M===n.RGBA_INTEGER&&(D===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),D===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),D===n.UNSIGNED_INT&&(j=n.RGBA32UI),D===n.BYTE&&(j=n.RGBA8I),D===n.SHORT&&(j=n.RGBA16I),D===n.INT&&(j=n.RGBA32I)),M===n.RGB&&(D===n.UNSIGNED_SHORT&&oe&&(j=oe.RGB16_EXT),D===n.SHORT&&oe&&(j=oe.RGB16_SNORM_EXT),D===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),D===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),M===n.RGBA){let Y=q?mo:ht.getTransfer(H);D===n.FLOAT&&(j=n.RGBA32F),D===n.HALF_FLOAT&&(j=n.RGBA16F),D===n.UNSIGNED_BYTE&&(j=Y===xt?n.SRGB8_ALPHA8:n.RGBA8),D===n.UNSIGNED_SHORT&&oe&&(j=oe.RGBA16_EXT),D===n.SHORT&&oe&&(j=oe.RGBA16_SNORM_EXT),D===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),D===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function y(C,M){let D;return C?M===null||M===ti||M===Os?D=n.DEPTH24_STENCIL8:M===Hn?D=n.DEPTH32F_STENCIL8:M===Lr&&(D=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ti||M===Os?D=n.DEPTH_COMPONENT24:M===Hn?D=n.DEPTH_COMPONENT32F:M===Lr&&(D=n.DEPTH_COMPONENT16),D}function w(C,M){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ot&&C.minFilter!==vn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function I(C){let M=new WeakRef(C);i.get(C).__ref=M,m.add(M),b.register(C,M,M)}function R(C){let M=i.get(C).__ref;M!==void 0&&(m.delete(M),b.unregister(M))}function k(C){F(C.target)}function z(C){B(C.target)}function F(C){C.removeEventListener("dispose",k),R(C),Q(C),C.isVideoTexture&&c.delete(C),C.isHTMLTexture&&f.delete(C)}function B(C){C.removeEventListener("dispose",z),R(C),ce(C)}function V(){for(let C of m){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?B(M):F(M))}m.clear(),f.clear()}function Q(C){let M=i.get(C);if(M.__webglInit===void 0)return;let D=C.source,G=u.get(D);if(G){let H=G[M.__cacheKey];H.usedTimes--,H.usedTimes===0&&$(C),Object.keys(G).length===0&&u.delete(D)}i.remove(C)}function $(C){let M=i.get(C);n.deleteTexture(M.__webglTexture);let D=C.source,G=u.get(D);delete G[M.__cacheKey],o.memory.textures--}function ce(C){let M=i.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let D=C.depthTexture;if(D&&D.renderTarget===C&&F(D),C.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(M.__webglFramebuffer[H]))for(let q=0;q<M.__webglFramebuffer[H].length;q++)n.deleteFramebuffer(M.__webglFramebuffer[H][q]);else n.deleteFramebuffer(M.__webglFramebuffer[H]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[H])}else{if(Array.isArray(M.__webglFramebuffer))for(let H=0;H<M.__webglFramebuffer.length;H++)n.deleteFramebuffer(M.__webglFramebuffer[H]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let H=0;H<M.__webglColorRenderbuffer.length;H++)M.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[H]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let G=C.textures;for(let H=0,q=G.length;H<q;H++){let oe=i.get(G[H]);oe.__webglTexture&&(n.deleteTexture(oe.__webglTexture),o.memory.textures--),i.remove(G[H])}i.remove(C)}let Z=0;function ie(){Z=0}function me(){return Z}function be(C){Z=C}function Oe(){let C=Z;return C>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,C}function ae(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function xe(C,M){let D=i.get(C);if(C.isVideoTexture&&ne(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&D.__version!==C.version){let G=C.image;if(G===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(D,C,M);return}}else C.isExternalTexture&&(D.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,D.__webglTexture,n.TEXTURE0+M)}function Ce(C,M){let D=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&D.__version!==C.version){ct(D,C,M);return}else C.isExternalTexture&&(D.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,D.__webglTexture,n.TEXTURE0+M)}function Ge(C,M){let D=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&D.__version!==C.version){ct(D,C,M);return}t.bindTexture(n.TEXTURE_3D,D.__webglTexture,n.TEXTURE0+M)}function Me(C,M){let D=i.get(C);if(C.version>0&&D.__version!==C.version){ut(D,C,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+M)}let He={[pl]:n.REPEAT,[ci]:n.CLAMP_TO_EDGE,[ml]:n.MIRRORED_REPEAT},it={[Ot]:n.NEAREST,[$l]:n.NEAREST_MIPMAP_NEAREST,[_u]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[Ap]:n.LINEAR_MIPMAP_NEAREST,[Us]:n.LINEAR_MIPMAP_LINEAR},Fe={[Pp]:n.NEVER,[Au]:n.ALWAYS,[Dp]:n.LESS,[Tu]:n.LEQUAL,[Lp]:n.EQUAL,[Eu]:n.GEQUAL,[Np]:n.GREATER,[kp]:n.NOTEQUAL};function le(C,M){let D=M.magFilter,G=M.minFilter;if(M.type===Hn&&M.format!==di&&M.format!==yi&&e.has("OES_texture_float_linear")===!1&&((D!==Ot||G!==Ot&&G!==$l)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),D=Ot,G=G!==Ot&&G!==vn&&M.mipmaps.length>0?$l:Ot),n.texParameteri(C,n.TEXTURE_WRAP_S,He[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,He[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,He[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,it[D]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,it[G]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Fe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ot||M.minFilter!==_u&&M.minFilter!==Us||M.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Re(C,M){let D=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",k),I(M));let G=M.source,H=u.get(G);H===void 0&&(H={},u.set(G,H));let q=ae(M);if(q!==C.__cacheKey){H[q]===void 0&&(H[q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,D=!0),H[q].usedTimes++;let oe=H[C.__cacheKey];oe!==void 0&&(H[C.__cacheKey].usedTimes--,oe.usedTimes===0&&$(M)),C.__cacheKey=q,C.__webglTexture=H[q].texture}return D}function Ne(C,M,D){return Math.floor(Math.floor(C/D)/M)}function At(C,M,D,G){let q=C.updateRanges;if(q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,D,G,M.data);else{q.sort((ve,L)=>ve.start-L.start);let oe=0;for(let ve=1;ve<q.length;ve++){let L=q[oe],X=q[ve],te=L.start+L.count,he=Ne(X.start,M.width,4),de=Ne(L.start,M.width,4);X.start<=te+1&&he===de&&Ne(X.start+X.count-1,M.width,4)===he?L.count=Math.max(L.count,X.start+X.count-L.start):(++oe,q[oe]=X)}q.length=oe+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let ve=0,L=q.length;ve<L;ve++){let X=q[ve],te=Math.floor(X.start/4),he=Math.ceil(X.count/4),de=te%M.width,fe=Math.floor(te/M.width),_e=he,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(n.TEXTURE_2D,0,de,fe,_e,re,D,G,M.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function ct(C,M,D){let G=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(G=n.TEXTURE_3D);let H=Re(C,M),q=M.source;t.bindTexture(G,C.__webglTexture,n.TEXTURE0+D);let oe=i.get(q);if(q.version!==oe.__version||H===!0){if(t.activeTexture(n.TEXTURE0+D),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let re=ht.getPrimaries(ht.workingColorSpace),De=M.colorSpace===Gi?null:ht.getPrimaries(M.colorSpace),we=M.colorSpace===Gi||re===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let Y=v(M.image,!1,s.maxTextureSize);Y=W(M,Y);let ue=r.convert(M.format,M.colorSpace),ve=r.convert(M.type),L=T(M.internalFormat,ue,ve,M.normalized,M.colorSpace,M.isVideoTexture);le(G,M);let X,te=M.mipmaps,he=M.isVideoTexture!==!0,de=oe.__version===void 0||H===!0,fe=q.dataReady,_e=w(M,Y);if(M.isDepthTexture)L=y(M.format===yi,M.type),de&&(he?t.texStorage2D(n.TEXTURE_2D,1,L,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,L,Y.width,Y.height,0,ue,ve,null));else if(M.isDataTexture)if(te.length>0){he&&de&&t.texStorage2D(n.TEXTURE_2D,_e,L,te[0].width,te[0].height);for(let re=0,De=te.length;re<De;re++)X=te[re],he?fe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,X.width,X.height,ue,ve,X.data):t.texImage2D(n.TEXTURE_2D,re,L,X.width,X.height,0,ue,ve,X.data);M.generateMipmaps=!1}else he?(de&&t.texStorage2D(n.TEXTURE_2D,_e,L,Y.width,Y.height),fe&&At(M,Y,ue,ve)):t.texImage2D(n.TEXTURE_2D,0,L,Y.width,Y.height,0,ue,ve,Y.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){he&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,L,te[0].width,te[0].height,Y.depth);for(let re=0,De=te.length;re<De;re++)if(X=te[re],M.format!==ii)if(ue!==null)if(he){if(fe)if(M.layerUpdates.size>0){let we=Uu(X.width,X.height,M.format,M.type);for(let pe of M.layerUpdates){let ke=X.data.subarray(pe*we/X.data.BYTES_PER_ELEMENT,(pe+1)*we/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,pe,X.width,X.height,1,ue,ke)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,X.width,X.height,Y.depth,ue,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,L,X.width,X.height,Y.depth,0,X.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,X.width,X.height,Y.depth,ue,ve,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,L,X.width,X.height,Y.depth,0,ue,ve,X.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{he&&de&&t.texStorage2D(n.TEXTURE_2D,_e,L,te[0].width,te[0].height);for(let re=0,De=te.length;re<De;re++)X=te[re],M.format!==ii?ue!==null?he?fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,X.width,X.height,ue,X.data):t.compressedTexImage2D(n.TEXTURE_2D,re,L,X.width,X.height,0,X.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?fe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,X.width,X.height,ue,ve,X.data):t.texImage2D(n.TEXTURE_2D,re,L,X.width,X.height,0,ue,ve,X.data)}else if(M.isDataArrayTexture)if(he){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,L,Y.width,Y.height,Y.depth),fe)if(M.layerUpdates.size>0){let re=Uu(Y.width,Y.height,M.format,M.type);for(let De of M.layerUpdates){let we=Y.data.subarray(De*re/Y.data.BYTES_PER_ELEMENT,(De+1)*re/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,De,Y.width,Y.height,1,ue,ve,we)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ue,ve,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,L,Y.width,Y.height,Y.depth,0,ue,ve,Y.data);else if(M.isData3DTexture)he?(de&&t.texStorage3D(n.TEXTURE_3D,_e,L,Y.width,Y.height,Y.depth),fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ue,ve,Y.data)):t.texImage3D(n.TEXTURE_3D,0,L,Y.width,Y.height,Y.depth,0,ue,ve,Y.data);else if(M.isFramebufferTexture){if(de)if(he)t.texStorage2D(n.TEXTURE_2D,_e,L,Y.width,Y.height);else{let re=Y.width,De=Y.height;for(let we=0;we<_e;we++)t.texImage2D(n.TEXTURE_2D,we,L,re,De,0,ue,ve,null),re>>=1,De>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let re=n.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==re){re.appendChild(Y),f.add(M),re.onpaint=ke=>{let Pe=ke.changedElements;for(let Xe of f)Pe.includes(Xe.image)&&(Xe.needsUpdate=!0)},re.requestPaint();return}let De;try{De=re.getElementImageDefaultSize(Y)}catch(ke){if(ke.name!=="InvalidStateError")throw ke;re.requestPaint();return}let we=Math.ceil(De.width),pe=Math.ceil(De.height);if(we===0||pe===0)return;(de||C.__width!==we||C.__height!==pe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,we,pe,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=we,C.__height=pe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Y,{width:we,height:pe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(te.length>0){if(he&&de){let re=ee(te[0]);t.texStorage2D(n.TEXTURE_2D,_e,L,re.width,re.height)}for(let re=0,De=te.length;re<De;re++)X=te[re],he?fe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ue,ve,X):t.texImage2D(n.TEXTURE_2D,re,L,ue,ve,X);M.generateMipmaps=!1}else if(he){if(de){let re=ee(Y);t.texStorage2D(n.TEXTURE_2D,_e,L,re.width,re.height)}fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,ve,Y)}else t.texImage2D(n.TEXTURE_2D,0,L,ue,ve,Y);x(M)&&M.mipmapsAutoUpdate===!0&&S(G),oe.__version=q.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ut(C,M,D){if(M.image.length!==6)return;let G=Re(C,M),H=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+D);let q=i.get(H);if(H.version!==q.__version||G===!0){t.activeTexture(n.TEXTURE0+D);let oe=ht.getPrimaries(ht.workingColorSpace),j=M.colorSpace===Gi?null:ht.getPrimaries(M.colorSpace),Y=M.colorSpace===Gi||oe===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ue=M.isCompressedTexture||M.image[0].isCompressedTexture,ve=M.image[0]&&M.image[0].isDataTexture,L=[];for(let pe=0;pe<6;pe++)!ue&&!ve?L[pe]=v(M.image[pe],!0,s.maxCubemapSize):L[pe]=ve?M.image[pe].image:M.image[pe],L[pe]=W(M,L[pe]);let X=L[0],te=r.convert(M.format,M.colorSpace),he=r.convert(M.type),de=T(M.internalFormat,te,he,M.normalized,M.colorSpace),fe=M.isVideoTexture!==!0,_e=q.__version===void 0||G===!0,re=H.dataReady,De=w(M,X);le(n.TEXTURE_CUBE_MAP,M);let we;if(M.isDepthTexture){if(de=y(M.format===yi,M.type),_e)if(fe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,X.width,X.height);else for(let pe=0;pe<6;pe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,de,X.width,X.height,0,te,he,null)}else if(ue){fe&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,de,X.width,X.height);for(let pe=0;pe<6;pe++){we=L[pe].mipmaps;for(let ke=0;ke<we.length;ke++){let Pe=we[ke];M.format!==ii?te!==null?fe?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke,0,0,Pe.width,Pe.height,te,Pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke,de,Pe.width,Pe.height,0,Pe.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke,0,0,Pe.width,Pe.height,te,he,Pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke,de,Pe.width,Pe.height,0,te,he,Pe.data)}}}else{if(we=M.mipmaps,fe&&_e){we.length>0&&De++;let pe=ee(L[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,de,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(ve){fe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,L[pe].width,L[pe].height,te,he,L[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,de,L[pe].width,L[pe].height,0,te,he,L[pe].data);for(let ke=0;ke<we.length;ke++){let Xe=we[ke].image[pe].image;fe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke+1,0,0,Xe.width,Xe.height,te,he,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke+1,de,Xe.width,Xe.height,0,te,he,Xe.data)}}else{fe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,te,he,L[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,de,te,he,L[pe]);for(let ke=0;ke<we.length;ke++){let Pe=we[ke];fe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke+1,0,0,te,he,Pe.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke+1,de,te,he,Pe.image[pe])}}}x(M)&&M.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),q.__version=H.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function gt(C,M,D,G,H,q){let oe=r.convert(D.format,D.colorSpace),j=r.convert(D.type),Y=T(D.internalFormat,oe,j,D.normalized,D.colorSpace),ue=i.get(M),ve=i.get(D);if(ve.__renderTarget=M,!ue.__hasExternalTextures){let L=Math.max(1,M.width>>q),X=Math.max(1,M.height>>q);H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?t.texImage3D(H,q,Y,L,X,M.depth,0,oe,j,null):t.texImage2D(H,q,Y,L,X,0,oe,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,H,ve.__webglTexture,0,qe(M)):(H===n.TEXTURE_2D||H>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,H,ve.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(C,M,D){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){let G=M.depthTexture,H=G&&G.isDepthTexture?G.type:null,q=y(M.stencilBuffer,H),oe=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qe(M),q,M.width,M.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,qe(M),q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,q,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,C)}else{let G=M.textures;for(let H=0;H<G.length;H++){let q=G[H],oe=r.convert(q.format,q.colorSpace),j=r.convert(q.type),Y=T(q.internalFormat,oe,j,q.normalized,q.colorSpace);ge(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qe(M),Y,M.width,M.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,qe(M),Y,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Y,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mt(C,M,D){let G=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let H=i.get(M.depthTexture);H.__renderTarget=M;let q=G?M.depthTexture.image[0]:M.depthTexture.image;(!H.__webglTexture||q.width!==M.width||q.height!==M.height)&&(q.width=M.width,q.height=M.height,M.depthTexture.needsUpdate=!0),G?Me(M.depthTexture,0):xe(M.depthTexture,0);let oe=H.__webglTexture,j=qe(M),Y=G?n.TEXTURE_CUBE_MAP_POSITIVE_X+D:n.TEXTURE_2D,ue=M.depthTexture.format===yi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===di)ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,Y,oe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ue,Y,oe,0);else if(M.depthTexture.format===yi)ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,Y,oe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ue,Y,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(C){let M=i.get(C),D=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let G=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),G){let H=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,G.removeEventListener("dispose",H)};G.addEventListener("dispose",H),M.__depthDisposeCallback=H}M.__boundDepthTexture=G}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(D)for(let G=0;G<6;G++)Mt(M.__webglFramebuffer[G],C,G);else C.texture.mipmaps.length>0?Mt(M.__webglFramebuffer[0],C,0):Mt(M.__webglFramebuffer,C,0);else if(D){M.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[G]),M.__webglDepthbuffer[G]===void 0)M.__webglDepthbuffer[G]=n.createRenderbuffer(),qt(M.__webglDepthbuffer[G],C,!1);else{let H=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,H,n.RENDERBUFFER,q)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),qt(M.__webglDepthbuffer,C,!1);else{let H=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,H,n.RENDERBUFFER,q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(C,M,D){let G=i.get(C);M!==void 0&&gt(G.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),D!==void 0&&Bt(C)}function jt(C){let M=C.texture,D=i.get(C),G=i.get(M);C.addEventListener("dispose",z),I(C);let H=C.textures,q=C.isWebGLCubeRenderTarget===!0,oe=H.length>1;if(oe||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=M.version,o.memory.textures++),q){D.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){D.__webglFramebuffer[j]=[];for(let Y=0;Y<M.mipmaps.length;Y++)D.__webglFramebuffer[j][Y]=n.createFramebuffer()}else D.__webglFramebuffer[j]=n.createFramebuffer()}else{if(M.mipmaps.length>0){D.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)D.__webglFramebuffer[j]=n.createFramebuffer()}else D.__webglFramebuffer=n.createFramebuffer();if(oe)for(let j=0,Y=H.length;j<Y;j++){let ue=i.get(H[j]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&ge(C)===!1){D.__webglMultisampledFramebuffer=n.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let j=0;j<H.length;j++){let Y=H[j];D.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,D.__webglColorRenderbuffer[j]);let ue=r.convert(Y.format,Y.colorSpace),ve=r.convert(Y.type),L=T(Y.internalFormat,ue,ve,Y.normalized,Y.colorSpace,C.isXRRenderTarget===!0),X=qe(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,L,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,D.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(D.__webglDepthRenderbuffer=n.createRenderbuffer(),qt(D.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),le(n.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let Y=0;Y<M.mipmaps.length;Y++)gt(D.__webglFramebuffer[j][Y],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Y);else gt(D.__webglFramebuffer[j],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);x(M)?S(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let j=0,Y=H.length;j<Y;j++){let ue=H[j],ve=i.get(ue),L=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,ve.__webglTexture),le(L,ue),gt(D.__webglFramebuffer,C,ue,n.COLOR_ATTACHMENT0+j,L,0),x(ue)&&S(L)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,G.__webglTexture),le(j,M),M.mipmaps.length>0)for(let Y=0;Y<M.mipmaps.length;Y++)gt(D.__webglFramebuffer[Y],C,M,n.COLOR_ATTACHMENT0,j,Y);else gt(D.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,j,0);x(M)?S(j):M.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Bt(C)}function P(C){let M=C.textures;for(let D=0,G=M.length;D<G;D++){let H=M[D];if(x(H)&&H.mipmapsAutoUpdate===!0){let q=E(C),oe=i.get(H).__webglTexture;t.bindTexture(q,oe),S(q),t.unbindTexture()}}}let Ue=[];function Ie(C){if(C.samples>0){if(ge(C)===!1){let M=C.textures,D=C.width,G=C.height,H=n.COLOR_BUFFER_BIT,q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=i.get(C),j=M.length>1;if(j)for(let ue=0;ue<M.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ue=0;ue<M.length;ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(H|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(H|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,oe.__webglColorRenderbuffer[ue]);let ve=i.get(M[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ve,0)}n.blitFramebuffer(0,0,D,G,0,0,D,G,H,n.NEAREST),h===!0&&(Ue.length=0,Ue.push(n.COLOR_ATTACHMENT0+ue),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ue.push(q),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let ue=0;ue<M.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,oe.__webglColorRenderbuffer[ue]);let ve=i.get(M[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&h){let M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function qe(C){return Math.min(s.maxSamples,C.samples)}function ge(C){let M=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ne(C){let M=o.render.frame;c.get(C)!==M&&(c.set(C,M),C.update())}function W(C,M){let D=C.colorSpace,G=C.format,H=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||D!==po&&D!==Gi&&(ht.getTransfer(D)===xt?(G!==ii||H!==Mn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",D)),M}function ee(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Oe,this.resetTextureUnits=ie,this.getTextureUnits=me,this.setTextureUnits=be,this.setTexture2D=xe,this.setTexture2DArray=Ce,this.setTexture3D=Ge,this.setTextureCube=Me,this.rebindTextures=Wt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ge,this.dispose=V}function xb(n,e){function t(i,s=Gi){let r,o=ht.getTransfer(s);if(i===Mn)return n.UNSIGNED_BYTE;if(i===ql)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vu)return n.BYTE;if(i===wu)return n.SHORT;if(i===Lr)return n.UNSIGNED_SHORT;if(i===Yl)return n.INT;if(i===ti)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===ni)return n.HALF_FLOAT;if(i===Mu)return n.ALPHA;if(i===Su)return n.RGB;if(i===ii)return n.RGBA;if(i===di)return n.DEPTH_COMPONENT;if(i===yi)return n.DEPTH_STENCIL;if(i===Zl)return n.RED;if(i===Kl)return n.RED_INTEGER;if(i===ds)return n.RG;if(i===Jl)return n.RG_INTEGER;if(i===Ql)return n.RGBA_INTEGER;if(i===Vo||i===Wo||i===Xo||i===$o)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eh||i===th||i===nh||i===ih)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===eh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===th)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sh||i===rh||i===oh||i===ah||i===lh||i===Yo||i===hh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sh||i===rh)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ah)return r.COMPRESSED_R11_EAC;if(i===lh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Yo)return r.COMPRESSED_RG11_EAC;if(i===hh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ch||i===uh||i===dh||i===fh||i===ph||i===mh||i===gh||i===yh||i===_h||i===vh||i===wh||i===bh||i===xh||i===Mh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ch)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ph)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_h)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sh||i===Th||i===Eh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Sh)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ah||i===Ch||i===qo||i===Rh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ah)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new an({vertexShader:Mb,fragmentShader:Sb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new Ns(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends ei{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",h=1,l=null,c=null,f=null,p=null,u=null,m=null,b=typeof XRWebGLBinding<"u",g=new Ju,_={},v=t.getContextAttributes(),x=null,S=null,E=[],T=[],y=new Ee,w=null,I=null,R=new _n;R.viewport=new Pt;let k=new _n;k.viewport=new Pt;let z=[R,k],F=new Vl,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let xe=E[ae];return xe===void 0&&(xe=new Tr,E[ae]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(ae){let xe=E[ae];return xe===void 0&&(xe=new Tr,E[ae]=xe),xe.getGripSpace()},this.getHand=function(ae){let xe=E[ae];return xe===void 0&&(xe=new Tr,E[ae]=xe),xe.getHandSpace()};function Q(ae){let xe=T.indexOf(ae.inputSource);if(xe===-1)return;let Ce=E[xe];Ce!==void 0&&(Ce.update(ae.inputSource,ae.frame,l||o),Ce.dispatchEvent({type:ae.type,data:ae.inputSource}))}function $(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ce);for(let ae=0;ae<E.length;ae++){let xe=T[ae];xe!==null&&(T[ae]=null,E[ae].disconnect(xe))}B=null,V=null,g.reset();for(let ae in _)delete _[ae];if(e.setRenderTarget(x),u=null,p=null,f=null,s=null,S=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(y.width,y.height,!1),I!==null){let ae=I.camera;ae.fov=I.fov,ae.zoom=I.zoom,ae.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){a=ae,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ae){l=ae},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ce),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(y),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Ge=null,Me=null;v.depth&&(Me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=v.stencil?yi:di,Ge=v.stencil?Os:ti);let He={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(He),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new Un(p.textureWidth,p.textureHeight,{format:ii,type:Mn,depthTexture:new Bi(p.textureWidth,p.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Ce={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new Un(u.framebufferWidth,u.framebufferHeight,{format:ii,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(h),l=null,o=await s.requestReferenceSpace(a),Oe.setContext(s),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ce(ae){for(let xe=0;xe<ae.removed.length;xe++){let Ce=ae.removed[xe],Ge=T.indexOf(Ce);Ge>=0&&(T[Ge]=null,E[Ge].disconnect(Ce))}for(let xe=0;xe<ae.added.length;xe++){let Ce=ae.added[xe],Ge=T.indexOf(Ce);if(Ge===-1){for(let He=0;He<E.length;He++)if(He>=T.length){T.push(Ce),Ge=He;break}else if(T[He]===null){T[He]=Ce,Ge=He;break}if(Ge===-1)break}let Me=E[Ge];Me&&Me.connect(Ce)}}function Z(ae,xe){xe===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(xe.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let xe=ae.near,Ce=ae.far;g.texture!==null&&(g.depthNear>0&&(xe=g.depthNear),g.depthFar>0&&(Ce=g.depthFar)),F.near=k.near=R.near=xe,F.far=k.far=R.far=Ce,(B!==F.near||V!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),B=F.near,V=F.far),F.layers.mask=ae.layers.mask|6,R.layers.mask=F.layers.mask&-5,k.layers.mask=F.layers.mask&-3;let Ge=ae.parent,Me=F.cameras;Z(F,Ge);for(let He=0;He<Me.length;He++)Z(Me[He],Ge);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&ae.isPerspectiveCamera&&(I={camera:ae,fov:ae.fov,zoom:ae.zoom}),ie(ae,F,Ge)};function ie(ae,xe,Ce){Ce===null?ae.matrix.copy(xe.matrixWorld):(ae.matrix.copy(Ce.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(xe.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(xe.projectionMatrix),ae.projectionMatrixInverse.copy(xe.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=xr*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&u===null))return h},this.setFoveation=function(ae){h=ae,p!==null&&(p.fixedFoveation=ae),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ae)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(ae){return _[ae]};let me=null;function be(ae,xe){if(c=xe.getViewerPose(l||o),m=xe,c!==null){let Ce=c.views;u!==null&&(e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S));let Ge=!1;Ce.length!==F.cameras.length&&(F.cameras.length=0,Ge=!0);for(let Fe=0;Fe<Ce.length;Fe++){let le=Ce[Fe],Re=null;if(u!==null)Re=u.getViewport(le);else{let At=f.getViewSubImage(p,le);Re=At.viewport,Fe===0&&(e.setRenderTargetTextures(S,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(S))}let Ne=z[Fe];Ne===void 0&&(Ne=new _n,Ne.layers.enable(Fe),Ne.viewport=new Pt,z[Fe]=Ne),Ne.matrix.fromArray(le.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(le.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Re.x,Re.y,Re.width,Re.height),Fe===0&&(F.matrix.copy(Ne.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ge===!0&&F.cameras.push(Ne)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=i.getBinding();let Fe=f.getDepthInformation(Ce[0]);Fe&&Fe.isValid&&Fe.texture&&g.init(Fe,s.renderState)}if(Me&&Me.includes("camera-access")&&b){e.state.unbindTexture(),f=i.getBinding();for(let Fe=0;Fe<Ce.length;Fe++){let le=Ce[Fe].camera;if(le){let Re=_[le];Re||(Re=new Ao,_[le]=Re);let Ne=f.getCameraImage(le);Re.sourceTexture=Ne}}}}for(let Ce=0;Ce<E.length;Ce++){let Ge=T[Ce],Me=E[Ce];Ge!==null&&Me!==void 0&&Me.update(Ge,xe,l||o)}me&&me(ae,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),m=null}let Oe=new pm;Oe.setAnimationLoop(be),this.setAnimationLoop=function(ae){me=ae},this.dispose=function(){}}},Tb=new rt,Sm=new et;Sm.set(-1,0,0,0,1,0,0,0,1);function Eb(n,e){function t(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function i(g,_){_.color.getRGB(g.fogColor.value,Nu(n)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,v,x,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),f(g,_)):_.isMeshPhongMaterial?(r(g,_),c(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),p(g,_),_.isMeshPhysicalMaterial&&u(g,_,S)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),b(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(o(g,_),_.isLineDashedMaterial&&a(g,_)):_.isPointsMaterial?h(g,_,v,x):_.isSpriteMaterial?l(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,t(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,t(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===nn&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,t(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===nn&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,t(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,t(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let v=e.get(_),x=v.envMap,S=v.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(Tb.makeRotationFromEuler(S)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Sm),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,g.aoMapTransform))}function o(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,t(_.map,g.mapTransform))}function a(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function h(g,_,v,x){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*v,g.scale.value=x*.5,_.map&&(g.map.value=_.map,t(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function l(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,t(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function f(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function p(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function u(g,_,v){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===nn&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function b(g,_){let v=e.get(_).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ab(n,e,t,i){let s={},r={};function o(v,x){let S=x.program;i.uniformBlockBinding(v,S,s[v.id])}function a(v,x){let S=s[v.id];S===void 0&&(m(v),S=h(v),s[v.id]=S,v.addEventListener("dispose",g));let E=x.program;i.updateUBOMapping(v,E);let T=e.render.frame;r[v.id]!==T&&(l(v),r[v.id]=T)}function h(v){let x=n.createBuffer(),S=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function l(v){let x=s[v.id],S=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let T=0,y=S.length;T<y;T++){let w=S[T];if(Array.isArray(w))for(let I=0,R=w.length;I<R;I++)c(w[I],T,I,E);else c(w,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(v,x,S,E){if(p(v,x,S,E)===!0){let T=v.__offset,y=v.value;if(Array.isArray(y)){let w=0;for(let I=0;I<y.length;I++){let R=y[I],k=b(R,!0);f(R,v.__data,w),w+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function f(v,x,S){typeof v=="number"||typeof v=="boolean"?x[S]=v:v.isMatrix3?(x[S]=v.elements[0],x[S+1]=v.elements[1],x[S+2]=v.elements[2],x[S+3]=0,x[S+4]=v.elements[3],x[S+5]=v.elements[4],x[S+6]=v.elements[5],x[S+7]=0,x[S+8]=v.elements[6],x[S+9]=v.elements[7],x[S+10]=v.elements[8],x[S+11]=0):ArrayBuffer.isView(v)?x.set(v.subarray(0,x.length-S),S):v.toArray(x,S)}function p(v,x,S,E){let T=v.value,y=x+"_"+S;if(Array.isArray(T)){E[y]===void 0&&(E[y]=[]);let w=E[y],I=!1;for(let R=0;R<T.length;R++)u(T[R],w,R)===!0&&(I=!0);return I}return u(T,E,y)}function u(v,x,S){if(x[S]===void 0)return typeof v=="number"||typeof v=="boolean"?x[S]=v:ArrayBuffer.isView(v)?x[S]=v.slice():x[S]=v.clone(),!0;{let E=x[S];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return x[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){let x=v.uniforms,S=0,E=16;for(let y=0,w=x.length;y<w;y++){let I=Array.isArray(x[y])?x[y]:[x[y]];for(let R=0,k=I.length;R<k;R++){let z=I[R],F=Array.isArray(z.value)?z.value:[z.value],B=Array.isArray(x[y])||Array.isArray(z.value),V=S;for(let $=0,ce=F.length;$<ce;$++){let Z=F[$],ie=b(Z,B),me=S%E,be=me%ie.boundary,Oe=me+be;S+=be,Oe!==0&&E-Oe<ie.storage&&(S+=E-Oe),$===0&&(V=S),S+=ie.storage}let Q=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Q((S-V)/Float32Array.BYTES_PER_ELEMENT),z.__offset=V}}let T=S%E;return T>0&&(S+=E-T),v.__size=S,v.__cache={},this}function b(v,x){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",v),x===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){let x=v.target;x.removeEventListener("dispose",g),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function _(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:_}}var Cb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function Rb(){return _i===null&&(_i=new Mo(Cb,16,16,ds,ni),_i.name="DFG_LUT",_i.minFilter=vn,_i.magFilter=vn,_i.wrapS=ci,_i.wrapT=ci,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var Fh=class{constructor(e={}){let{canvas:t=Up(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:u=Mn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let b=u,g=new Set([Ql,Jl,Kl]),_=new Set([Mn,ti,Lr,Os,ql,jl]),v=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,y=[],w=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,k=!1,z=null,F=null,B=null,V=null;this._outputColorSpace=kn;let Q=0,$=0,ce=null,Z=-1,ie=null,me=new Pt,be=new Pt,Oe=null,ae=new We(0),xe=0,Ce=t.width,Ge=t.height,Me=1,He=null,it=null,Fe=new Pt(0,0,Ce,Ge),le=new Pt(0,0,Ce,Ge),Re=!1,Ne=new is,At=new wl,ct=!1,ut=!1,gt=new rt,qt=new U,Mt=new Pt,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function jt(){return ce===null?Me:1}let P=i;function Ue(A,O){return t.getContext(A,O)}let Ie,qe,ge,ne,W,ee,C,M,D,G,H,q,oe,j,Y,ue,ve,L,X,te,he,de,fe;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",pe,!1),P===null){let O="webgl2";if(P=Ue(O,A),P===null)throw Ue(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(A){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),je("WebGLRenderer: "+A.message),A}function _e(){Ie=new zv(P),Ie.init(),he=new xb(P,Ie),qe=new Rv(P,Ie,e,he),ge=new wb(P,Ie),qe.reversedDepthBuffer&&p&&ge.buffers.depth.setReversed(!0),F=P.createFramebuffer(),B=P.createFramebuffer(),V=P.createFramebuffer(),ne=new Vv(P),W=new ob,ee=new bb(P,Ie,ge,W,qe,he,ne),C=new Bv(R),M=new G0(P),de=new Av(P,M),D=new Hv(P,M,ne,de),G=new Xv(P,D,M,de,ne),L=new Wv(P,qe,ee),Y=new Iv(W),H=new rb(R,C,Ie,qe,de,Y),q=new Eb(R,W),oe=new lb,j=new pb(Ie),ve=new Ev(R,C,ge,G,m,h),ue=new vb(R,G,qe),fe=new Ab(P,ne,qe,ge),X=new Cv(P,Ie,ne),te=new Gv(P,Ie,ne),ne.programs=H.programs,R.capabilities=qe,R.extensions=Ie,R.properties=W,R.renderLists=oe,R.shadowMap=ue,R.state=ge,R.info=ne}b!==Mn&&(I=new Yv(b,t.width,t.height,a,s,r));let re=new Qu(R,P);this.xr=re,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=Ie.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ie.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(A){A===void 0||A===Me||(Me=A,this.setSize(Ce,Ge,!1))},this.getSize=function(A){return A.set(Ce,Ge)},this.setSize=function(A,O,se=!0){if(re.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=A,Ge=O,t.width=Math.floor(A*Me),t.height=Math.floor(O*Me),se===!0&&(t.style.width=A+"px",t.style.height=O+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(Ce*Me,Ge*Me).floor()},this.setDrawingBufferSize=function(A,O,se){Ce=A,Ge=O,Me=se,t.width=Math.floor(A*se),t.height=Math.floor(O*se),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(b===Mn){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(me)},this.getViewport=function(A){return A.copy(Fe)},this.setViewport=function(A,O,se,K){A.isVector4?Fe.set(A.x,A.y,A.z,A.w):Fe.set(A,O,se,K),ge.viewport(me.copy(Fe).multiplyScalar(jt()).round())},this.getScissor=function(A){return A.copy(le)},this.setScissor=function(A,O,se,K){A.isVector4?le.set(A.x,A.y,A.z,A.w):le.set(A,O,se,K),ge.scissor(be.copy(le).multiplyScalar(jt()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(A){ge.setScissorTest(Re=A)},this.setOpaqueSort=function(A){He=A},this.setTransparentSort=function(A){it=A},this.getClearColor=function(A){return A.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,se=!0){let K=0;if(A){let J=!1;if(ce!==null){let Se=ce.texture.format;J=g.has(Se)}if(J){let Se=ce.texture.type,Be=_.has(Se),Te=ve.getClearColor(),Le=ve.getClearAlpha(),Ye=Te.r,Ke=Te.g,lt=Te.b;Be?(v[0]=Ye,v[1]=Ke,v[2]=lt,v[3]=Le,P.clearBufferuiv(P.COLOR,0,v)):(x[0]=Ye,x[1]=Ke,x[2]=lt,x[3]=Le,P.clearBufferiv(P.COLOR,0,x))}else K|=P.COLOR_BUFFER_BIT}O&&(K|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(K|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&P.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),z=A},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),I!==null&&I.dispose(),ve.dispose(),oe.dispose(),j.dispose(),ee.dispose(),W.dispose(),C.dispose(),G.dispose(),D.dispose(),de.dispose(),fe.dispose(),H.dispose(),re.dispose(),re.removeEventListener("sessionstart",wt),re.removeEventListener("sessionend",fn),St.stop()};function De(A){A.preventDefault(),Ru("WebGLRenderer: Context Lost."),k=!0}function we(){Ru("WebGLRenderer: Context Restored."),k=!1;let A=ne.autoReset,O=ue.enabled,se=ue.autoUpdate,K=ue.needsUpdate,J=ue.type;_e(),ne.autoReset=A,ue.enabled=O,ue.autoUpdate=se,ue.needsUpdate=K,ue.type=J}function pe(A){je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ke(A){let O=A.target;O.removeEventListener("dispose",ke),Pe(O)}function Pe(A){Xe(A),W.remove(A)}function Xe(A){let O=W.get(A).programs;O!==void 0&&(O.forEach(function(se){H.releaseProgram(se)}),(A.isShaderMaterial||A.isNodeMaterial)&&H.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,se,K,J,Se){O===null&&(O=Bt);let Be=J.isMesh&&J.matrixWorld.determinantAffine()<0,Te=oa(A,O,se,K,J);ge.setMaterial(K,Be);let Le=se.index,Ye=1;if(K.wireframe===!0){if(Le=D.getWireframeAttribute(se),Le===void 0)return;Ye=2}let Ke=se.drawRange,lt=se.attributes.position,Ve=Ke.start*Ye,at=(Ke.start+Ke.count)*Ye;Se!==null&&(Ve=Math.max(Ve,Se.start*Ye),at=Math.min(at,(Se.start+Se.count)*Ye)),Le!==null?(Ve=Math.max(Ve,0),at=Math.min(at,Le.count)):lt!=null&&(Ve=Math.max(Ve,0),at=Math.min(at,lt.count));let zt=at-Ve;if(zt<0||zt===1/0)return;de.setup(J,K,Te,se,Le);let It,Tt=X;if(Le!==null&&(It=M.get(Le),Tt=te,Tt.setIndex(It)),J.isMesh)K.wireframe===!0?(ge.setLineWidth(K.wireframeLinewidth*jt()),Tt.setMode(P.LINES)):Tt.setMode(P.TRIANGLES);else if(J.isLine){let ln=K.linewidth;ln===void 0&&(ln=1),ge.setLineWidth(ln*jt()),J.isLineSegments?Tt.setMode(P.LINES):J.isLineLoop?Tt.setMode(P.LINE_LOOP):Tt.setMode(P.LINE_STRIP)}else J.isPoints?Tt.setMode(P.POINTS):J.isSprite&&Tt.setMode(P.TRIANGLES);if(J.isBatchedMesh)if(Ie.get("WEBGL_multi_draw"))Tt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let ln=J._multiDrawStarts,ze=J._multiDrawCounts,pn=J._multiDrawCount,yt=Le?M.get(Le).bytesPerElement:1,ys=W.get(K).currentProgram.getUniforms();for(let hn=0;hn<pn;hn++)ys.setValue(P,"_gl_DrawID",hn),Tt.render(ln[hn]/yt,ze[hn])}else if(J.isInstancedMesh)Tt.renderInstances(Ve,zt,J.count);else if(se.isInstancedBufferGeometry){let ln=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,ze=Math.min(se.instanceCount,ln);Tt.renderInstances(Ve,zt,ze)}else Tt.render(Ve,zt)};function dt(A,O,se,K){z!==null&&A.isNodeMaterial&&z.setObject(K,A),ct===!0&&Y.setState(A,se,!1),A.transparent===!0&&A.side===Gt&&A.forceSinglePass===!1?(A.side=nn,A.needsUpdate=!0,xi(A,O,K),A.side=cs,A.needsUpdate=!0,xi(A,O,K),A.side=Gt):xi(A,O,K)}this.compile=function(A,O,se=null){se===null&&(se=A),z!==null&&z.renderStart(A,O,se),T=j.get(se),T.init(O),w.push(T),se.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),A!==se&&A.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),T.setupLights(),z!==null&&z.updateLights(T.state.lightsArray),ut=this.localClippingEnabled,ct=Y.init(this.clippingPlanes,ut),ct===!0&&Y.setGlobalState(this.clippingPlanes,O),z!==null&&ue.render(T.state.shadowsArray,se,O);let K=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Se=J.material;if(Se)if(Array.isArray(Se))for(let Be=0;Be<Se.length;Be++){let Te=Se[Be];dt(Te,se,O,J),K.add(Te)}else dt(Se,se,O,J),K.add(Se)}),T=w.pop(),z!==null&&z.renderEnd(),K},this.compileAsync=function(A,O,se=null){let K=this.compile(A,O,se);return new Promise(J=>{function Se(){if(K.forEach(function(Be){let Le=W.get(Be).currentProgram;(Le===void 0||Le.isReady())&&K.delete(Be)}),K.size===0){J(A);return}setTimeout(Se,10)}Ie.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Ct=null;function Rt(A){Ct&&Ct(A)}function wt(){St.stop()}function fn(){St.start()}let St=new pm;St.setAnimationLoop(Rt),typeof self<"u"&&St.setContext(self),this.setAnimationLoop=function(A){Ct=A,re.setAnimationLoop(A),A===null?St.stop():St.start()},re.addEventListener("sessionstart",wt),re.addEventListener("sessionend",fn),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;z!==null&&z.renderStart(A,O);let se=re.enabled===!0&&re.isPresenting===!0,K=I!==null&&(ce===null||se)&&I.begin(R,ce);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(O),O=re.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,O,ce),T=j.get(A,w.length),T.init(O),T.state.textureUnits=ee.getTextureUnits(),w.push(T),gt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?At.setFromArrayCamera(O):Ne.setFromProjectionMatrix(gt,Xn,O.reversedDepth),ut=this.localClippingEnabled,ct=Y.init(this.clippingPlanes,ut),E=oe.get(A,y.length),E.init(),y.push(E),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Be=R.xr.getDepthSensingMesh();Be!==null&&Xt(Be,O,-1/0,R.sortObjects)}Xt(A,O,0,R.sortObjects),E.finish(),z!==null&&z.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(He,it),Wt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Wt&&ve.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),ct===!0&&Y.beginShadows();let J=T.state.shadowsArray;if(ue.render(J,A,O),ct===!0&&Y.endShadows(),(K&&I.hasRenderPass())===!1){let Be=E.opaque,Te=E.transmissive;if(T.setupLights(),O.isArrayCamera){let Le=O.cameras;if(Te.length>0)for(let Ye=0,Ke=Le.length;Ye<Ke;Ye++){let lt=Le[Ye];bn(Be,Te,A,lt)}Wt&&ve.render(A);for(let Ye=0,Ke=Le.length;Ye<Ke;Ye++){let lt=Le[Ye];sn(E,A,lt,lt.viewport)}}else Te.length>0&&bn(Be,Te,A,O),Wt&&ve.render(A),sn(E,A,O)}ce!==null&&$===0&&(ee.updateMultisampleRenderTarget(ce),ee.updateRenderTargetMipmap(ce)),K&&I.end(R),A.isScene===!0&&A.onAfterRender(R,A,O),de.resetDefaultState(),Z=-1,ie=null,w.pop(),w.length>0?(T=w[w.length-1],ee.setTextureUnits(T.state.textureUnits),ct===!0&&Y.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,z!==null&&z.renderEnd()};function Xt(A,O,se,K){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)se=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let Be=O.isArrayCamera?At:Ne;if(!A.frustumCulled||A.intersectsFrustum(Be)){K&&Mt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(gt);let Te=G.update(A),Le=A.material;Le.visible&&E.push(A,Te,Le,se,Mt.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Be=O.isArrayCamera?At:Ne;if(!A.frustumCulled||A.intersectsFrustum(Be)){let Te=G.update(A),Le=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Mt.copy(A.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Mt.copy(Te.boundingSphere.center)),Mt.applyMatrix4(A.matrixWorld).applyMatrix4(gt)),Array.isArray(Le)){let Ye=Te.groups;for(let Ke=0,lt=Ye.length;Ke<lt;Ke++){let Ve=Ye[Ke],at=Le[Ve.materialIndex];at&&at.visible&&E.push(A,Te,at,se,Mt.z,Ve,O)}}else Le.visible&&E.push(A,Te,Le,se,Mt.z,null,O)}}}let Se=A.children;for(let Be=0,Te=Se.length;Be<Te;Be++)Xt(Se[Be],O,se,K)}function sn(A,O,se,K){let{opaque:J,transmissive:Se,transparent:Be}=A;T.setupLightsView(se),ct===!0&&Y.setGlobalState(R.clippingPlanes,se),K&&ge.viewport(me.copy(K)),J.length>0&&Vi(J,O,se),Se.length>0&&Vi(Se,O,se),Be.length>0&&Vi(Be,O,se),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function bn(A,O,se,K){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[K.id]===void 0){let Ve=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[K.id]=new Un(1,1,{generateMipmaps:!0,type:Ve?ni:Mn,minFilter:Us,samples:Math.max(4,qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let Se=T.state.transmissionRenderTarget[K.id],Be=K.viewport||me;Se.setSize(Be.z*R.transmissionResolutionScale,Be.w*R.transmissionResolutionScale);let Te=R.getRenderTarget(),Le=R.getActiveCubeFace(),Ye=R.getActiveMipmapLevel();R.setRenderTarget(Se),R.getClearColor(ae),xe=R.getClearAlpha(),xe<1&&R.setClearColor(16777215,.5),R.clear(),Wt&&ve.render(se);let Ke=R.toneMapping;R.toneMapping=gi;let lt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),T.setupLightsView(K),ct===!0&&Y.setGlobalState(R.clippingPlanes,K),Vi(A,se,K),ee.updateMultisampleRenderTarget(Se),ee.updateRenderTargetMipmap(Se),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let at=0,zt=O.length;at<zt;at++){let It=O[at],{object:Tt,geometry:ln,material:ze,group:pn}=It;if(ze.side===Gt&&Tt.layers.test(K.layers)){let yt=ze.side;ze.side=nn,ze.needsUpdate=!0,gs(Tt,se,K,ln,ze,pn),ze.side=yt,ze.needsUpdate=!0,Ve=!0}}Ve===!0&&(ee.updateMultisampleRenderTarget(Se),ee.updateRenderTargetMipmap(Se))}R.setRenderTarget(Te,Le,Ye),R.setClearColor(ae,xe),lt!==void 0&&(K.viewport=lt),R.toneMapping=Ke}function Vi(A,O,se){let K=O.isScene===!0?O.overrideMaterial:null;for(let J=0,Se=A.length;J<Se;J++){let Be=A[J],{object:Te,geometry:Le,group:Ye}=Be,Ke=Be.material;Ke.allowOverride===!0&&K!==null&&(Ke=K),Te.layers.test(se.layers)&&gs(Te,O,se,Le,Ke,Ye)}}function gs(A,O,se,K,J,Se){z!==null&&J.isNodeMaterial&&z.setObject(A,J),A.onBeforeRender(R,O,se,K,J,Se),A.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(R,O,se,K,A,Se),J.transparent===!0&&J.side===Gt&&J.forceSinglePass===!1?(J.side=nn,J.needsUpdate=!0,R.renderBufferDirect(se,O,K,J,A,Se),J.side=cs,J.needsUpdate=!0,R.renderBufferDirect(se,O,K,J,A,Se),J.side=Gt):R.renderBufferDirect(se,O,K,J,A,Se),A.onAfterRender(R,O,se,K,J,Se)}function Vs(A){let O=0;for(let se of A)se.texture!==null&&O++;return O}function xi(A,O,se){O.isScene!==!0&&(O=Bt);let K=W.get(A),J=T.state.lights,Se=T.state.shadowsArray,Be=J.state.version,Te=H.getParameters(A,J.state,Se,O,se,T.state.lightProbeGridArray),Le=H.getProgramCacheKey(Te),Ye=K.programs;K.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,K.fog=O.fog;let Ke=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;K.envMap=C.get(A.envMap||K.environment,Ke),K.envMapRotation=K.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Ye===void 0&&(A.addEventListener("dispose",ke),Ye=new Map,K.programs=Ye,K.programVariants=new Map);let lt=Ye.get(Le);if(lt!==void 0){if(K.currentProgram===lt&&K.lightsStateVersion===Be)return Xs(A,Te),lt}else Te.uniforms=H.getUniforms(A),z!==null&&A.isNodeMaterial&&z.build(A,se,Te),A.onBeforeCompile(Te,R),lt=H.acquireProgram(Te,Le),Ye.set(Le,lt),K.uniforms=Te.uniforms;let Ve=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ve.clippingPlanes=Y.uniform),Xs(A,Te),K.needsLights=Hr(A),K.lightsStateVersion=Be,K.needsLights&&(Ve.ambientLightColor.value=J.state.ambient,Ve.sunLights.value=J.state.sun,Ve.sunLightShadows.value=J.state.sunShadow,Ve.directionalLights.value=J.state.directional,Ve.directionalLightShadows.value=J.state.directionalShadow,Ve.spotLights.value=J.state.spot,Ve.spotLightShadows.value=J.state.spotShadow,Ve.rectAreaLights.value=J.state.rectArea,Ve.ltc_1.value=J.state.rectAreaLTC1,Ve.ltc_2.value=J.state.rectAreaLTC2,Ve.pointLights.value=J.state.point,Ve.pointLightShadows.value=J.state.pointShadow,Ve.hemisphereLights.value=J.state.hemi,Ve.sunShadowMatrix.value=J.state.sunShadowMatrix,Ve.sunShadowCascade.value=J.state.sunShadowCascade,Ve.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ve.spotLightMatrix.value=J.state.spotLightMatrix,Ve.spotLightMap.value=J.state.spotLightMap,Ve.pointShadowMatrix.value=J.state.pointShadowMatrix),K.numLightProbeGrids=Vs(T.state.lightProbeGridArray),K.currentProgram=lt,K.uniformsList=null,lt}function Wi(A,O,se,K,J){let Se=W.get(A),Be=Se.currentProgram.id+","+K+","+J,Te=Se.programVariants.get(Be);return Te===void 0?(Te=xi(A,O,se),Se.programVariants.set(Be,Te)):(Se.currentProgram=Te,Se.uniformsList=null,Se.outputColorSpace=K,Se.toneMapping=J),Te}function Ws(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=kr.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Xs(A,O){let se=W.get(A);se.outputColorSpace=O.outputColorSpace,se.batching=O.batching,se.batchingColor=O.batchingColor,se.instancing=O.instancing,se.instancingColor=O.instancingColor,se.instancingMorph=O.instancingMorph,se.skinning=O.skinning,se.morphTargets=O.morphTargets,se.morphNormals=O.morphNormals,se.morphColors=O.morphColors,se.morphTargetsCount=O.morphTargetsCount,se.numClippingPlanes=O.numClippingPlanes,se.numIntersection=O.numClipIntersection,se.vertexAlphas=O.vertexAlphas,se.vertexTangents=O.vertexTangents,se.toneMapping=O.toneMapping}function oa(A,O,se,K,J){O.isScene!==!0&&(O=Bt),ee.resetTextureUnits();let Se=O.fog,Be=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?O.environment:null,Te=ce===null?R.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:ht.workingColorSpace,Le=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ye=C.get(K.envMap||Be,Le),Ke=K.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,lt=!!se.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ve=!!se.morphAttributes.position,at=!!se.morphAttributes.normal,zt=!!se.morphAttributes.color,It=gi;K.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(It=R.toneMapping);let Tt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,ln=Tt!==void 0?Tt.length:0,ze=W.get(K),pn=T.state.lights;if(ct===!0&&(ut===!0||A!==ie)){let Dt=A===ie&&K.id===Z;Y.setState(K,A,Dt)}let yt=!1,ys=!1;K.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==pn.state.version||J.isBatchedMesh&&ze.batching===!1||!J.isBatchedMesh&&ze.batching===!0||J.isBatchedMesh&&ze.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&ze.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&ze.instancing===!1||!J.isInstancedMesh&&ze.instancing===!0||J.isSkinnedMesh&&ze.skinning===!1||!J.isSkinnedMesh&&ze.skinning===!0||J.isInstancedMesh&&ze.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ze.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ze.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ze.instancingMorph===!1&&J.morphTexture!==null||ze.envMap!==Ye||K.fog===!0&&ze.fog!==Se||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==Y.numPlanes||ze.numIntersection!==Y.numIntersection)||ze.vertexAlphas!==Ke||ze.vertexTangents!==lt||ze.morphTargets!==Ve||ze.morphNormals!==at||ze.morphColors!==zt||ze.morphTargetsCount!==ln||ze.numLightProbeGrids!==Vs(T.state.lightProbeGridArray)?yt=!0:(ze.outputColorSpace!==Te||ze.toneMapping!==It)&&(ys=!0):(yt=!0,ze.__version=K.version);let hn=ze.currentProgram;(yt===!0||ys===!0)&&(hn=ys===!0?Wi(K,O,J,Te,It):xi(K,O,J),z&&K.isNodeMaterial&&z.onUpdateProgram(K,hn,ze));let aa=!1,Xi=!1,_s=!1,pt=hn.getUniforms(),tn=ze.uniforms;if(ge.useProgram(hn.program)&&(aa=!0,Xi=!0,_s=!0),K.id!==Z&&(Z=K.id,Xi=!0),aa||ie!==A){ge.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),pt.setValue(P,"projectionMatrix",A.projectionMatrix),pt.setValue(P,"viewMatrix",A.matrixWorldInverse);let Zt=pt.map.cameraPosition;Zt!==void 0&&Zt.setValue(P,qt.setFromMatrixPosition(A.matrixWorld)),qe.logarithmicDepthBuffer&&pt.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&pt.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),ie!==A&&(ie=A,Xi=!0,_s=!0)}if(ze.needsLights&&(pn.state.sunShadowMap.length>0&&pt.setValue(P,"sunShadowMap",pn.state.sunShadowMap,ee),pn.state.directionalShadowMap.length>0&&pt.setValue(P,"directionalShadowMap",pn.state.directionalShadowMap,ee),pn.state.spotShadowMap.length>0&&pt.setValue(P,"spotShadowMap",pn.state.spotShadowMap,ee),pn.state.pointShadowMap.length>0&&pt.setValue(P,"pointShadowMap",pn.state.pointShadowMap,ee)),J.isSkinnedMesh){pt.setOptional(P,J,"bindMatrix"),pt.setOptional(P,J,"bindMatrixInverse");let Dt=J.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),pt.setValue(P,"boneTexture",Dt.boneTexture,ee))}J.isBatchedMesh&&(pt.setOptional(P,J,"batchingTexture"),pt.setValue(P,"batchingTexture",J._matricesTexture,ee),pt.setOptional(P,J,"batchingIdTexture"),pt.setValue(P,"batchingIdTexture",J._indirectTexture,ee),pt.setOptional(P,J,"batchingColorTexture"),J._colorsTexture!==null&&pt.setValue(P,"batchingColorTexture",J._colorsTexture,ee));let qn=se.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&L.update(J,se,hn),(Xi||ze.receiveShadow!==J.receiveShadow)&&(ze.receiveShadow=J.receiveShadow,pt.setValue(P,"receiveShadow",J.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&O.environment!==null&&(tn.envMapIntensity.value=O.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Rb()),Xi){if(pt.setValue(P,"toneMappingExposure",R.toneMappingExposure),ze.needsLights&&zr(tn,_s),Se&&K.fog===!0&&q.refreshFogUniforms(tn,Se),q.refreshMaterialUniforms(tn,K,Me,Ge,T.state.transmissionRenderTarget[A.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Dt=S,Zt=0;for(let si of T.state.lightProbeGridArray)si.texture!==null&&(Dt.textures[Zt]=si.texture,Dt.min[Zt]=si.boundingBox.min,Dt.max[Zt]=si.boundingBox.max,Dt.resolution[Zt]=si.resolution,Dt.intensity[Zt]=si.intensity,Zt++);for(let si in Dt)Dt[si].length=Zt;tn.probesSH.value=Dt.textures,tn.probesMin.value=Dt.min,tn.probesMax.value=Dt.max,tn.probesResolution.value=Dt.resolution,tn.probesIntensity.value=Dt.intensity}kr.upload(P,Ws(ze),tn,ee)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(kr.upload(P,Ws(ze),tn,ee),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&pt.setValue(P,"center",J.center),pt.setValue(P,"modelViewMatrix",J.modelViewMatrix),pt.setValue(P,"normalMatrix",J.normalMatrix),pt.setValue(P,"modelMatrix",J.matrixWorld),K.uniformsGroups!==void 0){let Dt=K.uniformsGroups;for(let Zt=0,si=Dt.length;Zt<si;Zt++){let fd=Dt[Zt];fe.update(fd,hn),fe.bind(fd,hn)}}return hn}function zr(A,O){A.ambientLightColor.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Hr(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(A,O,se){let K=W.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),W.get(A.texture).__webglTexture=O,W.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:se,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let se=W.get(A);se.__webglFramebuffer=O,se.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,se=0){ce=A,Q=O,$=se;let K=null,J=!1,Se=!1;if(A){let Te=W.get(A);if(Te.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(P.FRAMEBUFFER,Te.__webglFramebuffer),me.copy(A.viewport),be.copy(A.scissor),Oe=A.scissorTest,ge.viewport(me),ge.scissor(be),ge.setScissorTest(Oe),Z=-1;return}else if(Te.__webglFramebuffer===void 0)ee.setupRenderTarget(A);else if(Te.__hasExternalTextures)ee.rebindTextures(A,W.get(A.texture).__webglTexture,W.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ke=A.depthTexture;if(Te.__boundDepthTexture!==Ke){if(Ke!==null&&W.has(Ke)&&(A.width!==Ke.image.width||A.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(A)}}let Le=A.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Se=!0);let Ye=W.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ye[O])?K=Ye[O][se]:K=Ye[O],J=!0):A.samples>0&&ee.useMultisampledRTT(A)===!1?K=W.get(A).__webglMultisampledFramebuffer:Array.isArray(Ye)?K=Ye[se]:K=Ye,me.copy(A.viewport),be.copy(A.scissor),Oe=A.scissorTest}else me.copy(Fe).multiplyScalar(Me).round(),be.copy(le).multiplyScalar(Me).round(),Oe=Re;if(se!==0&&(K=F),ge.bindFramebuffer(P.FRAMEBUFFER,K)&&ge.drawBuffers(A,K),ge.viewport(me),ge.scissor(be),ge.setScissorTest(Oe),J){let Te=W.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te.__webglTexture,se)}else if(Se){let Te=O;for(let Le=0;Le<A.textures.length;Le++){let Ye=W.get(A.textures[Le]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Le,Ye.__webglTexture,se,Te)}}else if(A!==null&&se!==0){let Te=W.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Te.__webglTexture,se)}Z=-1};function Gr(A){let O=W.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=qe.textureFormatReadable(A.format),O.__typeReadable=qe.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,se,K,J,Se,Be,Te=0){if(!(A&&A.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=W.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Le=Le[Be]),Array.isArray(Le)&&(Le=Le[0]),Le){let Ye=ge.getBoundFramebuffer(P.READ_FRAMEBUFFER);ge.bindFramebuffer(P.READ_FRAMEBUFFER,Le);try{let Ke=A.textures[Te],lt=Ke.format,Ve=Ke.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te);let at=Gr(Ke);if(at.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-K&&se>=0&&se<=A.height-J&&P.readPixels(O,se,K,J,he.convert(lt),he.convert(Ve),Se)}finally{ge.bindFramebuffer(P.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(A,O,se,K,J,Se,Be,Te=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=W.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Le=Le[Be]),Array.isArray(Le)&&(Le=Le[0]),Le)if(O>=0&&O<=A.width-K&&se>=0&&se<=A.height-J){let Ye=ge.getBoundFramebuffer(P.READ_FRAMEBUFFER);ge.bindFramebuffer(P.READ_FRAMEBUFFER,Le);let Ke=A.textures[Te],lt=Ke.format,Ve=Ke.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te);let at=Gr(Ke);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,zt),P.bufferData(P.PIXEL_PACK_BUFFER,Se.byteLength,P.STREAM_READ),P.readPixels(O,se,K,J,he.convert(lt),he.convert(Ve),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(P.READ_FRAMEBUFFER,Ye);let It=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Bp(P,It,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,zt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Se),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(zt),P.deleteSync(It),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,se=0){let K=Math.pow(2,-se),J=Math.floor(A.image.width*K),Se=Math.floor(A.image.height*K),Be=O!==null?O.x:0,Te=O!==null?O.y:0;ee.setTexture2D(A,0),ge.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,se,0,0,Be,Te,J,Se),ge.unbindTexture()},this.copyTextureToTexture=function(A,O,se=null,K=null,J=0,Se=0){let Be,Te,Le,Ye,Ke,lt,Ve,at,zt,It=A.isCompressedTexture?A.mipmaps[Se]:A.image;if(se!==null)Be=se.max.x-se.min.x,Te=se.max.y-se.min.y,Le=se.isBox3?se.max.z-se.min.z:1,Ye=se.min.x,Ke=se.min.y,lt=se.isBox3?se.min.z:0;else{let pt=Math.pow(2,-J);Be=Math.floor(A.width*pt),Te=Math.floor(A.height*pt),A.isDataArrayTexture?Le=It.depth:A.isData3DTexture?Le=Math.floor(It.depth*pt):Le=1,Ye=0,Ke=0,lt=0}K!==null?(Ve=K.x,at=K.y,zt=K.z):(Ve=0,at=0,zt=0);let Tt=he.convert(O.format),ln=he.convert(O.type),ze;O.isData3DTexture?(ee.setTexture3D(O,0),ze=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ee.setTexture2DArray(O,0),ze=P.TEXTURE_2D_ARRAY):(ee.setTexture2D(O,0),ze=P.TEXTURE_2D),ge.activeTexture(P.TEXTURE0),ge.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),ge.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ge.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);let pn=ge.getParameter(P.UNPACK_ROW_LENGTH),yt=ge.getParameter(P.UNPACK_IMAGE_HEIGHT),ys=ge.getParameter(P.UNPACK_SKIP_PIXELS),hn=ge.getParameter(P.UNPACK_SKIP_ROWS),aa=ge.getParameter(P.UNPACK_SKIP_IMAGES);ge.pixelStorei(P.UNPACK_ROW_LENGTH,It.width),ge.pixelStorei(P.UNPACK_IMAGE_HEIGHT,It.height),ge.pixelStorei(P.UNPACK_SKIP_PIXELS,Ye),ge.pixelStorei(P.UNPACK_SKIP_ROWS,Ke),ge.pixelStorei(P.UNPACK_SKIP_IMAGES,lt);let Xi=A.isDataArrayTexture||A.isData3DTexture,_s=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let pt=W.get(A),tn=W.get(O),qn=W.get(pt.__renderTarget),Dt=W.get(tn.__renderTarget);ge.bindFramebuffer(P.READ_FRAMEBUFFER,qn.__webglFramebuffer),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Zt=0;Zt<Le;Zt++)Xi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,W.get(A).__webglTexture,J,lt+Zt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,W.get(O).__webglTexture,Se,zt+Zt)),P.blitFramebuffer(Ye,Ke,Ye+Be,Ke+Te,Ve,at,Ve+Be,at+Te,P.DEPTH_BUFFER_BIT,P.NEAREST);ge.bindFramebuffer(P.READ_FRAMEBUFFER,null),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||W.has(A)){let pt=W.get(A),tn=W.get(O);ge.bindFramebuffer(P.READ_FRAMEBUFFER,B),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,V);for(let qn=0;qn<Le;qn++)Xi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.__webglTexture,J,lt+qn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pt.__webglTexture,J),_s?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,tn.__webglTexture,Se,zt+qn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,tn.__webglTexture,Se),J!==0?P.blitFramebuffer(Ye,Ke,Ye+Be,Ke+Te,Ve,at,Ve+Be,at+Te,P.COLOR_BUFFER_BIT,P.NEAREST):_s?P.copyTexSubImage3D(ze,Se,Ve,at,zt+qn,Ye,Ke,Be,Te):P.copyTexSubImage2D(ze,Se,Ve,at,Ye,Ke,Be,Te);ge.bindFramebuffer(P.READ_FRAMEBUFFER,null),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else _s?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(ze,Se,Ve,at,zt,Be,Te,Le,Tt,ln,It.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(ze,Se,Ve,at,zt,It.width,It.height,Le,Tt,It.data):P.texSubImage3D(ze,Se,Ve,at,zt,Be,Te,Le,Tt,ln,It):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Se,Ve,at,Be,Te,Tt,ln,It.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Se,Ve,at,It.width,It.height,Tt,It.data):P.texSubImage2D(P.TEXTURE_2D,Se,Ve,at,Be,Te,Tt,ln,It);ge.pixelStorei(P.UNPACK_ROW_LENGTH,pn),ge.pixelStorei(P.UNPACK_IMAGE_HEIGHT,yt),ge.pixelStorei(P.UNPACK_SKIP_PIXELS,ys),ge.pixelStorei(P.UNPACK_SKIP_ROWS,hn),ge.pixelStorei(P.UNPACK_SKIP_IMAGES,aa),Se===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&P.generateMipmap(ze),ge.unbindTexture()},this.initRenderTarget=function(A){W.get(A).__webglFramebuffer===void 0&&ee.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ee.setTextureCube(A,0):A.isData3DTexture?ee.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ee.setTexture2DArray(A,0):ee.setTexture2D(A,0),ge.unbindTexture()},this.resetState=function(){Q=0,$=0,ce=null,ge.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var Em={type:"change"},td={type:"start"},Cm={type:"end"},Bh=new ns,Am=new yn,Ib=Math.cos(70*Du.DEG2RAD),en=new U,Sn=2*Math.PI,vt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ed=1e-6,zh=class extends Bo{constructor(e,t=null){super(e,t),this.state=vt.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ls.ROTATE,MIDDLE:ls.DOLLY,RIGHT:ls.PAN},this.touches={ONE:hs.ROTATE,TWO:hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new kt,this._lastTargetPosition=new U,this._quat=new kt().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ir,this._sphericalDelta=new Ir,this._scale=1,this._panOffset=new U,this._rotateStart=new Ee,this._rotateEnd=new Ee,this._rotateDelta=new Ee,this._panStart=new Ee,this._panEnd=new Ee,this._panDelta=new Ee,this._dollyStart=new Ee,this._dollyEnd=new Ee,this._dollyDelta=new Ee,this._dollyDirection=new U,this._mouse=new Ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Db.bind(this),this._onPointerDown=Pb.bind(this),this._onPointerUp=Lb.bind(this),this._onContextMenu=zb.bind(this),this._onMouseWheel=Fb.bind(this),this._onKeyDown=Ub.bind(this),this._onTouchStart=Ob.bind(this),this._onTouchMove=Bb.bind(this),this._onMouseDown=Nb.bind(this),this._onMouseMove=kb.bind(this),this._interceptControlDown=Hb.bind(this),this._interceptControlUp=Gb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=vt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Em),this.update(),this.state=vt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;en.copy(t).sub(this.target),en.applyQuaternion(this._quat),this._spherical.setFromVector3(en),this.autoRotate&&this.state===vt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Sn:i>Math.PI&&(i-=Sn),s<-Math.PI?s+=Sn:s>Math.PI&&(s-=Sn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(en.setFromSpherical(this._spherical),en.applyQuaternion(this._quatInverse),t.copy(this.target).add(en),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=en.length();o=this._clampDistance(a*this._scale);let h=a-o;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){let a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;let l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=en.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Bh.origin.copy(this.object.position),Bh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bh.direction))<Ib?this.object.lookAt(this.target):(Am.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bh.intersectPlane(Am,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ed||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ed||this._lastTargetPosition.distanceToSquared(this.target)>ed?(this.dispatchEvent(Em),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Sn/60*this.autoRotateSpeed*e:Sn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){en.setFromMatrixColumn(t,0),en.multiplyScalar(-e),this._panOffset.add(en)}_panUp(e,t){this.screenSpacePanning===!0?en.setFromMatrixColumn(t,1):(en.setFromMatrixColumn(t,0),en.crossVectors(this.object.up,en)),en.multiplyScalar(e),this._panOffset.add(en)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;en.copy(s).sub(this.target);let r=en.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ee,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Pb(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Db(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Lb(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Cm),this.state=vt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Nb(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ls.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=vt.DOLLY;break;case ls.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=vt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=vt.ROTATE}break;case ls.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=vt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=vt.PAN}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(td)}function kb(n){switch(this.state){case vt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case vt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case vt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Fb(n){this.enabled===!1||this.enableZoom===!1||this.state!==vt.NONE||(n.preventDefault(),this.dispatchEvent(td),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Cm))}function Ub(n){this.enabled!==!1&&this._handleKeyDown(n)}function Ob(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case hs.ROTATE:if(this.enableRotate===!1){this.state=vt.NONE;break}this._handleTouchStartRotate(n),this.state=vt.TOUCH_ROTATE;break;case hs.PAN:if(this.enablePan===!1){this.state=vt.NONE;break}this._handleTouchStartPan(n),this.state=vt.TOUCH_PAN;break;default:this.state=vt.NONE}break;case 2:switch(this.touches.TWO){case hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=vt.TOUCH_DOLLY_PAN;break;case hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=vt.TOUCH_DOLLY_ROTATE;break;default:this.state=vt.NONE}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(td)}function Bb(n){switch(this._trackPointer(n),this.state){case vt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case vt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case vt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case vt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=vt.NONE}}function zb(n){this.enabled!==!1&&n.preventDefault()}function Hb(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Gb(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Tn(n){let e=n>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Hh=n=>{let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return e>>>0},Qo=n=>new We(n),zs={pomegranate:{trunks:2,height:1.9,boughs:6,len:1.9,rise:.75,curl:.12,droop:.05,fan:3,depth:2,rad:.17,bark:"#7a6150",leaf:["#3f7a45","#c9a13a","#7d5a3c"],sprig:[.34,.12],dens:4.6,blossom:"#e2492f",heart:"#f6c453",fruit:"#b5283a",fruitSize:.17},olive:{trunks:1,height:1.5,boughs:7,len:1.9,rise:.62,curl:.3,droop:.02,fan:3,depth:2,rad:.24,bark:"#8b8273",leaf:["#93ab86","#bdae6a","#857055"],sprig:[.3,.06],dens:5.2,blossom:"#f3efd6",heart:"#d9c25c",fruit:"#4a3b52",fruitSize:.09,shoots:4},cedar:{trunks:1,height:5.2,boughs:9,len:2.5,rise:.08,curl:.06,droop:.02,fan:4,depth:1,rad:.27,bark:"#6c5444",leaf:["#3f7566","#929a58","#7c5c3e"],sprig:[.36,.09],dens:6.5,flat:1,up:.25,from:.24,taper:.66,blossom:"#e5c98a",heart:"#b98a45",fruit:"#8f6a45",fruitSize:.13},fig:{trunks:1,height:1.25,boughs:7,len:2.2,rise:.42,curl:.2,droop:0,fan:3,depth:2,rad:.25,bark:"#938a7d",leaf:["#5b9a3f","#d3b33c","#82603c"],sprig:[.4,.27],dens:3.4,blossom:"#dfe7a2",heart:"#a9bd52",fruit:"#5d3566",fruitSize:.15},almond:{trunks:1,height:1.9,boughs:6,len:1.9,rise:.95,curl:.1,droop:-.03,fan:3,depth:2,rad:.15,bark:"#5f5148",leaf:["#7fae57","#d8b24b","#8a6743"],sprig:[.28,.07],dens:4.2,blossom:"#f7d3de",heart:"#c2476f",fruit:"#b08d5b",fruitSize:.1},vine:{trunks:1,height:2.2,boughs:6,len:2.1,rise:.02,curl:.34,droop:.05,fan:3,depth:2,rad:.13,bark:"#6e5846",leaf:["#5c8f3c","#cf9434","#7a4d33"],sprig:[.34,.25],dens:4.2,arbor:1,blossom:"#e9efc0",heart:"#b7c662",fruit:"#4b2f6b",fruitSize:.1,cluster:7},date:{trunks:1,height:4.1,boughs:11,len:2.3,palm:1,rad:.2,bark:"#8d6f4e",leaf:["#4f8a4c","#c8ab45","#8c6b3f"],sprig:[.52,.05],dens:16,blossom:"#f1e2ae",heart:"#d1a947",fruit:"#a2572a",fruitSize:.09,cluster:9},apple:{trunks:1,height:1.35,boughs:7,len:1.75,rise:.7,curl:.16,droop:.05,fan:3,depth:2,rad:.18,bark:"#77695a",leaf:["#4b8d46","#d6a93b","#85603c"],sprig:[.3,.13],dens:4.8,blossom:"#fbe6e4",heart:"#e3a13b",fruit:"#c8402f",fruitSize:.16},oak:{trunks:1,height:1.9,boughs:8,len:2.25,rise:.5,curl:.22,droop:0,fan:3,depth:2,rad:.33,bark:"#6d6152",leaf:["#467a3c","#c58a32","#7c5335"],sprig:[.34,.16],dens:4.4,blossom:"#dfe3a0",heart:"#a7a04b",fruit:"#9a7440",fruitSize:.1}},Rm=Object.keys(zs);function Im(n,e,t){let i=zs[n]||zs.fig,s=Tn(e),r=[],o=[],a=[],h=[],l=[],c=[],f=Qo(i.bark),p=new U(0,1,0),u=new U,m=Math.max(i.boughs,Math.min(12,t));function b(x,S,E,T,y=1){let w=r.length/3,I=new U(1,0,0);for(let R=0;R<x.length;R++){let k=u.copy(x[Math.min(R+1,x.length-1)]).sub(x[Math.max(R-1,0)]).normalize().clone();Math.abs(k.dot(I))>.95&&I.set(0,0,1),I.addScaledVector(k,-I.dot(k)).normalize();let z=k.clone().cross(I),F=S+(E-S)*(R/(x.length-1));for(let B=0;B<T;B++){let V=B/T*Math.PI*2,Q=I.x*Math.cos(V)+z.x*Math.sin(V),$=I.y*Math.cos(V)+z.y*Math.sin(V),ce=I.z*Math.cos(V)+z.z*Math.sin(V);r.push(x[R].x+Q*F,x[R].y+$*F,x[R].z+ce*F),o.push(Q,$,ce);let Z=y*(.82+s()*.3);a.push(f.r*Z,f.g*Z,f.b*Z)}if(R)for(let B=0;B<T;B++){let V=w+(R-1)*T+B,Q=w+(R-1)*T+(B+1)%T;h.push(V,V+T,Q,Q,V+T,Q+T)}}}function g(x,S,E,T,y,w){let I=y===0?5:3,R=[x.clone()],k=S.clone().normalize(),z=x.clone();for(let V=0;V<I;V++)k.x+=(s()-.5)*i.curl*2,k.z+=(s()-.5)*i.curl*2,k.y+=(s()-.5)*i.curl+(i.up||0)*(V/I)*.5-(i.droop||0)*(1+V*.5),i.arbor&&(k.y=(2.45-z.y)*.9),k.normalize(),z.addScaledVector(k,E/I),R.push(z.clone());b(R,T,Math.max(.012,T*.34),y===0?6:4,1+y*.08);let F=y>=i.depth,B=Math.round(E*i.dens*(F?1.5:y===0?.25:.8));for(let V=0;V<B;V++){let Q=F?.12+s()*.9:.45+s()*.55,$=Math.min(R.length-1.001,Q*(R.length-1)),ce=R[Math.floor($)],Z=R[Math.floor($)+1],ie=ce.clone().lerp(Z,$%1),me=new U((s()-.5)*2,i.flat?.15:(s()-.35)*1.5,(s()-.5)*2).addScaledVector(k,.8).normalize();ie.addScaledVector(me,.05+s()*.14),l.push({pos:ie,out:me,bough:w,t:Q})}if(!F)for(let V=0;V<i.fan+(y===0&&i.flat?2:0);V++){let Q=.38+.62*((V+.4+s()*.5)/(i.fan+1)),$=Math.min(R.length-1.001,Q*(R.length-1)),ce=R[Math.floor($)],Z=R[Math.floor($)+1],ie=ce.clone().lerp(Z,$%1),me=V%2?1:-1,be=k.clone().cross(p).normalize().multiplyScalar(me*(.7+s()*.5)),Oe=k.clone().multiplyScalar(.75).add(be);Oe.y+=i.flat?0:(s()-.15)*i.rise*1.1,g(ie,Oe,E*(.5+s()*.2),T*.5,y+1,w)}y===0&&c.push({bough:w,pos:R[R.length-1].clone()})}if(i.palm){let x=[],S=(s()-.5)*.5;for(let T=0;T<=9;T++){let y=T/9;x.push(new U(S*y*y,i.height*y,(s()-.5)*.04))}b(x,i.rad*1.25,i.rad*.85,8);let E=x[9];for(let T=0;T<m+3;T++){let y=T*2.39996+s()*.3,w=.95-T/(m+3)*.85,I=[],R=E.clone(),k=new U(Math.cos(y),w*1.1,Math.sin(y)).normalize(),z=T%m;I.push(R.clone());for(let F=0;F<8;F++)k.y-=.2+F*.012,k.normalize(),R.addScaledVector(k,i.len/8),I.push(R.clone());b(I,.045,.012,4,1.05);for(let F=0;F<30;F++){let B=(.16+F/30*.83)*8,V=I[Math.floor(B)],Q=I[Math.min(8,Math.floor(B)+1)],$=Q.clone().sub(V).normalize(),ce=$.clone().cross(p).normalize().multiplyScalar(F%2?1:-1);l.push({pos:V.clone().lerp(Q,B%1),out:ce.addScaledVector($,.75).add(new U(0,-.12,0)).normalize(),bough:z,t:F/30,frond:1-Math.abs(F/30-.35)*.9})}T<m&&c.push({bough:z,pos:I[4].clone().add(new U(0,-.15,0))})}return v(E.y+1.1,2.4)}let _=[];for(let x=0;x<i.trunks;x++){let S=[],E=x/i.trunks*Math.PI*2+s(),T=9;for(let y=0;y<=T;y++){let w=y/T,I=E+w*(i.trunks>1?4.2:.8),R=i.trunks>1?.19*(1-w*.35):i.arbor?.14*Math.sin(w*9):.08*Math.sin(w*4+E);S.push(new U(Math.cos(I)*R,i.height*w,Math.sin(I)*R))}b(S,i.rad*1.35,i.rad*(i.flat?.25:.62),7),_.push(S);for(let y=0;y<4;y++){let w=s()*6.283,I=new U(Math.cos(w),-.1,Math.sin(w)),R=S[0].clone().add(new U(0,.16,0));b([R,R.clone().addScaledVector(I,.3),R.clone().addScaledVector(I,.62).setY(-.06)],i.rad*.55,i.rad*.12,5,.95)}}for(let x=0;x<m;x++){let S=_[x%_.length],E=i.flat?i.from+(1-i.from)*(x/(m-.4)):i.arbor?.98:.68+.32*(x/m),T=Math.min(S.length-1.001,E*(S.length-1)),y=S[Math.floor(T)].clone().lerp(S[Math.floor(T)+1],T%1),w=x*2.39996+s()*.4,I=i.flat?i.rise:i.rise*(.65+x/m*1.1),R=i.len*(i.flat?1-i.taper*(E-i.from)/(1-i.from):.85+s()*.3);g(y,new U(Math.cos(w),I,Math.sin(w)),R,i.rad*(i.flat?.4:.55),0,x)}if(i.arbor){let E=(y,w)=>b([new U(y,-.1,w),new U(y,1.25,w),new U(y,2.5,w)],.07,.06,5,.85),T=(y,w)=>b([y,y.clone().lerp(w,.5),w],.045,.045,4,.9);for(let y of[-1.75,1.75])for(let w of[-1.75,1.75])E(y,w);for(let y=0;y<5;y++){let w=-1.9+3.8*y/4;T(new U(w,2.5,-1.75-.3),new U(w,2.5,1.75+.3)),y%2===0&&T(new U(-1.75-.3,2.5-.08,w),new U(1.75+.3,2.5-.08,w))}}for(let x=0;x<(i.shoots||0);x++){let S=x/i.shoots*6.283+.6+s()*.5,E=new U(Math.cos(S)*1.25,0,Math.sin(S)*1.25),T=E.clone().add(new U((s()-.5)*.2,.85+s()*.3,(s()-.5)*.2));b([E,E.clone().lerp(T,.5),T],.035,.012,4,1.05);for(let y=0;y<12;y++)l.push({pos:E.clone().lerp(T,.3+s()*.75),out:new U(s()-.5,.5+s()*.4,s()-.5).normalize(),bough:x%m,t:1})}return v();function v(x,S){let E=new Nt;E.setAttribute("position",new $e(r,3)),E.setAttribute("normal",new $e(o,3)),E.setAttribute("color",new $e(a,3)),E.setIndex(h);let T=x||0,y=S||0;for(let w of l)T=Math.max(T,w.pos.y),y=Math.max(y,Math.hypot(w.pos.x,w.pos.z));return{wood:E,leaves:l,tips:c,boughs:m,height:T,width:y,sp:i}}}var wi=(n,e="#ffffff")=>{let t=Qo(e),i=n.attributes.position.count,s=new Float32Array(i*3);for(let r=0;r<i;r++)s[r*3]=t.r,s[r*3+1]=t.g,s[r*3+2]=t.b;return n.setAttribute("color",new Ht(s,3)),n};function Gh(n){let e=[],t=[],i=[];for(let r of n){let o=r.index?r.toNonIndexed():r;e.push(...o.attributes.position.array),t.push(...o.attributes.normal.array),i.push(...o.attributes.color.array)}let s=new Nt;return s.setAttribute("position",new $e(e,3)),s.setAttribute("normal",new $e(t,3)),s.setAttribute("color",new $e(i,3)),s}function ea(n,e){let t=[],i=[],s=[],r=(a,h,l)=>{let c=Math.cos(a),f=Math.sin(a),p=Math.cos(h),u=Math.sin(h),m=(S,E,T)=>{let y=E*p-T*u,w=E*u+T*p;return[S*c+w*f,y,-S*f+w*c]},b=m(0,0,0),g=m(0,n*.5,-e*.18),_=m(0,n,0),v=m(-e,n*.45,e*.16),x=m(e,n*.45,e*.16);for(let[S,E]of[[[b,g,v],.9],[[v,g,_],1.06],[[b,x,g],1],[[x,_,g],1.14]])for(let T of S)t.push(...T),i.push(l*E,l*E,l*E),s.push(T[0]*.5,.85,T[2]*.5)};r(0,.35,1),r(2.1,.8,.9),r(4.2,.75,1.08);let o=new Nt;return o.setAttribute("position",new $e(t,3)),o.setAttribute("normal",new $e(s,3)),o.setAttribute("color",new $e(i,3)),o}function nd(n,e){let t=[],i=[],s=[],r=Qo(n),o=Qo(e);for(let h=0;h<5;h++){let l=h/5*6.283,c=l+.5,f=l-.5;[[0,0,0],[Math.cos(f)*.75,.24,Math.sin(f)*.75],[Math.cos(l),.34,Math.sin(l)],[0,0,0],[Math.cos(l),.34,Math.sin(l)],[Math.cos(c)*.75,.24,Math.sin(c)*.75]].forEach((u,m)=>{t.push(...u),s.push(0,1,0);let b=m%3===0?.82:1.04;i.push(r.r*b,r.g*b,r.b*b)})}let a=new Nt;return a.setAttribute("position",new $e(t,3)),a.setAttribute("normal",new $e(s,3)),a.setAttribute("color",new $e(i,3)),Gh([a,wi(new Io(.2).translate(0,.14,0),`#${o.getHexString()}`)])}var Pm=n=>wi(new Cr(1,1),n),Dm=()=>Gh([wi(new zi(.5,7,6).scale(.72,1.25,.72),"#ffffff"),wi(new Er(.34,.4,5).rotateX(Math.PI).translate(0,.72,0),"#9fb37a")]);function Lm(){return Gh([wi(new mi(.13,.2,.7,6).translate(0,.35,0),"#cfc3b4"),wi(new zi(.52,9,5,0,6.283,0,1.5).scale(1,.72,1).translate(0,.62,0),"#8c6f86"),wi(new pi(.5,9).rotateX(Math.PI/2).translate(0,.64,0),"#574258")])}function Nm(n){let e=Tn(n),t=[],i=[],s=.9+e()*.5,r=.55+e()*.5,o=(e()-.5)*.8;for(let h=0;h<=8;h++){let l=h/8;i.push(new U((l-.5)*2*s,Math.sin(l*Math.PI)*r-.05,Math.sin(l*3)*o))}let a=new Ar(i);t.push(wi(new Po(a,10,.032,4),e()>.5?"#6d4a4c":"#5f5340"));for(let h=0;h<9;h++){let l=.06+e()*.88,c=a.getPoint(l),f=e()*6.283,p=new U(Math.cos(f)*.5,.7+e()*.4,Math.sin(f)).normalize(),u=new Er(.028,.17,3).translate(0,.08,0);u.applyQuaternion(new kt().setFromUnitVectors(new U(0,1,0),p)),u.translate(c.x,c.y,c.z),t.push(wi(u,"#a98a72"))}for(let h=0;h<6;h++){let l=a.getPoint(.1+e()*.8),c=ea(.24,.1);c.rotateZ((e()-.5)*2).rotateY(e()*6).translate(l.x,l.y,l.z);let f=c.attributes.color,p=Qo("#6f7d4b");for(let u=0;u<f.count;u++)f.setXYZ(u,f.getX(u)*p.r,f.getY(u)*p.g,f.getZ(u)*p.b);t.push(c)}return Gh(t)}var ta=()=>{let n=new Cr(.5,1),e=n.attributes.position,t=Tn(11),i={};for(let s=0;s<e.count;s++){let r=`${e.getX(s).toFixed(3)},${e.getY(s).toFixed(3)},${e.getZ(s).toFixed(3)}`,o=i[r]??=.86+t()*.26;e.setXYZ(s,e.getX(s)*o,e.getY(s)*o*.86,e.getZ(s)*o)}return n.computeVertexNormals(),wi(n,"#ffffff")},km=()=>{let n=[],e=[],t=[];for(let s=0;s<5;s++){let r=s*1.257+.3,o=Math.cos(r),a=Math.sin(r),h=.7+s%3*.2;n.push(-a*.05,0,o*.05,a*.05,0,-o*.05,o*.28,h,a*.28);for(let l=0;l<3;l++){e.push(0,1,0);let c=l===2?1.18:.72;t.push(c,c,c)}}let i=new Nt;return i.setAttribute("position",new $e(n,3)),i.setAttribute("normal",new $e(e,3)),i.setAttribute("color",new $e(t,3)),i};var nt=U,Vt=Math.PI*2,bi=(n,e,t)=>n+(e-n)*t,fs=n=>Math.max(0,Math.min(1,n)),Fm=14,Vh=48,Wh=[[0,"#131c33","#33415a","#9fb4de",.75,"#5b6d94","#2a3038"],[5,"#22304f","#6d6c86","#c9b6cf",.9,"#7382a5","#3a3a40"],[6.8,"#6f8fae","#f0cfae","#ffd9ae",1.9,"#b9c6d3","#6b5f50"],[9,"#7fb0c9","#dfe9e2","#fff1d8",2.3,"#cfe0e4","#776c55"],[14,"#74a9c6","#dbe8e0","#fff4de",2.4,"#cfe0e4","#776c55"],[17,"#7da0b4","#f1dcb4","#ffe0ad",2.2,"#c9d3d2","#76654c"],[18.8,"#4f6486","#e0a486","#ffb98a",1.6,"#a7a5b8","#5b4c46"],[20.5,"#1f2b49","#5b5975","#b9b4de",.9,"#6a769b","#33353c"],[24,"#131c33","#33415a","#9fb4de",.75,"#5b6d94","#2a3038"]].map(n=>n.map(e=>typeof e=="string"?new We(e):e));function En(n,e,{pars:t="",begin:i="",project:s="",color:r="",fragPars:o="",frag:a="",soft:h=""}){return n.onBeforeCompile=l=>{Object.assign(l.uniforms,e),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
${t}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${i}`).replace("#include <color_vertex>",`#include <color_vertex>
${r}`).replace("#include <project_vertex>",s?`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
mvPosition = instanceMatrix * mvPosition;
#endif
${s}
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`:"#include <project_vertex>"),h&&(l.vertexShader=l.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
{ vec3 mass=${h}; transformedNormal=normalize(normalize(normalMatrix*mass)+normalize(transformedNormal)*.3); }`),l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",`vec3 normal = normalize( vNormal );
vec3 nonPerturbedNormal = normal;`)),o&&(l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
${o}`)),a&&(l.fragmentShader=l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${a}`))},n.customProgramCacheKey=()=>t+i+s+r+o+a+h,n}var ps=(n,e,t,i=1)=>n.setAttribute(e,new Ds(new Float32Array(t),i));function Um(n,{onPick:e=()=>{},still:t=!1}={}){let i=Math.min(innerWidth,innerHeight)<620,s=new Fh({antialias:!i||devicePixelRatio<2.5,powerPreference:"low-power"});s.setPixelRatio(Math.min(devicePixelRatio,i?1.75:2)),n.appendChild(s.domElement),s.domElement.setAttribute("aria-hidden","true");let r=document.createElement("div");r.className="labels",n.appendChild(r);let o=new vo,a=new _n(36,1,.5,260),h=new zh(a,s.domElement);Object.assign(h,{enableDamping:!0,dampingFactor:.07,minPolarAngle:.35,maxPolarAngle:1.46,minDistance:7,maxDistance:62,rotateSpeed:.55,enablePan:!1,zoomSpeed:.8});let l={value:0},c={value:t?0:1},f={value:.8},p={value:.8},u={value:new We},m={value:new nt(.5,.8,.3)},b={value:0},g={value:new Ee(34,108)};o.fog=new _o("#dfe9e2",34,105);let _=new Uo("#fff",2),v=new No("#cfe","#765",1.5);o.add(_,v);let x={value:new We},S={value:new We};o.add(new Et(new zi(200,24,14),new an({side:nn,depthWrite:!1,fog:!1,uniforms:{uTop:x,uHor:S,uNight:b,uSun:m},vertexShader:"varying vec3 d; void main(){ d=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 d; uniform vec3 uTop,uHor,uSun; uniform float uNight; float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);} void main(){ vec3 n=normalize(d); float t=pow(clamp(n.y*1.35+.02,0.,1.),.6); vec3 c=mix(uHor,uTop,t); float s=max(dot(n,normalize(uSun)),0.); c+=uHor*(pow(s,24.)*.28+pow(s,420.)*.8)*(1.-uNight*.6); vec3 q=floor(n*130.); c+=step(.9975,h(q))*uNight*.6*t; gl_FragColor=vec4(c,1.); #include <colorspace_fragment> }".replace(" #include",`
#include`).replace("> }",`>
}`)})));for(let[ne,W,ee]of[[88,15,.72],[70,8,.5]]){let C=new mi(ne,ne,1,90,1,!0),M=C.attributes.position,D=Tn(ne),G=[D()*9,D()*9,D()*9];for(let q=0;q<M.count;q++){let oe=Math.atan2(M.getZ(q),M.getX(q)),j=M.getY(q)>0;M.setY(q,j?W*(.55+.28*Math.sin(oe*3+G[0])+.17*Math.sin(oe*7+G[1])+.1*Math.sin(oe*15+G[2])):-6)}let H=new an({side:nn,fog:!1,uniforms:{uHor:S,uTop:x,k:{value:ee}},vertexShader:"varying float y; void main(){ y=position.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying float y; uniform vec3 uHor,uTop; uniform float k; void main(){ vec3 c=mix(uTop*.62+vec3(.02,.05,.03),uHor,k); gl_FragColor=vec4(mix(uHor,c,smoothstep(-2.,7.,y)),1.);
#include <colorspace_fragment>
}`});o.add(new Et(C,H))}let E=(ne,W)=>{let ee=Math.hypot(ne,W);return(Math.sin(ne*.33+1.3)*Math.cos(W*.29)*.22+Math.sin(ne*.11-W*.17)*.3)*fs((ee-3)/6)-Math.max(0,ee-20)*.045},T=[],y=null,w=null,I=null,R=null,k=null,z={value:Array.from({length:Vh},()=>new Ee)},F=[],B=ne=>{let W=[];for(let C=0;C<ne;C++){let M=Math.PI/2+.5+(C+.5)/ne*(Vt-1),D=(ne>7?C%2?13.2:9.4:10.4)+Math.max(0,ne-10)*.9;W.push(new nt(Math.cos(M)*D,0,Math.sin(M)*D))}return W};function V(){w&&(o.remove(w.root),w.root.traverse(ne=>{var W,ee,C;(W=ne.geometry)==null||W.dispose(),(C=(ee=ne.material)==null?void 0:ee.dispose)==null||C.call(ee)}),r.replaceChildren(),w=null)}function Q(){V();let ne=y.sim.areas,W=new Fn,ee=B(ne.length),C=Math.max(17,...ee.map(D=>D.length()+4.2));o.add(W),T=[],w={root:W,edge:C,trees:[],sig:y.sig};for(let D of ee)D.y=E(D.x,D.z);{let D=new pi(64,96,0,Vt),G=new Ns(128,128,110,110).rotateX(-Math.PI/2),H=G.attributes.position,q=new Float32Array(H.count*3),oe=new Float32Array(H.count);D.dispose();let j=new We("#8b7353"),Y=new We("#7d9a58"),ue=Tn(5);for(let L=0;L<H.count;L++){let X=H.getX(L),te=H.getZ(L);H.setY(L,E(X,te));let he=0;for(let _e of ee)he=Math.max(he,1-fs((Math.hypot(X-_e.x,te-_e.z)-2.5)/1.5));he=Math.max(he,1-fs((Math.hypot(X,te)-3)/1.2)),oe[L]=he;let de=.88+ue()*.2,fe=j.clone().lerp(Y,1-he);q[L*3]=fe.r*de,q[L*3+1]=fe.g*de,q[L*3+2]=fe.b*de}G.setAttribute("color",new Ht(q,3)),G.setAttribute("aBed",new Ht(oe,1)),G.computeVertexNormals();let ve=En(new Ft({vertexColors:!0}),{uLush:f},{pars:"attribute float aBed; varying float vBed; varying vec3 vP;",begin:"vBed=aBed; vP=position;",fragPars:"uniform float uLush; varying float vBed; varying vec3 vP; float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec4 h=fract(sin(vec4(dot(i,vec2(1,57)),dot(i+vec2(1,0),vec2(1,57)),dot(i+vec2(0,1),vec2(1,57)),dot(i+vec2(1,1),vec2(1,57))))*43758.); return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }",frag:"float g1=nn(vP.xz*.32)*.6+nn(vP.xz*.9+7.)*.4, g2=nn(vP.xz*3.1)*.55+nn(vP.xz*8.3)*.45; vec3 moss=mix(vec3(.13,.21,.085),vec3(.25,.335,.13),g1); moss=mix(moss,vec3(.37,.4,.17),smoothstep(.5,.95,g2)*.5); vec3 dry=mix(vec3(.3,.22,.11),vec3(.46,.36,.2),g1)*(.75+.5*g2); float live=smoothstep(.05,.95,uLush+(g1-.5)*.7); vec3 earth=mix(vec3(.15,.1,.062),vec3(.25,.175,.11),g2); diffuseColor.rgb=mix(mix(dry,moss,live),earth,smoothstep(.25,.75,vBed+(g2-.5)*.5)); diffuseColor.rgb*=1.-.22*smoothstep(0.,1.,fwidth(vP.x)*0.);"});W.add(new Et(G,ve))}let M=D=>new an({transparent:!0,fog:!1,depthWrite:!D,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uTime:l,uFlow:p,uTop:x,uHor:S,uFogC:u,uFogN:g,uNight:b},vertexShader:`attribute float aS; attribute float aT; attribute float aF; attribute vec3 aN; uniform float uFlow; varying float vS,vT,vD,vF; varying vec3 vW; void main(){ vS=aS; vT=aT; vF=aF; vec3 p=position+aN*aS*${D?"0.":"(.05+.3*uFlow)"}; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; vec4 v=viewMatrix*w; vD=-v.z; gl_Position=projectionMatrix*v; }`,fragmentShader:`uniform float uTime,uFlow,uNight; uniform vec3 uTop,uHor,uFogC; uniform vec2 uFogN; varying float vS,vT,vD,vF; varying vec3 vW; float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec4 h=fract(sin(vec4(dot(i,vec2(1,57)),dot(i+vec2(1,0),vec2(1,57)),dot(i+vec2(0,1),vec2(1,57)),dot(i+vec2(1,1),vec2(1,57))))*43758.); return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }
      void main(){ ${D?"float r=length(vW.xz); vec2 q=vW.xz+vec2(sin(vW.z*2.1+uTime*.6),cos(vW.x*1.9-uTime*.5))*.22; float w=n(q*1.7+uTime*.3)*.8+n(q*mat2(.8,.6,-.6,.8)*3.7-uTime*.45)*.5; float ring=sin(r*9.-uTime*(1.+2.*uFlow))*.5+.5; w+=ring*.35*uFlow;":"float w=n(vec2(vS*2.6+sin(vT*1.3)*.5,vT*.75-uTime*(.35+1.2*uFlow)))*.9+n(vec2(vS*6.,vT*1.9-uTime*(.7+1.9*uFlow)))*.62;"} vec3 deep=mix(vec3(.42,.36,.24),vec3(.09,.33,.4),smoothstep(.12,.6,uFlow)), lit=mix(vec3(.55,.48,.33),mix(vec3(.55,.8,.82),uHor,.35),smoothstep(.12,.6,uFlow)); vec3 c=mix(deep,lit,smoothstep(.5,1.45,w)); c*=1.-uNight*.45; c=mix(c,uFogC,smoothstep(uFogN.x,uFogN.y,vD)); float a=smoothstep(.02,.2,uFlow)*${D?"1.":"smoothstep(1.,.7,abs(vS))*smoothstep(1.,.86,vF)"}; gl_FragColor=vec4(c,a*.96);
#include <colorspace_fragment>
}`});{let D=[],G=[],H=[],q=[],oe=[],j=[],Y=[],ue=[],ve=[],L=Tn(9);for(let St of ee){let Xt=St.length(),sn=St.clone().setY(0).normalize(),bn=new nt(-sn.z,0,sn.x),Vi=(L()-.5)*1.7,gs=22,Vs=D.length/3,xi=Y.length/3;for(let Wi=0;Wi<=gs;Wi++){let Ws=Wi/gs,Xs=bi(2.35,Xt-1.5,Ws),oa=Math.sin(Ws*Math.PI)*Vi,zr=sn.x*Xs+bn.x*oa,Hr=sn.z*Xs+bn.z*oa,Gr=E(zr,Hr);for(let A of[-1,1]){D.push(zr,Gr+.035,Hr),G.push(A),H.push(Xs),q.push(Ws),oe.push(bn.x,0,bn.z),Y.push(zr+bn.x*A*.52,Gr+.018,Hr+bn.z*A*.52);let O=.3+L()*.06;ue.push(O,O*.8,O*.58)}if(Wi){let A=Vs+Wi*2-2;j.push(A,A+2,A+1,A+1,A+2,A+3);let O=xi+Wi*2-2;ve.push(O,O+2,O+1,O+1,O+2,O+3)}}}let X=new Nt;X.setAttribute("position",new $e(D,3)),X.setAttribute("aS",new $e(G,1)),X.setAttribute("aT",new $e(H,1)),X.setAttribute("aN",new $e(oe,3)),X.setAttribute("aF",new $e(q,1)),X.setIndex(j);let te=new Nt;te.setAttribute("position",new $e(Y,3)),te.setAttribute("color",new $e(ue,3)),te.setIndex(ve),te.computeVertexNormals();let he=new Et(te,new Ft({vertexColors:!0,side:Gt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),de=new Et(X,M(!1));de.renderOrder=2,de.material.side=Gt,W.add(he,de);let fe=new pi(2.15,40).rotateX(-Math.PI/2),_e=fe.attributes.position.count;fe.setAttribute("aS",new Ht(new Float32Array(_e),1)),fe.setAttribute("aF",new Ht(new Float32Array(_e),1)),fe.setAttribute("aT",new Ht(new Float32Array(_e),1)),fe.setAttribute("aN",new Ht(new Float32Array(_e*3),3));let re=M(!0);re.transparent=!0,w.pool=new Et(fe,re),w.pool.renderOrder=2,W.add(w.pool);let De=new Et(new pi(2.2,30).rotateX(-Math.PI/2).translate(0,.03,0),new Ft({color:"#5d5340"}));W.add(De);let we=[],pe=Tn(21),ke=(St,Xt,sn,bn,Vi,gs,Vs,xi)=>we.push({m:new rt().compose(new nt(St,Xt,sn),new kt().setFromEuler(new On(0,Vs,0)),new nt(bn,Vi,gs)),c:xi});for(let St=0;St<2;St++)for(let Xt=0;Xt<22;Xt++){let sn=(Xt+St*.5)/22*Vt;St===1&&ee.some(bn=>Math.abs((Math.atan2(bn.z,bn.x)-sn+Math.PI*3)%Vt-Math.PI)<.13)||ke(Math.cos(sn)*2.42,.2+St*.36,Math.sin(sn)*2.42,.62,.46,.78,-sn+(pe()-.5)*.2,.86+pe()*.25)}let Pe=new Bn(ta(),new Ft({vertexColors:!0,flatShading:!0}),we.length);we.forEach((St,Xt)=>{Pe.setMatrixAt(Xt,St.m),Pe.setColorAt(Xt,new We("#b8ad98").multiplyScalar(St.c))}),W.add(Pe);let Xe=70,dt=new Float32Array(Xe*3),Ct=new Float32Array(Xe),Rt=Tn(3);for(let St=0;St<Xe;St++){let Xt=Rt()*Vt,sn=Math.sqrt(Rt());dt.set([Math.cos(Xt)*sn,0,Math.sin(Xt)*sn],St*3),Ct[St]=Rt()}let wt=new Nt;wt.setAttribute("position",new Ht(dt,3)),wt.setAttribute("aU",new Ht(Ct,1));let fn=new So(wt,new an({transparent:!0,depthWrite:!1,uniforms:{uTime:l,uFlow:p,uHor:S,uPx:{value:s.getPixelRatio()}},vertexShader:"attribute float aU; uniform float uTime,uFlow,uPx; varying float a; void main(){ float t=fract(aU*7.3+uTime*(.35+aU*.25)); float h=smoothstep(.3,1.,uFlow); vec3 p=vec3(position.x*(.12+t*.95),.35+(4.*t*(1.-t))*(.3+1.5*h)*(.6+aU*.5),position.z*(.12+t*.95)); a=(1.-t)*h*step(.02,uFlow); vec4 v=modelViewMatrix*vec4(p,1.); gl_PointSize=uPx*(70.+60.*aU)/-v.z; gl_Position=projectionMatrix*v; }",fragmentShader:`uniform vec3 uHor; varying float a; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(mix(vec3(.8,.95,.97),uHor,.2),a*.7*smoothstep(.5,.1,d));
#include <colorspace_fragment>
}`}));fn.renderOrder=3,fn.frustumCulled=!1,W.add(fn)}{let D={value:new Float32Array(16)},G=[],H=[],q=[],oe=[],j=[],Y=Tn(33),ue=new kt,ve=Math.PI/2;for(let pe=0;pe<3;pe++){let ke=Math.round(C*6.1);for(let Pe=0;Pe<ke;Pe++){let Xe=(Pe+pe*.5)/ke*Vt;if(Math.abs((Xe-ve+Math.PI*3)%Vt-Math.PI)<1.75/C)continue;let dt=Math.cos(Xe)*C,Ct=Math.sin(Xe)*C,Rt=0,wt=9;ee.forEach((fn,St)=>{let Xt=Math.abs((Math.atan2(fn.z,fn.x)-Xe+Math.PI*3)%Vt-Math.PI);Xt<wt&&(wt=Xt,Rt=St)}),G.push(new rt().compose(new nt(dt+(Y()-.5)*.08,E(dt,Ct)+.16+pe*.36,Ct+(Y()-.5)*.08),ue.setFromEuler(new On((Y()-.5)*.16,-Xe+(Y()-.5)*.12,(Y()-.5)*.16)).clone(),new nt(.72,.5,1.12))),H.push(Rt),q.push(bi(.95,.3,(pe+Y())/3)+(Y()-.5)*.14),oe.push(Math.cos(Xe)*(Y()>.4?1:-1)*(.5+Y()*.9),-(pe*.36+.05),Math.sin(Xe)*(Y()>.4?1:-1)*(.5+Y()*.9)),j.push(.8+Y()*.3)}}let L=ta();ps(L,"aT",H),ps(L,"aU",q),ps(L,"aD",oe,3);let X=En(new Ft({vertexColors:!0,flatShading:!0}),{uThorns:D},{pars:"attribute float aT; attribute float aU; attribute vec3 aD; uniform float uThorns[16];",project:"float fall=smoothstep(aU,aU+.1,uThorns[int(aT+.5)]); mvPosition.xyz+=aD*fall;"}),te=new Bn(L,X,G.length);G.forEach((pe,ke)=>{te.setMatrixAt(ke,pe),te.setColorAt(ke,new We("#a79c88").multiplyScalar(j[ke]))}),te.frustumCulled=!1,W.add(te),w.wall=D;let he=new Fn,de=new Ft({color:"#7b6049"}),fe=new Ft({color:"#b1a58f",flatShading:!0});for(let pe of[-1,1])for(let ke=0;ke<5;ke++){let Pe=new Et(ta(),fe);Pe.position.set(pe*1.75,.25+ke*.46,0),Pe.scale.set(.95-ke*.03,.62,.95-ke*.03),Pe.rotation.y=ke*1.7+pe,he.add(Pe)}let _e=new Et(new ss(4.5,.2,.34),de);_e.position.y=2.66,he.add(_e),he.position.set(0,E(0,C),C),W.add(he);let re=new zi(.14,8,6).scale(1,1.35,1);w.seeds=new Bn(re,En(new Ps({color:"#f4d27a"}),{uTime:l},{pars:"uniform float uTime;",project:"float ph=instanceMatrix[3].x*3.1+instanceMatrix[3].z; mvPosition.y+=sin(uTime*1.1+ph)*.16; mvPosition.x+=sin(uTime*.5+ph*2.)*.14;"}),40),w.seeds.position.copy(he.position),w.seeds.frustumCulled=!1,W.add(w.seeds);let De=Tn(77),we=new rt;for(let pe=0;pe<40;pe++)w.seeds.setMatrixAt(pe,we.makeTranslation((De()-.5)*2.7,.55+De()*1.7,(De()-.5)*2.2));w.seeds.count=0}{let D=i?1500:3600,G=Tn(91),H=[],q=[],oe=[],j=[],Y=[],ue=(_e,re,De)=>ee.some(we=>Math.hypot(_e-we.x,re-we.z)<De)||Math.hypot(_e,re)<3.4,ve=ee.map(_e=>({d:_e.clone().setY(0).normalize(),l:_e.length()})),L=(_e,re)=>ve.some(({d:De,l:we})=>{let pe=_e*De.x+re*De.z;return pe>0&&pe<we&&Math.abs(_e*De.z-re*De.x)<1.15});for(let _e=0;H.length<D&&_e<D*6;_e++){let re=G()*Vt,De=Math.sqrt(G())*(C+9),we=Math.cos(re)*De,pe=Math.sin(re)*De;if(ue(we,pe,2.3)||L(we,pe))continue;let ke=.22+G()*.34;H.push(new rt().compose(new nt(we,E(we,pe)-.02,pe),new kt().setFromAxisAngle(new nt(0,1,0),G()*Vt),new nt(ke*1.5,ke,ke*1.5))),q.push(G()),G()<.16&&De<C&&(oe.push(new rt().compose(new nt(we+.2,E(we,pe)+.2+G()*.12,pe),new kt,new nt(.11,.11,.11))),j.push(.45+G()*.5),Y.push(["#f4f1e6","#e7c75b","#b890c8","#e9a3a0"][Math.floor(G()*4)]))}let X=km();ps(X,"aU",q);let te=En(new Ft({vertexColors:!0,side:Gt}),{uLush:f,uTime:l,uWind:c},{soft:"vec3(0.,1.,0.)",pars:"attribute float aU; uniform float uLush,uTime,uWind;",begin:"transformed.y*=.35+.65*smoothstep(aU*.7,aU*.7+.35,uLush); transformed.x+=sin(uTime*1.3+instanceMatrix[3].x*.6+instanceMatrix[3].z*.4)*.12*position.y*uWind;",color:"vColor.rgb*=mix(vec3(.66,.55,.33),mix(vec3(.38,.53,.25),vec3(.5,.62,.3),aU),smoothstep(aU*.5,aU*.5+.45,uLush));"}),he=new Bn(X,te,H.length);H.forEach((_e,re)=>he.setMatrixAt(re,_e)),W.add(he);let de=nd("#ffffff","#e0b84c");ps(de,"aU",j);let fe=new Bn(de,En(new Ft({vertexColors:!0,side:Gt}),{uLush:f},{soft:"vec3(0.,1.,0.)",pars:"attribute float aU; uniform float uLush;",begin:"transformed*=smoothstep(aU,aU+.1,uLush);"}),oe.length);oe.forEach((_e,re)=>{fe.setMatrixAt(re,_e),fe.setColorAt(re,new We(Y[re]))}),W.add(fe)}{let D=Tn(57),G=[],H=[],q=[],oe=new nt(0,1,0),j=(L,X,te,he,de)=>{let fe=3+Math.floor(D()*3),_e=D()*Vt;for(let re=0;re<fe;re++){let De=_e+re/fe*Vt,we=new nt(Math.cos(De)*.75,1,Math.sin(De)*.75).normalize();G.push(new rt().compose(new nt(L,E(L,X)-.02,X),new kt().setFromUnitVectors(oe,we),new nt(te,te*(.9+D()*.5),te))),H.push(he),q.push(de)}},Y=["#5f8f4a","#8fae5a","#4f7f5c","#7d9f7a","#a3a95a"];for(let L of ee){let X=L.length(),te=L.clone().setY(0).normalize(),he=new nt(-te.z,0,te.x);for(let de=0;de<(i?8:13);de++){let fe=3.4+D()*(X-6.4),_e=(D()>.5?1:-1)*(.95+D()*.75);j(te.x*fe+he.x*_e,te.z*fe+he.z*_e,.9+D()*1.3,.25+D()*.6,Y[Math.floor(D()*5)])}for(let de=0;de<(i?7:12);de++){let fe=D()*Vt,_e=2.95+D()*.75;j(L.x+Math.cos(fe)*_e,L.z+Math.sin(fe)*_e,.8+D()*1.1,.1+D()*.75,Y[Math.floor(D()*5)])}}for(let L=0;L<(i?60:130);L++){let X=D()*Vt,te=C-.9-D()*1.3;Math.abs((X-Math.PI/2+Math.PI*3)%Vt-Math.PI)<2.4/C||j(Math.cos(X)*te,Math.sin(X)*te,.9+D()*1.5,D()*.8,Y[Math.floor(D()*5)])}let ue=ea(.62,.085);ps(ue,"aU",H);let ve=new Bn(ue,En(new Ft({vertexColors:!0,side:Gt}),{uLush:f,uTime:l,uWind:c},{soft:"vec3(0.,1.,0.)",pars:"attribute float aU; uniform float uLush,uTime,uWind;",begin:"transformed*=.4+.6*smoothstep(aU,aU+.3,uLush); transformed.x+=sin(uTime*1.2+instanceMatrix[3].x)*.05*position.y*uWind;",color:"vColor.rgb=mix(vec3(.3,.21,.11)*(.7+vColor.r*.5),vColor.rgb,smoothstep(aU,aU+.3,uLush));"}),G.length);G.forEach((L,X)=>{ve.setMatrixAt(X,L),ve.setColorAt(X,new We(q[X]))}),W.add(ve)}ne.forEach((D,G)=>w.trees.push(ce(D,G,ee[G],W))),Z(W,ee),$("spring","The spring",new nt(0,2.7,0)).classList.add("spring"),$("gate","The gate",new nt(0,3.3,C)),le(!0)}function $(ne,W,ee){let C=document.createElement("button");return C.type="button",C.className="label",C.innerHTML="<span></span><small></small>",C.firstChild.textContent=W,C.addEventListener("click",()=>e(ne)),r.append(C),(w.labels??=[]).push({id:ne,el:C,pos:ee}),C}function ce(ne,W,ee,C){var ke;let M=zs[ne.tree]?ne.tree:((ke=ye.domains[ne.domain])==null?void 0:ke.tree)||"fig",D=Tn(Hh(ne.id)+5),G=y.boughs[W],H=Im(M,Hh(ne.id+M),G.length),q=H.sp,oe=new Fn;oe.position.copy(ee),C.add(oe);let j={uV:{value:.5},uT:{value:0},uR:{value:0},uB:{value:0},uF:{value:0},uBough:{value:new Float32Array(Fm).fill(1)},uC0:{value:new We(q.leaf[0])},uC1:{value:new We(q.leaf[1])},uC2:{value:new We(q.leaf[2])},uTime:l,uWind:c,uFlow:p},Y=new Fn;oe.add(Y);{let Xe=new Bn(ta(),new Ft({vertexColors:!0,flatShading:!0}),23),dt=new rt;for(let Rt=0;Rt<23;Rt++){let wt=Rt/23*Vt+D()*.12;dt.compose(new nt(Math.cos(wt)*2.6,.07,Math.sin(wt)*2.6),new kt().setFromEuler(new On(0,-wt,0)),new nt(.34,.3,.6+D()*.15)),Xe.setMatrixAt(Rt,dt),Xe.setColorAt(Rt,new We("#a59a86").multiplyScalar(.85+D()*.25))}oe.add(Xe);let Ct=new Et(new pi(1,28).rotateX(-Math.PI/2).translate(0,.05,0),new an({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{uV:j.uV,uNight:b},vertexShader:"varying vec2 p; void main(){ p=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 p; uniform float uV,uNight; void main(){ gl_FragColor=vec4(.08,.1,.06,(.16+.34*uV)*(1.-uNight*.5)*smoothstep(1.,.25,length(p))); }"}));Ct.scale.setScalar(H.width*1.5),Ct.renderOrder=1,oe.add(Ct)}Y.add(new Et(H.wood,En(new Ft({vertexColors:!0}),j,{pars:"uniform float uR,uV; varying vec3 vP;",begin:"vP=position;",color:"vColor.rgb=mix(vColor.rgb*.92+.03,vColor.rgb,smoothstep(0.,.4,uV));",fragPars:"uniform float uR; varying vec3 vP;",frag:"float nz=sin(vP.x*13.+vP.y*7.)*sin(vP.z*11.-vP.y*9.)*.5+.5; float rt=smoothstep(nz*.75+.02+vP.y*.09,nz*.75+.3+vP.y*.09,uR*1.25); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.09,.12)+vec3(.08,.1,.06)*nz,rt*.9);"})));let ue=H.leaves,ve=new nt(0,1,0),L=new kt,X=new rt,te=(Pe,Xe,dt,Ct=Y)=>{let Rt=new Bn(Pe,Xe,dt.length);return dt.forEach((wt,fn)=>{L.setFromUnitVectors(ve,wt.out||ve),wt.spin&&L.multiply(new kt().setFromAxisAngle(ve,wt.spin)),X.compose(wt.pos,L,typeof wt.s=="number"?new nt(wt.s,wt.s,wt.s):wt.s),Rt.setMatrixAt(fn,X)}),ps(Pe,"aU",dt.map(wt=>wt.u)),ps(Pe,"aB",dt.map(wt=>wt.bough??0)),Rt.frustumCulled=!1,Ct.add(Rt),Rt},he="attribute float aU; attribute float aB; uniform float uV,uT,uR,uB,uF,uTime,uWind; uniform float uBough[14]; uniform vec3 uC0,uC1,uC2; varying float vL;",de="float w=sin(uTime*1.25+instanceMatrix[3].x*1.7+instanceMatrix[3].y*1.1+aU*3.)*.05*uWind;",fe=i?.72:1,_e=ue.filter(()=>D()<fe).map(Pe=>({...Pe,s:(.85+D()*.5)*(Pe.frond||1)*(fe<1?1.14:1),u:D(),spin:D()*Vt}));te(ea(...q.sprig),En(new Ft({vertexColors:!0,side:Gt}),j,{soft:"normalize(vec3(instanceMatrix[3].x*.42,instanceMatrix[3].y*.16+.35,instanceMatrix[3].z*.42))",pars:he,begin:`float life=uV*mix(.5,1.,uBough[int(aB+.5)]); float s=smoothstep(aU-.14,aU+.06,life*1.5); ${q.palm?"s=mix(.55,1.,s);":""} float dr=(1.-smoothstep(.15,.62,life))*1.15*(.6+aU*.6); transformed*=s; float c=cos(dr),n=sin(dr); transformed.yz=mat2(c,-n,n,c)*transformed.yz; ${de} transformed.xz+=w*position.y*3.;`,color:"float lf=uV*mix(.5,1.,uBough[int(aB+.5)])+(fract(aU*17.3)-.5)*.26; vec3 cc=mix(uC2,uC1,smoothstep(.06,.26,lf)); cc=mix(cc,uC0,smoothstep(.27,.5,lf)); cc*=.86+.3*fract(aU*7.7); float rt=smoothstep(fract(aU*5.1)*.8,fract(aU*5.1)*.8+.25,uR); cc=mix(cc,vec3(.17,.13,.14),rt*.85); vColor.rgb*=cc;"}),_e);let re=Pe=>{let Xe=[];for(let dt=0;dt<Pe;dt++)Xe.push(ue[Math.floor(D()*ue.length)]);return Xe};te(nd(q.blossom,q.heart),En(new Ft({vertexColors:!0,side:Gt}),j,{soft:"normalize(vec3(instanceMatrix[3].x*.42,instanceMatrix[3].y*.16+.35,instanceMatrix[3].z*.42))",pars:he,begin:`float s=smoothstep(aU,aU+.14,uB*mix(.4,1.,uBough[int(aB+.5)]))*smoothstep(.18,.4,uV); transformed*=s; ${de} transformed.xz+=w;`}),re(i?110:190).map(Pe=>({pos:Pe.pos.clone().addScaledVector(Pe.out,.12),out:Pe.out.clone().add(new nt(0,.5,0)).normalize(),bough:Pe.bough,s:.13+D()*.06,u:D()*.9})));{let Pe=q.cluster||1,Xe=[];re(30).forEach((dt,Ct)=>{for(let Rt=0;Rt<Pe;Rt++)Xe.push({pos:dt.pos.clone().add(new nt(Pe>1?(D()-.5)*.17:0,-.12-(Pe>1?Rt/Pe*.34:0),Pe>1?(D()-.5)*.17:0)),s:q.fruitSize*(.85+D()*.3),u:Ct+.5,bough:dt.bough})}),te(Pm(q.fruit),En(new Ft({vertexColors:!0}),j,{pars:he,begin:"transformed*=smoothstep(aU-.5,aU+.4,uF)*smoothstep(.06,.2,uV);",color:"vColor.rgb=mix(vColor.rgb,vec3(.2,.15,.14),uR*.8);"}),Xe)}{let Pe=[];for(let Xe=0;Xe<(i?60:110);Xe++){let dt=D()*Vt,Ct=.4+Math.sqrt(D())*H.width*.95;Pe.push({pos:new nt(Math.cos(dt)*Ct,.1,Math.sin(dt)*Ct),out:new nt((D()-.5)*1.6,.35,(D()-.5)*1.6).normalize(),s:.7+D()*.4,u:D()})}te(ea(...q.sprig),En(new Ft({vertexColors:!0,side:Gt}),j,{soft:"vec3(0.,1.,0.)",pars:he,begin:"transformed*=smoothstep(aU,aU+.15,1.-uV*1.55)*step(aU,1.-uV);",color:"vColor.rgb*=mix(uC2,uC1,fract(aU*9.)*.7);"}),Pe,oe)}for(let Pe=0;Pe<3;Pe++){let Xe=[];for(let dt=0;dt<(i?15:22);dt++){let Ct=D(),Rt=D()*Vt,wt=.6+(1-Ct*.35)*D()*3.1,fn=.75+D()*.85;Xe.push({pos:new nt(Math.cos(Rt)*wt,0,Math.sin(Rt)*wt),spin:D()*Vt,s:new nt(fn,fn*(.8+D()*.9),fn),u:Ct})}te(Nm(Hh(ne.id)+Pe),En(new Ft({vertexColors:!0,side:Gt}),j,{pars:he,begin:"float s=smoothstep(aU*.86+.04,aU*.86+.26,uT); transformed*=s*(.6+.75*uT);"}),Xe,oe)}{let Pe=[];for(let Xe=0;Xe<34;Xe++){let dt=D()*Vt;if(Xe%4===0)Pe.push({pos:new nt(Math.cos(dt)*q.rad*1.1,.2+D()*q.height*.5,Math.sin(dt)*q.rad*1.1),out:new nt(Math.cos(dt)*.8,.6,Math.sin(dt)*.8).normalize(),s:.16+D()*.16,u:D()});else{let Ct=.55+D()*2;Pe.push({pos:new nt(Math.cos(dt)*Ct,.02,Math.sin(dt)*Ct),out:new nt((D()-.5)*.3,1,(D()-.5)*.3).normalize(),s:.26+D()*.42,u:D()})}}te(Lm(),En(new Ft({vertexColors:!0,side:Gt}),j,{pars:he,begin:"transformed*=smoothstep(aU*.8+.05,aU*.8+.3,uR);"}),Pe,oe)}let De=new Fn;for(let Pe=0;Pe<3;Pe++){let Xe=new Et(new mi(.05,.11,1.5+Pe*.3,6),new Ft({color:q.bark}));Xe.rotation.set(Math.PI/2-.08,0,Pe*2.1+.4),Xe.position.set(Math.cos(Pe*2.1)*1.35,.14,Math.sin(Pe*2.1)*1.35),Xe.visible=!1,De.add(Xe)}oe.add(De);let we=new Bn(Dm(),En(new Ft({vertexColors:!0}),{uTime:l,uWind:c},{pars:"uniform float uTime,uWind;",project:"mvPosition.x+=sin(uTime*1.1+instanceMatrix[3].y*3.)*.03*uWind;"}),60);we.count=0,we.frustumCulled=!1,we.setColorAt(0,new We),Y.add(we);let pe=new Et(new mi(Math.max(2,H.width*1.1),2.4,H.height*1.3+.6,8).translate(0,H.height*.65,0),new Ps({visible:!1}));return pe.userData.id=ne.id,oe.add(pe),$(ne.id,ne.name,ee.clone().add(new nt(0,H.height+.55,0))),{id:ne.id,U:j,g:oe,tree:Y,t:H,buds:we,limbs:De,hit:pe,top:H.height}}function Z(ne,W){let ee=y.sim.roots.slice(0,Vh),C=[],M=[],D=[],G=[],H=[],q=[];w.edges=ee,ee.forEach((Y,ue)=>{let ve=W[Y.f],L=W[Y.t],X=ve.clone().add(L).multiplyScalar(.5),te=X.clone().setY(0),he=new nt(L.z-ve.z,0,ve.x-L.x).normalize().multiplyScalar(.55);te.multiplyScalar(.72+ue%3*.09),te.length()<4.2&&te.setLength(4.2).add(he),te.add(he);let de=new Ls(ve.clone().setY(0),te,L.clone().setY(0)),fe=40,_e=C.length/3;for(let re=0;re<=fe;re++){let De=re/fe,we=de.getPoint(De),pe=de.getTangent(De),ke=new nt(-pe.z,0,pe.x),Pe=Math.sin(De*17+ue)*.13*Math.sin(De*Math.PI);we.addScaledVector(ke,Pe);for(let Xe of[-1,1])C.push(we.x,E(we.x,we.z)+.075,we.z),H.push(ke.x,0,ke.z),M.push(De*de.getLength()),D.push(Xe),G.push(ue);if(re){let Xe=_e+re*2-2;q.push(Xe,Xe+2,Xe+1,Xe+1,Xe+2,Xe+3)}}});let oe=new Nt;oe.setAttribute("position",new $e(C,3)),oe.setAttribute("aN",new $e(H,3)),oe.setAttribute("aT",new $e(M,1)),oe.setAttribute("aS",new $e(D,1)),oe.setAttribute("aE",new $e(G,1)),oe.setIndex(q);let j=new Et(oe,new an({transparent:!0,depthWrite:!1,side:Gt,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{uTime:l,uE:z,uNight:b},vertexShader:`attribute vec3 aN; attribute float aT,aS,aE; uniform vec2 uE[${Vh}]; varying float vT,vS; varying vec2 vE; void main(){ vT=aT; vS=aS; vE=uE[int(aE+.5)]; gl_Position=projectionMatrix*modelViewMatrix*vec4(position+aN*aS*(.05+.055*vE.y+.03*abs(vE.x)),1.); }`,fragmentShader:`uniform float uTime,uNight; varying float vT,vS; varying vec2 vE; void main(){ float f=abs(vE.x); vec3 c=vE.x>=0.?vec3(.98,.78,.25):vec3(.62,.13,.3); float p=fract(vT*.16-uTime*(.12+.16*f)); float bead=smoothstep(.0,.55,p)*smoothstep(1.,.86,p); float a=(.1+.3*f)*(.45+.55*bead)+vE.y*(.3+.7*bead); a*=smoothstep(1.,.35,abs(vS)); gl_FragColor=vec4(c*(1.+uNight*.2),min(a,1.));
#include <colorspace_fragment>
}`}));j.renderOrder=4,j.frustumCulled=!1,ne.add(j)}function ie(ne){let W=y.sim,ee=Math.max(W.start,Math.min(W.end,ne)),C=ee-Math.floor(ee),M=Math.floor(ee),D=Math.min(W.end,M+1),G=W.areas.map((H,q)=>{let oe=W.at(M,q),j=W.at(D,q),Y=ue=>bi(oe[ue],j[ue],C);return{v:Y("vigor")/100,t:Y("thorns")/100,r:Y("rot")/100,b:fs(Y("bloom")/55),g:Y("growth"),f:oe.fruit*3,ps:(y.boughs[q]||[]).map(ue=>Ks(ue,y.steps,M))}});return{s:bi(W.spring(M),W.spring(D),C)/100,trees:G}}function me(ne){p.value=ne.s,f.value=fs(.08+ne.s*.95),w&&(w.pool.position.y=bi(.06,.5,fs(ne.s*1.1)),ne.trees.forEach((W,ee)=>{let C=w.trees[ee];if(!C)return;let M=C.U;M.uV.value=W.v,M.uT.value=W.t,M.uR.value=W.r,M.uB.value=W.b,M.uF.value=W.f;for(let G=0;G<Fm;G++)M.uBough.value[G]=W.ps.length?W.ps[G%W.ps.length]:.9;let D=bi(.95,1.4,W.g);C.tree.scale.setScalar(D),C.sc=D,w.wall.value[ee]=W.t}))}let be=(ne,W,ee)=>({s:bi(ne.s,W.s,ee),trees:W.trees.map((C,M)=>{let D=ne.trees[M]||C,G={};for(let H of["v","t","r","b","g","f"])G[H]=bi(D[H],C[H],ee);return G.ps=C.ps.map((H,q)=>bi(D.ps[q]??H,H,ee)),G})}),Oe=(ne,W)=>Math.abs(ne.s-W.s)+W.trees.reduce((ee,C,M)=>ee+["v","t","r","b","g"].reduce((D,G)=>D+Math.abs(C[G]-ne.trees[M][G]),Math.abs(C.f-ne.trees[M].f)*.1),0),ae=0;function xe(ne,W,ee){let C=Object.values(W.action).filter(G=>!G.done&&!G.gate),M=ne.areas.map(G=>Object.values(W.project).filter(H=>H.area===G.id&&H.status!=="done"&&!H.gate).sort((H,q)=>H.made<q.made?-1:H.made>q.made?1:H.id<q.id?-1:1).slice(0,12)),D=JSON.stringify([ne.areas.map((G,H)=>{var q;return[G.id,G.name,G.tree,G.domain,Math.max(0,M[H].length-(zs[G.tree||((q=ye.domains[G.domain])==null?void 0:q.tree)]||zs.fig).boughs)]}),ne.roots.map(G=>[G.f,G.t])]);y={sim:ne,db:W,boughs:M,sig:D,steps:[...Object.values(W.action).filter(G=>G.done&&G.project),...Object.values(W.tending).filter(G=>G.project)]},ae=ee??ne.today,(!w||w.sig!==D)&&(Q(),R=null),ne.areas.forEach((G,H)=>{let q=w.trees[H],oe=C.filter(ue=>ue.area===G.id).slice(0,60),j=new rt,Y={};oe.forEach((ue,ve)=>{let L=Math.max(0,M[H].findIndex(De=>De.id===ue.project)),X=M[H].length?L:ve,te=q.t.tips[X%q.t.tips.length],he=Y[X]=(Y[X]||0)+1,de=he*2.4,fe=.16+he*.11,_e=ue.due?mt(ue.due)-ne.today:99,re=_e<0?.22:_e<3?.24:.17;j.makeScale(re,re,re).setPosition(te.pos.x+Math.cos(de)*fe,te.pos.y-.18-he%2*.16,te.pos.z+Math.sin(de)*fe),q.buds.setMatrixAt(ve,j),q.buds.setColorAt(ve,new We(_e<0?"#7d5a4a":_e<3?"#f3c64e":"#c9dc9a"))}),q.buds.count=oe.length,q.buds.instanceMatrix.needsUpdate=!0,q.buds.instanceColor&&(q.buds.instanceColor.needsUpdate=!0)}),w.seeds.count=Math.min(40,Object.values(W.action).filter(G=>G.gate&&!G.done).length),Ce(ae)}function Ce(ne){ae=ne,k=ie(ne),(!R||t)&&(R=k,me(R));let W=Math.round(Math.max(y.sim.start,Math.min(y.sim.end,ne)));w.trees.forEach(ee=>{let C=y.sim.scars.filter(M=>M.area===ee.id&&M.day<=W&&W-M.day<ye.trial.scarDays).reduce((M,D)=>M+D.weight,0);ee.limbs.children.forEach((M,D)=>{M.visible=D<C})}),y.sim.roots.slice(0,Vh).forEach((ee,C)=>{let M=(y.sim.at(Math.max(y.sim.start,W-ee.after),ee.f).vigor-50)/50;z.value[C].x=Math.abs(M)<.1?0:M*Math.min(1,ee.weight*1.8)}),qe()}function Ge(ne){if(I=ne,w){w.edges.forEach((W,ee)=>{z.value[ee].y=ne&&(W.from===ne||W.to===ne)?.55:0});for(let W of w.labels)W.el.classList.toggle("on",W.id===ne);le()}qe()}function Me(ne){if(w){for(let W of ne)w.edges.forEach((ee,C)=>{ee.from===W.from&&ee.to===W.to&&F.push({i:C,t:0})});qe()}}let He={left:0,right:0,bottom:0,top:0},it={w:1,h:1},Fe=null;function le(ne){if(!w)return;let W=it.w-He.left-He.right,ee=it.h-He.bottom-He.top,C=Math.max(.25,ee/it.h),M=C<.7,D=Math.max(.3,W/(M?it.h*.76:Math.max(1,ee))),G=w.trees.find(oe=>oe.id===I),H=new nt,q=new nt;if(G){H.copy(G.g.position).setY(G.g.position.y+G.top*.62);let oe=Math.max(11,M?(G.top*1.45+3)/(2*Math.tan(a.fov/2*Math.PI/180)*C):(G.t.width*3.4+3)/Math.min(D,1.2)*1.5),j=Math.atan2(G.g.position.z,G.g.position.x),Y=-1e9;for(let ue=0;ue<20;ue++){let ve=ue/20*Vt,L=new nt(Math.cos(ve)*.95*oe,0,Math.sin(ve)*.95*oe).add(G.g.position),X=9;for(let he of w.trees)if(he!==G){let de=L.clone().sub(G.g.position).setY(0),fe=de.length();de.normalize();let _e=he.g.position.clone().sub(G.g.position).setY(0),re=_e.dot(de);re>0&&(X=Math.min(X,Math.max(re>fe+2?9:0,_e.addScaledVector(de,-re).length()-he.t.width*1.1)))}let te=Math.min(X,2.6)+Math.cos(ve-j)*.9;te>Y&&(Y=te,q.copy(L).setY(H.y+oe*.26))}}else if(I==="spring")H.set(0,.7,0),q.set(3.2,6,12.5/Math.min(1,D*1.25));else if(I==="gate")H.set(0,1.2,w.edge),q.set(-2.4,3.6,w.edge+9.5/Math.min(1,D*1.25));else{let oe=(w.edge+3.2)/Math.tan(a.fov/2*Math.PI/180)/Math.min(1.45,D)*(D<.8?.73:D<1.5?.9:.8);H.set(0,D<.8?1.6:1.9,D<.8?-.5:.6);let j=M?1:D<.8?.72:1.2;q.set(0,Math.cos(j)*oe,Math.sin(j)*oe)}h.maxDistance=Math.max(62,q.length()*1.15),o.fog.near=Math.max(34,q.distanceTo(H)*.95),o.fog.far=o.fog.near+74,g.value.set(o.fog.near,o.fog.far),ne||t?(a.position.copy(q),h.target.copy(H),Fe=null,h.update()):Fe={p0:a.position.clone(),t0:h.target.clone(),p1:q,t1:H,k:0},qe()}function Re(){let ne=(He.right-He.left)/2,W=(He.bottom-He.top)/2;a.aspect=it.w/it.h;let ee=a.aspect<1?40:36;a.fov=ee,a.setViewOffset(it.w,it.h,ne,W,it.w,it.h),a.updateProjectionMatrix()}function Ne(){it={w:n.clientWidth||1,h:n.clientHeight||1},s.setSize(it.w,it.h),Re(),le(!0)}function At(ne){let W={left:0,right:0,bottom:0,top:0,...ne};["left","right","bottom","top"].every(ee=>W[ee]===He[ee])||(He=W,Re(),le())}let ct=new ResizeObserver(Ne);ct.observe(n);function ut(ne=new Date().getHours()+new Date().getMinutes()/60){let W=0;for(;W<Wh.length-2&&Wh[W+1][0]<=ne;)W++;let ee=Wh[W],C=Wh[W+1],M=fs((ne-ee[0])/(C[0]-ee[0])),D=(oe,j)=>j.value.copy(ee[oe]).lerp(C[oe],M);D(1,x),D(2,S);let G=(1-p.value)*.35;S.value.lerp(new We("#b9a583"),G*(ne>6&&ne<19?1:.2)),x.value.lerp(new We("#8f9088"),G*(ne>6&&ne<19?1:.1)),u.value.copy(S.value),o.fog.color.copy(S.value),_.color.copy(ee[3]).lerp(C[3],M),_.intensity=bi(ee[4],C[4],M),v.color.copy(ee[5]).lerp(C[5],M),v.groundColor.copy(ee[6]).lerp(C[6],M),v.intensity=1.9,b.value=fs(ne<12?(6.6-ne)/1.6:(ne-18.9)/1.6);let H=(Math.max(5.5,Math.min(19.5,ne))-5.5)/14*Math.PI;_.position.set(Math.cos(H)*30,12+Math.sin(H)*26,16),m.value.set(Math.cos(H)*30,4+Math.sin(H)*34,-38);let q=b.value>.5?"1":"";n.dataset.night!==q&&(n.dataset.night=q)}let gt=null,qt=new Oo,Mt=null;s.domElement.addEventListener("pointerdown",ne=>{Mt=[ne.clientX,ne.clientY,performance.now()],Fe=null,qe()}),s.domElement.addEventListener("pointerup",ne=>{if(!Mt||Math.hypot(ne.clientX-Mt[0],ne.clientY-Mt[1])>7||performance.now()-Mt[2]>600)return;let W=s.domElement.getBoundingClientRect();qt.setFromCamera(new Ee((ne.clientX-W.left)/W.width*2-1,-((ne.clientY-W.top)/W.height)*2+1),a);let ee=qt.ray.intersectPlane(new yn(new nt(0,1,0),-.4),new nt),C=qt.intersectObjects(w.trees.map(M=>M.hit));if(ee&&Math.hypot(ee.x,ee.z)<2.7&&(!C.length||C[0].distance>ee.distanceTo(a.position)))return e("spring");if(C.length)return e(C[0].object.userData.id);if(ee&&Math.hypot(ee.x,ee.z-w.edge)<2.6)return e("gate");e(null)}),h.addEventListener("change",()=>qe());let Bt=0,Wt=0,jt=0,P=!1,Ue=performance.now(),Ie=new nt,qe=()=>{Bt=performance.now()+1400};function ge(ne){if(jt=requestAnimationFrame(ge),P||document.hidden||!w||ne>Bt&&(t?ne-Wt<1e3:ne-Wt<(i?48:32)))return;let ee=Math.min(.1,(ne-Wt)/1e3);if(Wt=ne,t||(l.value=(ne-Ue)/1e3),Fe){Fe.k=Math.min(1,Fe.k+ee/1.1);let M=1-Math.pow(1-Fe.k,3);a.position.lerpVectors(Fe.p0,Fe.p1,M),h.target.lerpVectors(Fe.t0,Fe.t1,M),Fe.k>=1&&(Fe=null),qe()}if(k&&R!==k&&(R=be(R,k,1-Math.exp(-ee*4.2)),Oe(R,k)<.004&&(R=k),me(R),qe()),F.length){for(let M of F)M.t+=ee/2.6,z.value[M.i].y=Math.max(I&&(w.edges[M.i].from===I||w.edges[M.i].to===I)?.55:0,Math.sin(Math.min(1,M.t)*Math.PI));F=F.filter(M=>M.t<1),qe()}h.update(),ut(gt??void 0),s.render(o,a);let C=[];for(let M of w.labels){let D=w.trees.find(oe=>oe.id===M.id);Ie.copy(M.pos),D&&(Ie.y=D.g.position.y+D.top*(D.sc||1)+.45);let G=Ie.distanceTo(a.position);Ie.project(a);let H=(Ie.x*.5+.5)*it.w,q=(-Ie.y*.5+.5)*it.h;C.push({l:M,x:H,y:q,d:G,off:Ie.z>1||H<He.left-20||H>it.w-He.right+20||q>it.h-He.bottom+10||q<0})}C.sort((M,D)=>M.d-D.d);for(let M=0;M<C.length;M++){let D=C[M];I&&I!==D.l.id&&(D.dim=!0);for(let H=0;H<C.length;H++){let q=C[H],oe=I&&I===q.l.id;q===D||q.off||D.off||!(H<M||oe)||I&&I===D.l.id||Math.abs(q.x-D.x)>78||Math.abs(q.y-D.y)>32||(D.dim?D.off=!0:H<M&&(D.y=q.y-33))}let G=D.l.el.style;G.transform=`translate(${D.x.toFixed(1)}px,${D.y.toFixed(1)}px) translate(-50%,-100%)`,G.opacity=D.off?0:D.dim?.45:1,G.visibility=D.off?"hidden":"visible"}}return ut(),jt=requestAnimationFrame(ge),{setData:xe,setDay:Ce,select:Ge,pulse:Me,setInset:At,frame:le,captions(ne){for(let W of(w==null?void 0:w.labels)||[]){let ee=ne[W.id];W.el.lastChild.textContent=(ee==null?void 0:ee.text)||"",W.el.dataset.tone=(ee==null?void 0:ee.tone)||""}},setHour(ne){gt=ne,qe()},pause(ne){P=ne},lost:ne=>s.domElement.addEventListener("webglcontextlost",ne),dispose(){cancelAnimationFrame(jt),ct.disconnect(),V(),s.dispose(),n.replaceChildren()},_:{cam:a,ctl:h,renderer:s,get world(){return w}}}}var Vb=Symbol.for("pv"),Wb=0;function d(n,e,t,i,s,r){e||(e={});var o,a,h=e;if("ref"in h&&typeof n!="function")for(a in h={},e)a=="ref"?o=e[a]:h[a]=e[a];var l={type:n,props:h,key:t,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Vb,__v:--Wb,__i:-1,__u:0};return(s||r)&&(l.__source=s,l.__self=r),_t.vnode&&_t.vnode(l),l}var Xb={garden:"M12 21v-7M12 14c-4 0-6.5-2-6.5-5S8 3.5 12 3.5 18.5 6 18.5 9 16 14 12 14zM12 11l2.5-2.5M12 9 10 7M7 21h10",today:"M3 18h18M6.5 18a5.5 5.5 0 0 1 11 0M12 5v3M4.8 9.3l1.9 1.9M19.2 9.3l-1.9 1.9M7 21.5h10",trees:"M6 4v16M6 8h6a3 3 0 0 0 3-3V4M6 15h7a4 4 0 0 1 4 4v1M15 4h4M17 20h3",gate:"M4 21V10a8 8 0 0 1 16 0v11M4 21h3M17 21h3M8 21v-9M12 21V9.5M16 21v-9M7 15h10",reasons:"M12 6.5C10 5 7 4.5 3.5 5v13.5C7 18 10 18.5 12 20c2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5V20",plus:"M12 5v14M5 12h14",close:"M6 6l12 12M18 6 6 18",gear:"M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1",more:"M6 9l6 6 6-6",less:"M6 15l6-6 6 6",back:"M15 5l-7 7 7 7",water:"M12 3.5c3.5 4.2 5.5 7.3 5.5 10a5.5 5.5 0 0 1-11 0c0-2.7 2-5.8 5.5-10z",link:"M10 14 20 4M14 4h6v6M18 14v5.5H4.5V6H10",pen:"M4 20l1-4L16 5l3 3L8 19l-4 1z"},Yn=({n,size:e=22})=>d("svg",{class:"icon",viewBox:"0 0 24 24",width:e,height:e,"aria-hidden":"true",children:d("path",{d:Xb[n]})});function Yt({r:n}){let[e,t]=Qe(!1);return d("span",{class:"ref",children:[d("button",{type:"button","aria-expanded":e,onClick:()=>t(!e),children:["Prov ",n]}),e&&d("q",{class:"verse",children:zd(n)})]})}var na=n=>n.rot>18?"rot":n.thorns>32?"thorn":n.vigor<36?"dry":n.vigor>62?"good":"plain",Hs=(n,e=N.today,t=N.whatIf||N.sim)=>t.at(e,t.index[n]),id=({id:n})=>{let e=Hs(n);return d("span",{class:"word","data-tone":na(e),children:Ti(e)})};function ia({name:n,now:e,then:t,bad:i,hint:s}){let r=Math.round(e),o=Math.round(t),a=o-r;return d("div",{class:"measure","data-bad":i?"":void 0,children:[d("span",{class:"m-name",children:n}),d("span",{class:"m-bar",role:"img","aria-label":`${n} ${r} of 100, ${o} in 30 days`,children:[d("i",{style:{width:`${r}%`}}),d("b",{style:{left:`${o}%`}})]}),d("span",{class:"m-num",children:r}),d("span",{class:"m-then",children:Math.abs(a)<2?"steady":`${o} in 30 days`}),s]})}var An=({value:n,onChange:e,blank:t="Choose a tree",label:i="Tree"})=>d("select",{"aria-label":i,value:n||"",onChange:s=>e(s.target.value),children:[t!==null&&d("option",{value:"",children:t}),N.sim.areas.map(s=>d("option",{value:s.id,children:s.name},s.id))]}),tt=({label:n,children:e,note:t})=>d("label",{class:"field",children:[d("span",{children:n}),e,t&&d("small",{children:t})]}),sd=()=>Object.values(N.db.token).sort((n,e)=>(n.order??9)-(e.order??9));function rd(n){return Object.entries(n||{}).filter(([,e])=>e>0).map(([e,t])=>{let i=N.db.token[e];return!i||e==="time"?Xh(t):i.unit==="$"?`$${t}`:`${t} ${i.unit}`}).join(" and ")}var Xh=n=>n<60?`${Math.round(n)} min`:n%60?`${Math.floor(n/60)} h ${Math.round(n%60)} min`:`${n/60} h`,Om=n=>n.due?mt(n.due)<N.today?`was due ${jn(mt(n.due),N.today)}`:`due ${jn(mt(n.due),N.today)}`:"";function Or({value:n,onChange:e,label:t}){return d("fieldset",{class:"tokens",children:[d("legend",{children:t}),sd().map(i=>d("label",{children:[d("span",{children:i.name}),d("input",{type:"number",inputmode:"decimal",min:"0",step:"any",value:(n==null?void 0:n[i.id])??"",onInput:s=>{let r={...n},o=parseFloat(s.target.value);o>0?r[i.id]=o:delete r[i.id],e(r)}}),d("small",{children:i.unit})]},i.id))]})}function ms({title:n,onClose:e,children:t,wide:i}){let s=$s();return Cn(()=>{let r=s.current;return r.showModal(),()=>r.close()},[]),d("dialog",{ref:s,class:i?"wide":"",onCancel:r=>{r.preventDefault(),e()},onClick:r=>{r.target===s.current&&e()},children:d("div",{class:"dlg",children:[d("header",{children:[d("h2",{children:n}),d("button",{type:"button",class:"plain","aria-label":"Close",onClick:e,children:d(Yn,{n:"close"})})]}),t]})})}var Bm={pomegranate:"Pomegranate",olive:"Olive",cedar:"Cedar",fig:"Fig",almond:"Almond",vine:"Vine on an arbor",date:"Date palm",apple:"Apple",oak:"Oak"},sa=()=>[...new Set([...Qs,...Object.values(N.db.action).map(n=>n.ctx).filter(Boolean)])],Gs=n=>Object.values(N.db.project).filter(e=>e.status!=="done"&&!e.gate&&(!n||e.area===n));function zm({start:n="",area:e="",project:t="",onClose:i}){let[s,r]=Qe(n),[o,a]=Qe({...e&&{area:e},...t&&{project:t}}),[h,l]=Qe(!1),[c,f]=Qe(null),[p,u]=Qe({}),m=Ys(()=>oi(N.db),[N.rev]),b=s.split(`
`).map(E=>E.replace(/^\s*[-*•]\s*/,"").trim()).filter(Boolean),g=E=>{let T=jr(E,N.today,N.db.token),y=Ei(N.db,T.areaName),w=y?{area:y.id,sure:!0,why:"you named it"}:Ai(N.db,E,m);return{...T,area:w.area,project:w.project||null,sure:w.sure,why:w.why,ctx:T.ctx||Ss(T.title)||"@Computer",energy:T.energy||Ts(T.title)||""}},_=b.length===1?g(b[0]):null,v=_&&{..._,...o,..."area"in o&&!("project"in o)&&_.area!==o.area?{project:null}:{}},x=E=>T=>a({...o,[E]:T.target.value||(E==="area"?"":null),...E==="area"?{project:null}:{}}),S=E=>{E.preventDefault(),b.length&&(v?Dn.action({title:v.title||b[0],area:v.area||null,project:v.project||null,gate:!("area"in o?o.area:v.sure),ctx:v.ctx,energy:v.energy||null,due:v.due||null,repeat:v.repeat||null,cost:c||v.cost,worth:p,placedBy:"area"in o?"you":"guess",whyHere:v.why},("area"in o?o.area:v.sure)?`Planted under ${N.db.area[v.area].name}`:"Left at the gate to be sorted"):Ut(b.map(T=>{let y=g(T);return["action",on(),{title:y.title||T,area:o.area||y.area||null,project:o.area&&o.area!==y.area?null:y.project,gate:!(o.area||y.sure),ctx:y.ctx,energy:y.energy||null,due:y.due||null,repeat:y.repeat||null,cost:y.cost,done:!1,made:Je(N.today),dev:N.meta.device,placedBy:o.area?"you":"guess",whyHere:y.why}]}),{message:`${b.length} things sown`}),i())};return d(ms,{title:"Sow something",onClose:i,children:d("form",{onSubmit:S,children:[d("textarea",{autofocus:!0,rows:b.length>1?6:2,value:s,placeholder:"Call the dentist Friday 15m @Phone #Body","aria-label":"What needs doing",onInput:E=>r(E.target.value),onKeyDown:E=>{E.key==="Enter"&&!E.shiftKey&&b.length===1&&S(E)}}),!v&&d("p",{class:"hint",children:"Write the next thing you would physically do. One line each. A date, minutes, $ amount, @place and #tree are understood if you include them."}),v&&d(ft,{children:[d("p",{class:"hint",children:o.area!==void 0?"":v.sure?`Goes under ${N.db.area[v.area].name}, because ${v.why}.`:v.area?`Perhaps ${N.db.area[v.area].name}, because ${v.why}. Choose a tree, or leave it at the gate.`:"No tree comes to mind. Choose one, or leave it at the gate."}),d("div",{class:"grid2",children:[d(tt,{label:"Tree",children:d(An,{value:"area"in o?o.area:v.sure?v.area:"",blank:"Leave at the gate",onChange:E=>a({...o,area:E,project:null})})}),d(tt,{label:"Project",children:d("select",{value:v.project||"",onChange:x("project"),children:[d("option",{value:"",children:"None"}),Gs(v.area).map(E=>d("option",{value:E.id,children:E.title}))]})}),d(tt,{label:"Place or tool",children:d("select",{value:v.ctx,onChange:x("ctx"),children:[...new Set([...sa(),v.ctx])].map(E=>d("option",{children:E}))})}),d(tt,{label:"Due",children:d("input",{type:"date",value:v.due||"",onInput:x("due")})}),d(tt,{label:"Strength it takes",children:d("select",{value:v.energy||"",onChange:x("energy"),children:[d("option",{value:"",children:"Ordinary"}),d("option",{value:"high",children:"High"}),d("option",{value:"low",children:"Low"})]})}),d(tt,{label:"Comes round",children:d("select",{value:v.repeat||"",onChange:x("repeat"),children:[d("option",{value:"",children:"Once"}),d("option",{value:"day",children:"Every day"}),d("option",{value:"week",children:"Every week"}),d("option",{value:"month",children:"Every month"}),d("option",{value:"year",children:"Every year"})]})})]}),h?d(ft,{children:[d(Or,{label:"What it will cost",value:c||v.cost,onChange:f}),d(Or,{label:"What it is worth, if more than it costs",value:p,onChange:u})]}):d("button",{type:"button",class:"link",onClick:()=>l(!0),children:"Say what it costs and what it is worth"})]}),d("footer",{children:d("button",{class:"primary",disabled:!b.length,children:b.length>1?`Sow ${b.length} things`:"Sow"})})]})})}function Hm({a:n,onClose:e}){let[t,i]=Qe({title:n.title,area:n.area||"",project:n.project||"",ctx:n.ctx||"@Computer",energy:n.energy||"",due:n.due||"",repeat:n.repeat||"",note:n.note||"",cost:n.cost||{},worth:n.worth||{}}),s=o=>a=>i({...t,[o]:a.target.value,...o==="area"?{project:""}:{}});return d(ms,{title:"Next action",onClose:e,children:d("form",{onSubmit:o=>{o.preventDefault(),t.title.trim()&&(Ii("action",n.id,{...t,title:t.title.trim(),area:t.area||null,gate:!t.area,project:t.project||null,energy:t.energy||null,due:t.due||null,repeat:t.repeat||null,...t.area!==n.area?{placedBy:"you"}:{}}),e())},children:[d(tt,{label:"What you will do",children:d("input",{value:t.title,onInput:s("title"),required:!0})}),d("div",{class:"grid2",children:[d(tt,{label:"Tree",children:d(An,{value:t.area,blank:"At the gate",onChange:o=>i({...t,area:o,project:""})})}),d(tt,{label:"Project",children:d("select",{value:t.project,onChange:s("project"),children:[d("option",{value:"",children:"None"}),Gs(t.area).map(o=>d("option",{value:o.id,children:o.title}))]})}),d(tt,{label:"Place or tool",children:[d("input",{list:"ctx",value:t.ctx,onInput:s("ctx")}),d("datalist",{id:"ctx",children:sa().map(o=>d("option",{value:o}))})]}),d(tt,{label:"Due",children:d("input",{type:"date",value:t.due,onInput:s("due")})}),d(tt,{label:"Strength it takes",children:d("select",{value:t.energy,onChange:s("energy"),children:[d("option",{value:"",children:"Ordinary"}),d("option",{value:"high",children:"High"}),d("option",{value:"low",children:"Low"})]})}),d(tt,{label:"Comes round",children:d("select",{value:t.repeat,onChange:s("repeat"),children:[d("option",{value:"",children:"Once"}),d("option",{value:"day",children:"Every day"}),d("option",{value:"week",children:"Every week"}),d("option",{value:"month",children:"Every month"}),d("option",{value:"year",children:"Every year"})]})})]}),d(Or,{label:"What it costs",value:t.cost,onChange:o=>i({...t,cost:o})}),d(Or,{label:"What it is worth, if more than it costs",value:t.worth,onChange:o=>i({...t,worth:o})}),d(tt,{label:"Note",children:d("textarea",{rows:"2",value:t.note,onInput:s("note")})}),n.src&&d("p",{class:"hint",children:["Came from ",n.src.type,n.src.by&&n.src.by!==n.src.type?`, planted by ${n.src.by}`:"",".",n.src.url&&d(ft,{children:[" ",d("a",{href:n.src.url,target:"_blank",rel:"noreferrer",children:"Open the original"})]})]}),d("footer",{children:[d("button",{type:"button",class:"danger",onClick:()=>{Ki("action",n.id,"Pulled up"),e()},children:"Delete"}),d("button",{class:"primary",children:"Save changes"})]})]})})}function Gm({p:n,area:e,onClose:t}){let[i,s]=Qe({title:(n==null?void 0:n.title)||"",outcome:(n==null?void 0:n.outcome)||"",area:(n==null?void 0:n.area)||e||"",due:(n==null?void 0:n.due)||""}),[r,o]=Qe(""),a=l=>c=>s({...i,[l]:c.target.value});return d(ms,{title:n?"Project":"New project",onClose:t,children:d("form",{onSubmit:l=>{if(l.preventDefault(),!i.title.trim()||!i.area)return;let c={...i,title:i.title.trim(),due:i.due||null};if(n)Ii("project",n.id,{...c,gate:null});else{let f=Dn.project(c);if(r.trim()){let p=jr(r,N.today,N.db.token);Dn.action({...p,title:p.title||r,area:i.area,project:f,ctx:p.ctx||Ss(r)||"@Computer",energy:p.energy||Ts(r)||null},"Added a bough, with its first step")}}t()},children:[d(tt,{label:"What you want to finish",children:d("input",{value:i.title,onInput:a("title"),required:!0,autofocus:!n,placeholder:"File taxes"})}),d(tt,{label:"It is done when",children:d("input",{value:i.outcome,onInput:a("outcome"),placeholder:"the return is accepted"})}),d("div",{class:"grid2",children:[d(tt,{label:"Tree",children:d(An,{value:i.area,onChange:l=>s({...i,area:l})})}),d(tt,{label:"Due",children:d("input",{type:"date",value:i.due,onInput:a("due")})})]}),!n&&d(tt,{label:"The very next step",children:d("input",{value:r,onInput:l=>o(l.target.value),placeholder:"Find last year\u2019s return 15m @Home"})}),d("footer",{children:[n&&d("button",{type:"button",class:"danger",onClick:()=>{let l=Object.values(N.db.action).filter(c=>c.project===n.id&&!c.done);Ut([["project",n.id,{deleted:!0}],...l.map(c=>["action",c.id,{deleted:!0}])],{message:l.length?`Cut off, with ${l.length} open steps`:"Cut off"}),t()},children:"Delete"}),d("button",{class:"primary",children:n?"Save changes":"Add project"})]})]})})}function Vm({a:n,onClose:e}){let[t,i]=Qe({name:(n==null?void 0:n.name)||"",domain:(n==null?void 0:n.domain)||"other",hours:(n==null?void 0:n.hours)??2,tree:(n==null?void 0:n.tree)||""}),s=o=>a=>i({...t,[o]:a.target.value}),r=o=>{if(o.preventDefault(),!t.name.trim())return;let a={...t,name:t.name.trim(),hours:Math.max(.25,parseFloat(t.hours)||1),tree:t.tree||null};n?Ii("area",n.id,a):Dn.area(a),e()};return d(ms,{title:n?n.name:"Plant a tree",onClose:e,children:d("form",{onSubmit:r,children:[d(tt,{label:"Name",children:d("input",{value:t.name,onInput:s("name"),required:!0,placeholder:"Woodworking"})}),d(tt,{label:"It is a matter of",note:"This decides which roots join it to the other trees, and which Proverbs bear on it.",children:d("select",{value:t.domain,onChange:s("domain"),children:Object.entries(ye.domains).map(([o,a])=>d("option",{value:o,children:a.label}))})}),d("div",{class:"grid2",children:[d(tt,{label:"Hours a week it should get",note:"Count only what you will record here: finished actions, appointments, time given.",children:d("input",{type:"number",min:"0.25",step:"0.25",value:t.hours,onInput:s("hours")})}),d(tt,{label:"Grows as",children:d("select",{value:t.tree,onChange:s("tree"),children:[d("option",{value:"",children:[Bm[ye.domains[t.domain].tree]," (usual)"]}),Rm.map(o=>d("option",{value:o,children:Bm[o]}))]})})]}),d("footer",{children:[n&&d("button",{type:"button",class:"danger",onClick:()=>{Ut([["area",n.id,{deleted:!0}]],{message:`${n.name} is uprooted`}),e("gone")},children:"Uproot"}),d("button",{class:"primary",children:n?"Save changes":"Plant it"})]})]})})}function Wm({t:n,onClose:e}){let[t,i]=Qe({name:(n==null?void 0:n.name)||"",unit:(n==null?void 0:n.unit)||"",perHour:n?n.perHour??"":"",priceless:n?!n.perHour:!1}),s=r=>{if(r.preventDefault(),!t.name.trim())return;let o={name:t.name.trim(),unit:t.unit.trim()||t.name.trim().toLowerCase(),perHour:t.priceless?null:Math.max(.01,parseFloat(t.perHour)||1)};n?Ii("token",n.id,o):Ut([["token",on(),{...o,order:Object.keys(N.db.token).length}]],{message:`${o.name} can now be counted`}),e()};return d(ms,{title:n?n.name:"A new token of value",onClose:e,children:d("form",{onSubmit:s,children:[d(tt,{label:"Name",children:d("input",{value:t.name,onInput:r=>i({...t,name:r.target.value}),required:!0,placeholder:"Honor"})}),d(tt,{label:"Counted in",children:d("input",{value:t.unit,onInput:r=>i({...t,unit:r.target.value}),placeholder:"acts",disabled:(n==null?void 0:n.id)==="time"})}),(n==null?void 0:n.id)!=="time"&&d("label",{class:"check",children:[d("input",{type:"checkbox",checked:t.priceless,onChange:r=>i({...t,priceless:r.target.checked})}),d("span",{children:"Beyond price. It is never exchanged for time or money, and any amount counts as a full measure."})]}),!t.priceless&&(n==null?void 0:n.id)!=="time"&&d(tt,{label:"How much of it equals an hour of your time",children:d("input",{type:"number",min:"0.01",step:"any",value:t.perHour,onInput:r=>i({...t,perHour:r.target.value}),required:!0})}),d("footer",{children:[n&&n.id!=="time"&&d("button",{type:"button",class:"danger",onClick:()=>{Ki("token",n.id),e()},children:"Delete"}),d("button",{class:"primary",children:n?"Save changes":"Add token"})]})]})})}function Xm({from:n,onClose:e}){let[t,i]=Qe({from:n||"",to:"",weight:.3,after:3,why:""});return d(ms,{title:"Join two trees",onClose:e,children:d("form",{onSubmit:r=>{if(r.preventDefault(),!t.from||!t.to||t.from===t.to)return gn("Choose two different trees.");Ut([["root",on(),{...t,weight:+t.weight,after:+t.after}]],{message:"The roots are joined",pulse:[t.from]}),e()},children:[d("div",{class:"grid2",children:[d(tt,{label:"When this one",children:d(An,{value:t.from,onChange:r=>i({...t,from:r})})}),d(tt,{label:"it bears on",children:d(An,{value:t.to,onChange:r=>i({...t,to:r})})}),d(tt,{label:"How strongly",children:d("select",{value:t.weight,onChange:r=>i({...t,weight:r.target.value}),children:[d("option",{value:"0.15",children:"A little"}),d("option",{value:"0.3",children:"Plainly"}),d("option",{value:"0.6",children:"Strongly"})]})}),d(tt,{label:"After how many days",children:d("input",{type:"number",min:"0",max:"60",value:t.after,onInput:r=>i({...t,after:r.target.value})})})]}),d(tt,{label:"Why",children:d("input",{value:t.why,onInput:r=>i({...t,why:r.target.value}),placeholder:"What you have seen to be so"})}),d("footer",{children:d("button",{class:"primary",children:"Join them"})})]})})}function $m({area:n,kind:e="time",onClose:t}){var y;let[i,s]=Qe(e),[r,o]=Qe(n||""),[a,h]=Qe({time:30}),[l,c]=Qe(""),[f,p]=Qe(""),[u,m]=Qe(1),[b,g]=Qe(""),_=(y=N.db.area[r])==null?void 0:y.domain,v=w=>w.in==="any"||!_||_==="other"||w.in.includes(_),x=w=>ye.deeds.filter(I=>I.kind===w&&v(I)),S=ye.deeds.find(w=>w.id===b),E=w=>{if(w.preventDefault(),i==="mercy")Dn.mercy(r,{note:f});else if(r)if(i==="time")Dn.tending(r,a,{project:l||null,note:f});else if(i==="trial")Dn.trial(r,+u,f);else if(b)Dn.deed(b,r,{note:f});else return gn("Choose what happened.");else return gn("Choose a tree first.");t()},T=({k:w,children:I})=>d("button",{type:"button",role:"tab","aria-selected":i===w,onClick:()=>{s(w),g("")},children:I});return d(ms,{title:"Record what happened",onClose:t,children:d("form",{onSubmit:E,children:[d("div",{class:"tabs",role:"tablist",children:[d(T,{k:"time",children:"Time given"}),d(T,{k:"good",children:"Did well"}),d(T,{k:"ill",children:"Did ill"}),d(T,{k:"trial",children:"A trial"}),d(T,{k:"mercy",children:"Confession"})]}),d(tt,{label:"Tree",children:d(An,{value:r,blank:i==="mercy"?"The whole garden":"Choose a tree",onChange:w=>{o(w),g(""),c("")}})}),i==="time"&&d(ft,{children:[d(Or,{label:"What you gave",value:a,onChange:h}),r&&Gs(r).length>0&&d(tt,{label:"Toward",children:d("select",{value:l,onChange:w=>c(w.target.value),children:[d("option",{value:"",children:"The tree as a whole"}),Gs(r).map(w=>d("option",{value:w.id,children:w.title}))]})})]}),(i==="good"||i==="ill")&&d("div",{class:"deeds",role:"radiogroup","aria-label":"What happened",children:x(i).map(w=>d("label",{class:b===w.id?"on":"",children:[d("input",{type:"radio",name:"deed",checked:b===w.id,onChange:()=>g(w.id)}),d("span",{children:w.label})]}))}),S&&d("div",{class:"effect",children:[d("p",{children:[d("b",{children:"Here and now."})," ",$b(S)]}),S.then.map(w=>d("p",{children:[d("b",{children:[w.after?`After ${w.after} day${w.after>1?"s":""}`:"The same day",", ",w.to==="self"?"here":w.to==="household"?"through the household":`in ${ye.domains[w.to].label.toLowerCase()}`,"."]})," ",w.why," ",d(Yt,{r:w.verse})]})),i==="ill"&&d("p",{class:"hint",children:"Kept out of the file your assistant reads."})]}),i==="trial"&&d(ft,{children:[d("p",{class:"hint",children:["Trouble you did not bring on yourself. It breaks a limb but brings no thorns and no rot. ",d(Yt,{r:"24:10"})]}),d(tt,{label:"How heavy",children:d("select",{value:u,onChange:w=>m(w.target.value),children:[d("option",{value:"1",children:"Light"}),d("option",{value:"2",children:"Heavy"}),d("option",{value:"3",children:"Crushing"})]})})]}),i==="mercy"&&d("p",{class:"hint",children:["Heals rot, lifts the spring, and halves what was still to come from ill deeds here. ",d(Yt,{r:"28:13"})," ",d(Yt,{r:"24:16"})]}),d(tt,{label:"Note",children:d("input",{value:f,onInput:w=>p(w.target.value),placeholder:"Only if you want one"})}),d("footer",{children:d("button",{class:"primary",children:"Record it"})})]})})}var $b=n=>{let e=n.first,t=[];e.vigor&&t.push(e.vigor>0?"the tree strengthens":Math.abs(e.vigor)<2?"it costs a little":"the tree weakens"),e.bloom&&t.push(n.kind==="ill"?"it blossoms, falsely":"it blossoms"),e.thorns&&t.push(e.thorns>0?"thorns come up":"thorns are cleared");let i=t.join(", and ");return i?`${i[0].toUpperCase()}${i.slice(1)}.`:"Nothing seems to happen."};var ra=()=>Object.values(N.db.action),Br=()=>ra().filter(n=>!n.done&&!n.gate&&N.db.area[n.area]),$h=()=>[...ra().filter(n=>!n.done&&(n.gate||!N.db.area[n.area])),...Object.values(N.db.project).filter(n=>n.status!=="done"&&(n.gate||!N.db.area[n.area])).map(n=>({...n,isProject:!0}))];function ld({a:n,go:e,tree:t=!0}){var r;let i=n.due&&mt(n.due)<N.today,s=[t&&((r=N.db.area[n.area])==null?void 0:r.name),n.ctx,rd(n.cost)].filter(Boolean);return d("li",{class:"task",children:[d("button",{type:"button",class:"tick","aria-label":`Done: ${n.title}`,onClick:()=>mf(n)}),d("button",{type:"button",class:"t-main",onClick:()=>e({edit:n}),children:[d("span",{children:n.title}),d("small",{children:[s.join(", "),n.due&&d(ft,{children:[s.length?", ":"",d("em",{class:i?"late":"",children:Om(n)})]})]})]})]})}function qm({go:n}){let[e,t]=Qe(""),[i,s]=Qe(""),[r,o]=Qe(0),[a,h]=Qe(!1),l=N.today,c=Je(l),f=x=>{let S=Hs(x.area,l,N.sim);return(100-S.vigor)/100+S.thorns/100},p=x=>wa(N.db.token,x.cost)*60||15,u=Br().filter(x=>(!e||x.ctx===e)&&(!i||(i==="low"?x.energy!=="high":x.energy==="high"))&&(!r||p(x)<=r)).sort((x,S)=>m(S)-m(x));function m(x){let S=x.due?mt(x.due)-l:30;return(S<0?4:S===0?3.5:S<3?2:S<8?1:0)+f(x)}let b=sa().filter(x=>Br().some(S=>S.ctx===x)),g=[...Object.values(N.db.event).filter(x=>Je(mt(x.start))===c||x.allDay&&x.start<=c&&x.end>c),...Object.values(N.db.block).filter(x=>x.start.slice(0,10)===c).map(x=>({...x,block:!0}))].sort((x,S)=>x.allDay?-1:S.allDay?1:Date.parse(x.start)-Date.parse(S.start)),_=Object.values(N.db.worship).filter(x=>x.date===c),v=+c.slice(8,10);return d(ft,{children:[d("header",{class:"p-head",children:d("h1",{children:[_a(l),", ",js(l)]})}),d("section",{class:"first",children:[d("p",{children:[_.some(x=>x.what==="reading")?"You have read today.":`Proverbs ${v} is the chapter for today.`," ",_.some(x=>x.what==="prayer")?"You have prayed.":""]}),d("button",{type:"button",class:"water",onClick:()=>n({tree:"spring"}),children:[d(Yn,{n:"water",size:18})," Go to the spring"]})]}),d("section",{children:[d("h2",{children:"What you can do from here"}),d("div",{class:"chips",role:"group","aria-label":"Where you are",children:[d(hd,{on:!e,f:()=>t(""),children:"Anywhere"}),b.map(x=>d(hd,{on:e===x,f:()=>t(e===x?"":x),children:x}))]}),d("div",{class:"sel",children:[d("select",{"aria-label":"Strength",value:i,onChange:x=>s(x.target.value),children:[d("option",{value:"",children:"Any strength"}),d("option",{value:"high",children:"Fresh: hard things"}),d("option",{value:"low",children:"Tired: light things"})]}),d("select",{"aria-label":"Time you have",value:r,onChange:x=>o(+x.target.value),children:[d("option",{value:"0",children:"Any length"}),[15,30,60,120].map(x=>d("option",{value:x,children:[Xh(x)," or less"]}))]})]}),u.length?d("ul",{class:"tasks",children:u.slice(0,40).map(x=>d(ld,{a:x,go:n},x.id))}):d("p",{class:"empty",children:Br().length?"Nothing fits that place, strength and time.":"Nothing is sown yet. Use the plus button to write down one next step."})]}),d("section",{children:[d("h2",{children:"The day"}),g.length?d("ol",{class:"day",children:g.map(x=>{let S=x.block&&Br().filter(E=>(!x.ctx||E.ctx===x.ctx)&&(!x.area||E.area===x.area));return d("li",{class:x.block?"blk":"",children:[d("time",{children:x.allDay?"All day":d(ft,{children:[va(x.start),d("br",{}),va(x.end)]})}),d("div",{children:x.block?d(ft,{children:[d("b",{children:gc(x,N.db)}),d("small",{children:S.length?`${S.length} thing${S.length>1?"s":""} to draw from`:"Nothing waiting for it yet"}),d("button",{type:"button",class:"link",onClick:()=>{var E;t(x.ctx||""),(E=document.querySelector(".panel"))==null||E.scrollTo({top:0,behavior:"smooth"})},children:"Show them"})," ",d("button",{type:"button",class:"link",onClick:()=>Ki("block",x.id,"Block removed"),children:"Remove"})]}):d(ft,{children:[d("b",{children:x.title}),d(Yb,{e:x})]})})]})})}):d("p",{class:"empty",children:N.meta.google?"No appointments today.":"Connect Google Calendar in Settings to see your appointments here."}),a?d(qb,{onClose:()=>h(!1)}):d("button",{type:"button",onClick:()=>h(!0),children:"Set time aside"})]})]})}var hd=({on:n,f:e,children:t})=>d("button",{type:"button",class:"chip","aria-pressed":n,onClick:e,children:t}),Yb=({e:n})=>d("small",{class:"ev",children:[d(An,{value:n.area,blank:"No tree",label:`Tree for ${n.title}`,onChange:e=>Ii("event",n.id,{area:e||null,placedBy:"you"},e?`Counted toward ${N.db.area[e].name}`:"Not counted")}),!n.allDay&&Date.parse(n.end)<Date.now()&&n.area&&d("label",{class:"check",children:[d("input",{type:"checkbox",checked:!n.missed,onChange:e=>Ii("event",n.id,{missed:!e.target.checked})}),d("span",{children:"I was there"})]})]});function qb({onClose:n}){let e=new Date,t=o=>String(o).padStart(2,"0"),[i,s]=Qe({ctx:"@Computer",area:"",day:Je(N.today),at:`${t(Math.min(23,e.getHours()+1))}:00`,len:90});return d("form",{class:"inline",onSubmit:o=>{o.preventDefault();let a=new Date(`${i.day}T${i.at}`),h=l=>`${l.getFullYear()}-${t(l.getMonth()+1)}-${t(l.getDate())}T${t(l.getHours())}:${t(l.getMinutes())}:00`;Number.isNaN(+a)||(Dn.block({ctx:i.ctx,area:i.area||null,start:h(a),end:h(new Date(+a+i.len*6e4))}),n())},children:[d("div",{class:"grid2",children:[d(tt,{label:"For",children:d("select",{value:i.ctx,onChange:o=>s({...i,ctx:o.target.value}),children:sa().map(o=>d("option",{children:o}))})}),d(tt,{label:"Only this tree",children:d(An,{value:i.area,blank:"Any",onChange:o=>s({...i,area:o})})}),d(tt,{label:"Day",children:d("input",{type:"date",value:i.day,onInput:o=>s({...i,day:o.target.value})})}),d(tt,{label:"From",children:d("input",{type:"time",value:i.at,onInput:o=>s({...i,at:o.target.value})})}),d(tt,{label:"For how long",children:d("select",{value:i.len,onChange:o=>s({...i,len:+o.target.value}),children:[30,60,90,120,180,240].map(o=>d("option",{value:o,children:Xh(o)}))})})]}),d("footer",{children:[d("button",{type:"button",onClick:n,children:"Cancel"}),d("button",{class:"primary",children:"Set it aside"})]})]})}function jm({go:n}){return d(ft,{children:[d("header",{class:"p-head",children:d("h1",{children:"Trees"})}),d("p",{class:"lede",children:"Each tree is a part of your life. Its boughs are the things you mean to finish, and its buds are the next steps."}),d("ul",{class:"trees",children:N.sim.areas.map(e=>{let t=Hs(e.id),i=Gs(e.id),s=Br().filter(o=>o.area===e.id),r=i.filter(o=>!s.some(a=>a.project===o.id));return d("li",{children:d("button",{type:"button",onClick:()=>n({tree:e.id}),children:[d("span",{class:"tr-name",children:e.name}),d(id,{id:e.id}),d("span",{class:"tr-bar","aria-hidden":"true",children:d("i",{"data-tone":na(t),style:{width:`${Math.round(t.vigor)}%`}})}),d("small",{children:[i.length," project",i.length===1?"":"s",", ",s.length," next step",s.length===1?"":"s",r.length?`. ${r.length} with no next step`:""]})]})})})}),d("button",{type:"button",onClick:()=>n({area:{}}),children:"Plant a tree"})]})}function Zm({id:n,go:e}){let t=N.db.area[n],[i,s]=Qe(!1);if(!t)return null;let r=N.whatIf||N.sim,o=Hs(n),a=Hs(n,N.today+30),h=xa(r,n),l=Br().filter(g=>g.area===n),c=Gs(n),f=l.filter(g=>!c.some(_=>_.id===g.project)),p=[...ra(),...Object.values(N.db.tending)],u=Yr(N.db).filter(g=>g.from===n||g.to===n),m=Object.values(N.db.project).filter(g=>g.area===n&&g.status==="done"),b=o.tended*t.hours;return d(ft,{children:[d("header",{class:"p-head",children:[d("button",{type:"button",class:"plain","aria-label":"All trees",onClick:()=>e({screen:"trees"}),children:d(Yn,{n:"back"})}),d("h1",{children:t.name}),d(id,{id:n}),d("button",{type:"button",class:"plain","aria-label":`Change ${t.name}`,onClick:()=>e({area:t}),children:d(Yn,{n:"pen",size:19})})]}),d("div",{class:"measures",children:[d(ia,{name:"Vigor",now:o.vigor,then:a.vigor}),d(ia,{name:"Thorns",now:o.thorns,then:a.thorns,bad:!0}),d(ia,{name:"Rot",now:o.rot,then:a.rot,bad:!0})]}),d("p",{class:"lede",children:b<.1?`It has had no time this week. You mean to give it ${t.hours} hours.`:`It has had ${b.toFixed(1)} hours this week, of the ${t.hours} you mean to give it.`}),d("div",{class:"row",children:[d("button",{type:"button",class:"primary",onClick:()=>e({sow:{area:n}}),children:"Add a next step"}),d("button",{type:"button",onClick:()=>e({record:{area:n}}),children:"Record what happened"})]}),d("section",{children:[d("h2",{children:"Why it stands like this"}),h.length?d("ul",{class:"why",children:h.slice(0,i?30:5).map(g=>d("li",{"data-harm":g.harm?"":void 0,children:[d("span",{class:"amt",children:[g.amount>0?"+":"\u2212",Math.abs(g.amount)<9.95?Math.abs(g.amount).toFixed(1):Math.round(Math.abs(g.amount)),d("small",{children:g.stat})]}),d("span",{children:[g.text,". ",d("i",{children:[g.order===1?"First order":"Second order","."]})," ",d(Yt,{r:g.verse})]})]}))}):d("p",{class:"empty",children:"Nothing has moved it much in the last two weeks."}),h.length>5&&d("button",{type:"button",class:"link",onClick:()=>s(!i),children:i?"Show the main causes":`Show all ${h.length} causes`})]}),d("section",{children:[d("h2",{children:"Projects"}),c.map(g=>{let _=l.filter(x=>x.project===g.id),v=Ks(g,p,N.today);return d("div",{class:"bough",children:[d("div",{class:"b-head",children:[d("button",{type:"button",class:"b-name",onClick:()=>e({project:g}),children:g.title}),d("button",{type:"button",class:"link",onClick:()=>gf(g),children:"Finished"})]}),g.outcome&&d("p",{class:"hint",children:["Done when ",g.outcome,"."]}),v<.4&&d("p",{class:"hint warn",children:"This bough has gone bare. Nothing has been done on it lately."}),d("ul",{class:"tasks",children:_.map(x=>d(ld,{a:x,go:e,tree:!1},x.id))}),!_.length&&d("button",{type:"button",class:"link",onClick:()=>e({sow:{area:n,project:g.id}}),children:"Name the next step"})]})}),f.length>0&&d("ul",{class:"tasks",children:f.map(g=>d(ld,{a:g,go:e,tree:!1},g.id))}),!c.length&&!f.length&&d("p",{class:"empty",children:"Nothing is growing here yet."}),d("button",{type:"button",onClick:()=>e({project:{area:n,blank:!0}}),children:"New project"}),m.length>0&&d("p",{class:"hint",children:["Borne fruit: ",m.map(g=>g.title).join("; "),"."]})]}),d("section",{children:[d("h2",{children:"Roots"}),d("ul",{class:"roots",children:u.map(g=>{let _=g.from===n,v=N.db.area[_?g.to:g.from],x=Hs(g.from),S=x.vigor>55,E=x.vigor<45;return d("li",{children:[d("button",{type:"button",class:"link",onClick:()=>e({tree:v.id}),children:v.name})," ",_?S?"is fed by this tree":E?"is drained by this tree":"is joined to this tree":S?"feeds this tree":E?"drains this tree":"is joined to this tree",", after ",g.after," day",g.after===1?"":"s",". ",d("span",{class:"hint",children:g.why})," ",g.good&&d(Yt,{r:S||!E?g.good:g.ill}),g.id&&d("button",{type:"button",class:"link",onClick:()=>Ki("root",g.id,"The roots are parted"),children:"Remove"})]})})}),d("button",{type:"button",onClick:()=>e({root:n}),children:"Join it to another tree"})]})]})}function Km({go:n}){let e=Je(N.today),[t,i]=Qe(+e.slice(8,10)),[s,r]=Qe(""),[o,a]=Qe([]),h=Object.values(N.db.worship),l=N.whatIf||N.sim,c=l.spring(N.today),f=h.filter(b=>b.date===e),p=f.some(b=>b.what==="reading"),u=f.some(b=>b.what==="prayer"),m=Array.from({length:21},(b,g)=>{let _=N.today-20+g,v=Je(_),x=h.filter(S=>S.date===v);return{n:_,r:x.some(S=>S.what==="reading"),p:x.some(S=>S.what==="prayer")}});return d(ft,{children:[d("header",{class:"p-head",children:[d("h1",{children:"The spring"}),d("span",{class:"word","data-tone":c>65?"water":c>50?"plain":"rot",children:Ms(c)})]}),d("p",{class:"lede",children:["Every tree drinks from here. When it is full all your work bears more, and when it fails everything rots, however hard you work. ",d(Yt,{r:"4:23"})," ",d(Yt,{r:"14:27"})]}),d("div",{class:"measures",children:d(ia,{name:"Level",now:c,then:l.spring(N.today+30)})}),d("ol",{class:"marks","aria-label":"The last three weeks",children:m.map(b=>d("li",{title:`${js(b.n)}: ${b.r?"read":"no reading"}, ${b.p?"prayed":"no prayer"}`,children:[d("i",{"data-on":b.r?"":void 0}),d("i",{"data-on":b.p?"":void 0})]}))}),d("p",{class:"hint marks-key",children:"Upper row, reading. Lower row, prayer. Three weeks, ending today."}),d("section",{children:[d("h2",{children:"Pray"}),d("p",{children:"Who and what you are bringing before God:"}),d("div",{class:"chips",children:N.sim.areas.map(b=>d(hd,{on:o.includes(b.id),f:()=>a(o.includes(b.id)?o.filter(g=>g!==b.id):[...o,b.id]),children:b.name}))}),d("button",{type:"button",class:"water",onClick:()=>{Dn.worship("prayer",{for:o}),a([])},children:u?"I have prayed again":"I have prayed"})]}),d("section",{children:[d("h2",{children:"Read"}),d("div",{class:"sel",children:d("select",{"aria-label":"Chapter of Proverbs",value:t,onChange:b=>i(+b.target.value),children:Array.from({length:31},(b,g)=>d("option",{value:g+1,children:["Proverbs ",g+1]}))})}),d("div",{class:"scripture",children:Hd(t).map((b,g)=>d("p",{children:[d("sup",{children:g+1}),b]}))}),d("p",{class:"hint",children:"World English Bible, public domain."}),d(tt,{label:"Or what you read elsewhere",children:d("input",{value:s,onInput:b=>r(b.target.value),placeholder:"Ruth 1\u20132, with the children"})}),d("button",{type:"button",class:"water",onClick:()=>{Dn.worship("reading",{passage:s.trim()||`Proverbs ${t}`}),r("")},children:p?"I have read again":"I have read"})]}),d("section",{children:[d("h2",{children:"Return"}),d("p",{children:["A righteous man falls seven times and rises again. ",d(Yt,{r:"24:16"})]}),d("button",{type:"button",onClick:()=>n({record:{kind:"mercy"}}),children:"Confess and renounce"})]})]})}function Jm({go:n}){let e=$h(),t=Ys(()=>oi(N.db),[N.rev]),[i,s]=Qe(""),[r,o]=Qe(!1),a=ra().filter(l=>l.src&&!l.gate&&!l.done&&l.made&&mt(l.made)>N.today-8).sort((l,c)=>l.made<c.made?1:-1).slice(0,15),h=(l,c)=>l.isProject?Ut([["project",l.id,{area:c,gate:null,placedBy:"you"}]],{message:`Grafted onto ${N.db.area[c].name}`,pulse:[c]}):wc(l,c);return d(ft,{children:[d("header",{class:"p-head",children:d("h1",{children:"The gate"})}),d("p",{class:"lede",children:"New things come in here from your assistant, Google Tasks and your own notes. What can be sorted is planted for you. What is doubtful waits."}),d("section",{children:[d("h2",{children:"Waiting for you"}),e.length?d("ul",{class:"seeds",children:e.map(l=>{var p,u;let c=Ai(N.db,`${l.title} ${((p=l.src)==null?void 0:p.from)||""}`,t),f=N.db.area[l.area]?l.area:c.area;return d("li",{children:[d("button",{type:"button",class:"t-main",onClick:()=>n(l.isProject?{project:l}:{edit:l}),children:[d("span",{children:l.title}),d("small",{children:[(u=l.src)!=null&&u.type?`From ${l.src.type}${l.src.from?`, ${l.src.from}`:""}. `:"",f&&c.why?`Perhaps ${N.db.area[f].name}, because ${c.why}.`:""]})]}),d("div",{class:"row",children:[f&&d("button",{type:"button",class:"primary",onClick:()=>h(l,f),children:["Plant in ",N.db.area[f].name]}),d(An,{value:"",blank:f?"Another tree":"Choose a tree",onChange:m=>m&&h(l,m)}),d("button",{type:"button",onClick:()=>Ki(l.isProject?"project":"action",l.id,"Let go"),children:"Let it go"})]})]})})}):d("p",{class:"empty",children:"Nothing is waiting."})]}),a.length>0&&d("section",{children:[d("h2",{children:"Planted for you this week"}),d("ul",{class:"seeds small",children:a.map(l=>{var c;return d("li",{children:[d("button",{type:"button",class:"t-main",onClick:()=>n({edit:l}),children:[d("span",{children:l.title}),d("small",{children:[l.src.by&&l.src.by!=="assistant"?`By ${l.src.by}`:`From ${l.src.type}`,", under ",(c=N.db.area[l.area])==null?void 0:c.name,l.whyHere?`, because ${l.whyHere}`:""]})]}),d(An,{value:l.area,blank:null,label:`Tree for ${l.title}`,onChange:f=>wc(l,f)})]})})})]}),d("section",{children:[d("h2",{children:"From an assistant that cannot reach your Drive"}),r?d(ft,{children:[d("textarea",{rows:"5",value:i,onInput:l=>s(l.target.value),placeholder:"Paste what it wrote: JSON, or one item to a line starting with a dash","aria-label":"Text from an assistant"}),d("div",{class:"row",children:d("button",{type:"button",class:"primary",disabled:!i.trim(),onClick:()=>{var c;let l=_f(i);gn(l.error||(l.done.length?`${l.done.length} taken in${l.skipped.length?`, ${l.skipped.length} left out: ${l.skipped[0].why}`:""}`:((c=l.skipped[0])==null?void 0:c.why)||"Nothing in it could be read. Start each line with a dash.")),l.done.length&&(s(""),o(!1))},children:"Take it in"})})]}):d("div",{class:"row",children:[d("button",{type:"button",onClick:()=>o(!0),children:"Paste its list"}),d("button",{type:"button",onClick:()=>cd(Ea(N.db,{today:N.today}),"The garden is copied, with instructions. Paste it to any assistant."),children:"Copy the garden for it"})]})]})]})}var cd=async(n,e)=>{try{await navigator.clipboard.writeText(n),gn(e)}catch{gn("This browser would not let the app copy.")}};function Qm({go:n}){let e=N.sim.causes.filter(l=>l.day>N.today&&(l.key.startsWith("deed:")||l.key==="fruit")&&l.stat!=="bloom").sort((l,c)=>l.day-c.day),t=[];for(let l of e){let c=t.find(f=>f.day===l.day&&f.text===l.text&&f.stat===l.stat);c?c.areas.push(l.area):t.push({...l,areas:[l.area]})}let i=N.today-6,s=N.sim.areas.map(l=>{let c=0;for(let f of[...ra().filter(p=>p.done&&p.doneAt).map(p=>({...p,date:p.doneAt})),...Object.values(N.db.tending)])f.area===l.id&&!f.gate&&mt(f.date)>=i&&(c+=ba(N.db.token,f));for(let f of Object.values(N.db.event))f.area===l.id&&!f.allDay&&!f.missed&&Date.parse(f.end)<Date.now()&&mt(f.start)>=i&&(c+=(Date.parse(f.end)-Date.parse(f.start))/36e5);return{a:l,h:c}}),r=Math.max(1,...s.map(l=>Math.max(l.h,l.a.hours))),o=[...Object.values(N.db.deed).map(l=>{var c;return{k:"deed",id:l.id,date:l.date,t:(c=Vn[l.deed])==null?void 0:c.label,n:l.note,a:l.area}}),...Object.values(N.db.trial).map(l=>({k:"trial",id:l.id,date:l.date,t:"A trial",n:l.note,a:l.area})),...Object.values(N.db.mercy).map(l=>({k:"mercy",id:l.id,date:l.date,t:"Confessed and renounced",n:l.note,a:l.area})),...Object.values(N.db.tending).map(l=>({k:"tending",id:l.id,date:l.date,t:`${rd(l.cost)} given`,n:l.note,a:l.area}))].filter(l=>mt(l.date)>N.today-21).sort((l,c)=>l.date<c.date?1:-1),[a,h]=Qe(!1);return d(ft,{children:[d("header",{class:"p-head",children:d("h1",{children:"Reasons"})}),d("p",{class:"lede",children:Jr(N.sim)}),d(jb,{}),d("section",{children:[d("h2",{children:"Still to come"}),d("p",{class:"hint",children:"What has already been done, and has not yet arrived."}),t.length?d("ul",{class:"why",children:t.slice(0,12).map(l=>d("li",{"data-harm":l.stat==="vigor"==l.amount<0?"":void 0,children:[d("span",{class:"amt",children:[l.amount>0?"+":"\u2212",Math.abs(l.amount).toFixed(1),d("small",{children:l.stat})]}),d("span",{children:[d("b",{children:[jn(l.day,N.today),", in ",l.areas.length>3?"every other tree":l.areas.map(c=>N.db.area[c].name).join(" and "),"."]})," ",l.text," ",d(Yt,{r:l.verse})]})]}))}):d("p",{class:"empty",children:"Nothing is on its way."})]}),d("section",{children:[d("h2",{children:"Where the week went"}),d("ul",{class:"week",children:s.map(({a:l,h:c})=>d("li",{children:[d("span",{children:l.name}),d("span",{class:"w-bar",children:[d("i",{style:{width:`${c/r*100}%`}}),d("b",{style:{left:`${l.hours/r*100}%`}})]}),d("small",{children:[c.toFixed(1)," of ",l.hours," h"]})]}))}),d("p",{class:"hint",children:"The line marks the portion you set. Money and other tokens are counted at the rates in Settings."})]}),d("section",{children:[d("h2",{children:"Recorded lately"}),o.length?d("ul",{class:"log",children:o.slice(0,a?200:8).map(l=>d("li",{children:[d("span",{children:[l.t,l.a&&N.db.area[l.a]?`, ${N.db.area[l.a].name}`:"",l.n?`: ${l.n}`:""]}),d("small",{children:jn(mt(l.date),N.today)}),d("button",{type:"button",class:"link",onClick:()=>Ki(l.k,l.id,"Struck from the record"),children:"Strike"})]}))}):d("p",{class:"empty",children:"Nothing yet."}),d("div",{class:"row",children:[d("button",{type:"button",onClick:()=>n({record:{}}),children:"Record what happened"}),o.length>8&&d("button",{type:"button",class:"link",onClick:()=>h(!a),children:a?"Show fewer":"Show all"})]})]}),d("button",{type:"button",onClick:()=>n({screen:"logic"}),children:"Read the logic from Proverbs"})]})}function jb(){let n=N.scenario||{},e=l=>{var f;let c={...n,...l};(f=c.deeds)!=null&&f.length||delete c.deeds,(!c.hours||!Object.values(c.hours).some(p=>p))&&delete c.hours,c.worship==null&&delete c.worship,bc(Object.keys(c).length?c:null)},[t,i]=Qe(30),[s,r]=Qe({deed:"",area:""}),[o,a]=Qe({area:"",n:2}),h=N.whatIf?N.sim.areas.map((l,c)=>{var u,m;let f=N.sim.at(N.today+t,c),p=N.whatIf.at(N.today+t,c);return{a:l,v:p.vigor-f.vigor,t:p.thorns-f.thorns,r:p.rot-f.rot,first:((u=n.deeds)==null?void 0:u.some(b=>b.area===l.id))||((m=n.hours)==null?void 0:m[l.id])}}).filter(l=>Math.abs(l.v)>.4||Math.abs(l.t)>1||Math.abs(l.r)>1).sort((l,c)=>Math.abs(c.v)-Math.abs(l.v)):[];return d("section",{class:"whatif",children:[d("h2",{children:"Consider a path before you take it"}),d("p",{class:"hint",children:["The prudent man looks where he is going. ",d(Yt,{r:"14:15"})," ",d(Yt,{r:"14:12"})]}),d("div",{class:"sel",children:d("select",{"aria-label":"Worship",value:n.worship??"",onChange:l=>e({worship:l.target.value===""?null:+l.target.value}),children:[d("option",{value:"",children:"Worship as I do now"}),d("option",{value:"1",children:"Read and pray every day"}),d("option",{value:"0.5",children:"Read and pray half the time"}),d("option",{value:"0",children:"Stop reading and praying"})]})}),d("div",{class:"sel",children:[d("select",{"aria-label":"Hours",value:o.n,onChange:l=>a({...o,n:+l.target.value}),children:[-10,-5,-2,-1,1,2,5,10].map(l=>d("option",{value:l,children:[l>0?`${l} more`:`${-l} fewer`," hour",Math.abs(l)>1?"s":""," a week"]}))}),d(An,{value:o.area,blank:"for which tree",onChange:l=>{var c;l&&e({hours:{...n.hours,[l]:(((c=n.hours)==null?void 0:c[l])||0)+o.n}})}})]}),d("div",{class:"sel",children:[d("select",{"aria-label":"Deed",value:s.deed,onChange:l=>{let c={...s,deed:l.target.value};c.deed&&c.area?(e({deeds:[...n.deeds||[],c]}),r({deed:"",area:""})):r(c)},children:[d("option",{value:"",children:"Or a deed"}),d("optgroup",{label:"Good",children:ye.deeds.filter(l=>l.kind==="good").map(l=>d("option",{value:l.id,children:l.label}))}),d("optgroup",{label:"Ill",children:ye.deeds.filter(l=>l.kind==="ill").map(l=>d("option",{value:l.id,children:l.label}))})]}),d(An,{value:s.area,blank:"in which tree",onChange:l=>{let c={...s,area:l};c.deed&&l?(e({deeds:[...n.deeds||[],c]}),r({deed:"",area:""})):r(c)}})]}),N.scenario&&d(ft,{children:[d("ul",{class:"terms",children:[n.worship!=null&&d("li",{children:["Worship stops","Worship half the time","Worship every day"][n.worship*2]}),Object.entries(n.hours||{}).map(([l,c])=>d("li",{children:[N.db.area[l].name,": ",c>0?`${c} more`:`${-c} fewer`," hours a week ",d("button",{type:"button",class:"link",onClick:()=>e({hours:{...n.hours,[l]:0}}),children:"Remove"})]})),(n.deeds||[]).map((l,c)=>d("li",{children:[Vn[l.deed].label,", in ",N.db.area[l.area].name," ",d("button",{type:"button",class:"link",onClick:()=>e({deeds:n.deeds.filter((f,p)=>p!==c)}),children:"Remove"})]}))]}),d("div",{class:"tabs",role:"tablist",children:[1,7,30,60].map(l=>d("button",{type:"button",role:"tab","aria-selected":t===l,onClick:()=>i(l),children:l===1?"1 day":`${l} days`}))}),h.length?d("table",{children:[d("thead",{children:d("tr",{children:[d("th",{children:"Compared with going on as now"}),d("th",{children:"Vigor"}),d("th",{children:"Thorns"}),d("th",{children:"Rot"})]})}),d("tbody",{children:h.map(l=>d("tr",{children:[d("th",{children:[l.a.name,d("small",{children:l.first?"first order":n.worship!=null?"second order, through the spring":"second order"})]}),d(od,{x:l.v}),d(od,{x:l.t,bad:!0}),d(od,{x:l.r,bad:!0})]}))})]}):d("p",{class:"empty",children:"No difference worth seeing by then."}),d("p",{class:"hint",children:"The garden is showing this path. Slide the days to watch it unfold."}),d("button",{type:"button",onClick:()=>bc(null),children:"Put the path away"})]})]})}var od=({x:n,bad:e})=>{let t=Math.round(n);return d("td",{"data-harm":t&&t>0==!!e?"":void 0,children:t?`${t>0?"+":"\u2212"}${Math.abs(t)}`:"\u2013"})};function eg({go:n}){let e={stated:"Proverbs says this",inferred:"inferred, open to argument",outside:"from outside Proverbs"},t=r=>ye.domains[r].label,i=({b:r})=>d("em",{class:"basis","data-b":r,children:e[r]}),s=[["Worship feeds everything",ye.spring],["Work bears fruit",ye.tending],["Neglect grows thorns",ye.neglect],["Delay",ye.deferred],["A longing fulfilled",ye.longingFulfilled],["Trouble is not guilt",ye.trial],["Mercy",ye.mercy],["Rest",ye.rest]];return d(ft,{children:[d("header",{class:"p-head",children:[d("button",{type:"button",class:"plain","aria-label":"Back to Reasons",onClick:()=>n({screen:"reasons"}),children:d(Yn,{n:"back"})}),d("h1",{children:"The logic"})]}),d("p",{class:"lede",children:"A proverb tells how things usually go in a world God governs, not what must happen each time. The garden treats them that way: it shows tendencies, and it is not a verdict on anyone\u2019s standing before God."}),d("section",{children:[d("h2",{children:"How the garden works"}),s.map(([r,o])=>d("div",{class:"rule",children:[d("h3",{children:[r," ",d(i,{b:o.basis})]}),o.note&&d("p",{children:o.note}),d("p",{children:o.verses.map(a=>d(ft,{children:[d(Yt,{r:a})," "]}))})]}))]}),d("section",{children:[d("h2",{children:"Roots between trees"}),ye.roots.map(r=>d("div",{class:"rule",children:[d("h3",{children:[t(r.from)," bears on ",t(r.to).toLowerCase()," ",d(i,{b:r.basis})]}),d("p",{children:[r.why," After ",r.after," day",r.after===1?"":"s",". ",d(Yt,{r:r.good}),r.ill!==r.good&&d(ft,{children:[" ",d(Yt,{r:r.ill})]})]})]})),ye.notRoots.map(r=>d("div",{class:"rule",children:[d("h3",{children:[t(r.from)," does not bear on ",t(r.to).toLowerCase()]}),d("p",{children:[r.why," ",r.verses.map(o=>d(ft,{children:[d(Yt,{r:o})," "]}))]})]}))]}),["good","ill"].map(r=>d("section",{children:[d("h2",{children:r==="good"?"Good deeds":"Ill deeds"}),ye.deeds.filter(o=>o.kind===r).map(o=>d("div",{class:"rule",children:[d("h3",{children:o.label}),d("p",{children:o.verses.map(a=>d(ft,{children:[d(Yt,{r:a})," "]}))}),o.then.map(a=>d("p",{class:"hint",children:[a.after?`After ${a.after} day${a.after>1?"s":""}`:"At once",", ",a.to==="self"?"in the same tree":a.to==="household"?"through the household":`in ${t(a.to).toLowerCase()}`,": ",a.why]}))]}))]}))]})}var ad={offline:"No network. Everything is saved here and will go up later.",consent:"Google needs you to sign in again.","api-off":"This Google service is not switched on for Kerem\u2019s project yet.",scope:"Google was not given permission for everything that is switched on.",unregistered:"This app is not registered with Google yet.",refused:"Google refused the request."};function ud(){let n=N.sync;return N.sample?"Sample garden. Nothing is saved.":N.meta.google?n.state==="busy"?"Syncing.":n.state==="ok"?`In step with Google as of ${va(new Date(n.at).toISOString())}.`:n.state==="part"?`Saved to Drive, but Google ${n.detail==="tasks"?"Tasks":n.detail==="calendar"?"Calendar":"Calendar and Tasks"} did not answer. ${ad[n.error]||""}`:ad[n.error]||(n.state==="offline"?ad.offline:n.state==="error"?"Syncing failed. It will be tried again.":"Waiting to sync."):"Kept on this device only."}function tg({go:n}){var a;let[e,t]=Qe(N.meta.on),i=h=>t(e.includes(h)?e.filter(l=>l!==h):[...e,h]),s=e.slice().sort().join()!==N.meta.on.slice().sort().join(),r=["consent","scope"].includes(N.sync.error)||!Kr(),o=()=>{let h=new Blob([xc()],{type:"application/json"}),l=URL.createObjectURL(h);if(mn())return cd(xc(),"Your whole garden is copied. Paste it somewhere safe.");let c=document.createElement("a");c.href=l,c.download=`kerem ${Je(N.today)}.json`,c.click(),setTimeout(()=>URL.revokeObjectURL(l),5e3)};return d(ft,{children:[d("header",{class:"p-head",children:d("h1",{children:"Settings"})}),d("section",{children:[d("h2",{children:"Google"}),d("p",{children:ud()}),N.sample?null:dc()?d(ft,{children:[Object.entries(tr).map(([h,l])=>d("label",{class:"check big",children:[d("input",{type:"checkbox",checked:l.need||e.includes(h),disabled:l.need,onChange:()=>i(h)}),d("span",{children:[d("b",{children:l.name}),d("small",{children:l.about})]})]})),d("div",{class:"row",children:[(!N.meta.google||s||r)&&d("button",{type:"button",class:"primary",onClick:()=>Mc(e),children:N.meta.google?s?"Save and ask Google":"Sign in again":"Sign in with Google"}),N.meta.google&&d("button",{type:"button",onClick:()=>ai(!0),children:"Sync now"}),N.meta.google&&d("button",{type:"button",onClick:async()=>{let h=await bf();gn(h?"Signed out. Nothing is left on this computer.":"Signed out. The garden is still on this device.")},children:"Sign out"})]})]}):d("p",{class:"hint",children:"Kerem is not registered with Google yet, so signing in is not possible. Your garden is kept in this browser until then."})]}),d("section",{children:[d("h2",{children:"Your assistant"}),d("p",{children:"Kerem keeps a Google Doc called \u201CKerem garden (for your assistant)\u201D in your Drive. It says how everything stands and how to add to the garden. Tell your assistant once:"}),d("blockquote",{children:Ym}),d("div",{class:"row",children:d("button",{type:"button",onClick:()=>cd(Ym,"Copied. Paste it to Duet or another assistant."),children:"Copy these words"})})]}),d("section",{children:[d("h2",{children:"Tokens of value"}),d("p",{class:"hint",children:["What things cost and what they are worth. Worship is never priced. ",d(Yt,{r:"3:15"})]}),d("ul",{class:"log",children:sd().map(h=>d("li",{children:[d("span",{children:h.name}),d("small",{children:h.perHour?h.id==="time"?"in minutes":`${h.unit==="$"?`$${h.perHour}`:`${h.perHour} ${h.unit}`} to the hour`:"beyond price"}),d("button",{type:"button",class:"link",onClick:()=>n({token:h}),children:"Change"})]}))}),d("button",{type:"button",onClick:()=>n({token:{}}),children:"Add a token"})]}),d("section",{children:[d("h2",{children:"Day of rest"}),d("div",{class:"sel",children:d("select",{"aria-label":"Day of rest",value:((a=N.db.setting.main)==null?void 0:a.restDay)??0,onChange:h=>Ii("setting","main",{restDay:+h.target.value}),children:[["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"].map((h,l)=>d("option",{value:l,children:h})),d("option",{value:"-1",children:"None"})]})}),d("p",{class:"hint",children:"No thorns grow on it."})]}),d("section",{children:[d("h2",{children:"Your data"}),d("div",{class:"row",children:[d("button",{type:"button",onClick:o,children:mn()?"Copy everything":"Save a copy"}),d("label",{class:"btn",children:["Bring in a copy",d("input",{type:"file",accept:".json,application/json",onChange:async h=>{let l=h.target.files[0];if(l)try{let c=vf(await l.text());gn(c?"Brought in and merged.":"You already have everything in that file.")}catch{gn("That file is not a saved garden.")}h.target.value=""}})]}),d("button",{type:"button",onClick:()=>ir(!N.sample),children:N.sample?"Leave the sample garden":"See a sample garden"})]})]}),d("p",{class:"hint",children:["Kerem ","1.0.0",". The name is the Hebrew word for a vineyard, used twice in Proverbs: of the sluggard\u2019s, overgrown (24:30), and of the one she plants with the fruit of her hands (31:16)."]})]})}var Ym="I keep a garden of everything I am responsible for in an app called Kerem. In my Google Drive, read the document \u201CKerem garden (for your assistant)\u201D. Whenever an email, message or task arrives that needs me to do something, add it by creating a new file whose title starts with \u201Ckerem-inbox\u201D, following the instructions in that document. Put each thing under the right tree. If you are not sure, leave the tree out. Do not record worship or deeds unless I tell you to. Read the document again each morning, and tell me which tree most needs attention and why.";function ng(){let n=["marriage","children","church","work","study","home","money","body","neighbor"],[e,t]=Qe(n.map(s=>({domain:s,name:ye.domains[s].label,hours:ye.domains[s].hours,on:!0}))),i=(s,r)=>t(e.map((o,a)=>a===s?{...o,...r}:o));return d("div",{class:"welcome",children:d("div",{class:"w-in",children:[d("p",{class:"heb",lang:"he",dir:"rtl",children:"\u05DB\u05B6\u05BC\u05E8\u05B6\u05DD"}),d("h1",{children:"Kerem"}),d("p",{class:"lede",children:"A garden of what you are responsible for. Each tree is a part of your life. Work makes it grow, neglect lets in thorns, and all of it drinks from one spring."}),d("form",{onSubmit:s=>{s.preventDefault(),yf(e.filter(r=>r.on&&r.name.trim()))},children:[d("h2",{children:"Which trees are yours?"}),d("p",{class:"hint",children:"Set the hours a week you mean to give each, counting only what you will record here. All of it can be changed later."}),d("ul",{class:"pick",children:e.map((s,r)=>d("li",{children:[d("input",{type:"checkbox",checked:s.on,"aria-label":`Plant ${s.name}`,onChange:o=>i(r,{on:o.target.checked})}),d("input",{class:"nm",value:s.name,"aria-label":"Name",disabled:!s.on,onInput:o=>i(r,{name:o.target.value})}),d("input",{type:"number",min:"0.25",step:"0.25",value:s.hours,"aria-label":`Hours a week for ${s.name}`,disabled:!s.on,onInput:o=>i(r,{hours:Math.max(.25,parseFloat(o.target.value)||1)})}),d("small",{children:"h"})]}))}),d("div",{class:"row",children:[d("button",{class:"primary",disabled:!e.some(s=>s.on),children:"Plant the garden"}),d("button",{type:"button",onClick:()=>ir(!0),children:"See a sample first"})]}),dc()&&d("p",{class:"hint",children:["Already have a garden? ",d("button",{type:"button",class:"link",onClick:()=>Mc(N.meta.on),children:"Sign in with Google"})," to bring it here."]})]})]})})}var Zb=[["garden","Garden"],["today","Today"],["trees","Trees"],["gate","Gate"],["reasons","Reasons"]],dd=()=>innerWidth>=820;function Kb(){let[,n]=Qe(0),[e,t]=Qe({screen:"garden"}),[i,s]=Qe(null),[r,o]=Qe(!1),[a,h]=Qe(0),l=$s(),c=$s(null),f=$s(),[p,u]=Qe(!1);Cn(()=>{let I=ff(()=>n(R=>R+1));return n(R=>R+1),I},[]);let m=N.ready&&N.sim.areas.length>0,b=Fd(I=>{if(I.screen)return s(null),t({screen:I.screen});if(I.tree)return s(null),t(I.tree==="spring"?{screen:"spring"}:I.tree==="gate"?{screen:"gate"}:{screen:"tree",id:I.tree});s(I)},[]),g=()=>s(null),_=()=>{t({screen:"garden"}),o(!1)};Cn(()=>{if(!m||c.current||p)return;let I=matchMedia("(prefers-reduced-motion: reduce)").matches;try{c.current=Um(l.current,{still:I,onPick:R=>R?b({tree:R}):_()}),globalThis.__garden=c.current,c.current.lost(R=>{var k;R.preventDefault(),(k=c.current)==null||k.dispose(),c.current=null,u(!0)})}catch(R){console.warn(R),u(!0)}},[m,p]);let v=N.whatIf||N.sim;Cn(()=>{let I=c.current;I&&m&&(I.setData(v,N.db,N.today+a),I.select(e.screen==="tree"?e.id:["spring","gate"].includes(e.screen)?e.screen:null),N.pulse.length&&(I.pulse(N.pulse),N.pulse=[]))},[N.rev,m,p]),Cn(()=>{var I;(I=c.current)==null||I.setDay(N.today+a)},[a]),Cn(()=>{var R;let I=c.current;!I||!m||(I.select(e.screen==="tree"?e.id:["spring","gate"].includes(e.screen)?e.screen:null),(R=f.current)==null||R.scrollTo(0,0))},[e.screen,e.id,m]),Cn(()=>{let I=c.current;if(!I||!m)return;let R=Math.round(N.today+a),k={spring:{text:Ms(v.spring(R)),tone:v.spring(R)<50?"rot":"water"}},z=$h().length;k.gate={text:z?`${z} waiting`:"",tone:"plain"},v.areas.forEach((F,B)=>{let V=v.at(R,B),Q=na(V);k[F.id]={text:dd()||["rot","thorn","dry"].includes(Q)||e.id===F.id?Ti(V):"",tone:Q}}),I.captions(k)});let x=e.screen!=="garden";if(Cn(()=>{let I=()=>{let R=c.current;R&&(dd()?R.setInset({left:84+(x?440:0),bottom:70,top:20}):R.setInset({bottom:x?r?innerHeight*.3:innerHeight*.58:130,top:x?0:70}))};return I(),addEventListener("resize",I),()=>removeEventListener("resize",I)},[x,r,m,p]),Cn(()=>{var I;(I=c.current)==null||I.pause(r&&!dd())},[r]),Cn(()=>{N.shared&&(s({sow:{start:N.shared}}),wf())}),globalThis.__keremBack=()=>i?(g(),!0):x?(_(),!0):!1,Cn(()=>{let I=R=>{i||/input|textarea|select/i.test(R.target.tagName)||R.metaKey||R.ctrlKey||R.altKey||(R.key==="n"?(R.preventDefault(),s({sow:{}})):R.key==="Escape"&&x&&_())};return addEventListener("keydown",I),()=>removeEventListener("keydown",I)},[i,x]),!N.ready)return d("div",{class:"loading",children:"Opening the gate"});if(!m)return d(ft,{children:[d(ng,{}),d(ig,{})]});let S=$h().length,E=Math.round(N.today+a),T=Math.max(-90,v.start-N.today),y={today:qm,trees:jm,gate:Jm,reasons:Qm,logic:eg,settings:tg,spring:Km}[e.screen],w=N.sync;return d("div",{class:`app${x?" open":""}${r?" tall":""}`,children:[d("main",{class:"garden",ref:l,"aria-label":"The garden"}),p&&d("p",{class:"no3d",children:"This device cannot draw the garden. Everything else still works: see Trees."}),d("p",{class:"reading","aria-live":"polite",children:[a?`${js(E)}${a>0?N.whatIf?", on the path you are considering. ":", if your habits hold. ":". "}`:N.whatIf?"On the path you are considering. ":"",Jr(v,E)]}),d("nav",{class:"rail","aria-label":"Main",children:[Zb.map(([I,R])=>{let k=I===e.screen||I==="trees"&&e.screen==="tree"||I==="reasons"&&e.screen==="logic"||I==="garden"&&e.screen==="spring";return d("button",{type:"button","aria-current":k?"page":void 0,onClick:()=>I==="garden"?_():(s(null),t({screen:I})),children:[d(Yn,{n:I}),d("span",{children:R}),I==="gate"&&S>0&&d("b",{class:"count",children:S})]})}),d("button",{type:"button",class:"r-set","aria-current":e.screen==="settings"?"page":void 0,"data-alert":["error","part"].includes(w.state)?"":void 0,title:ud(),onClick:()=>t({screen:"settings"}),children:[d(Yn,{n:"gear"}),d("span",{children:"Settings"})]})]}),d("button",{type:"button",class:"sow",onClick:()=>s({sow:e.screen==="tree"?{area:e.id}:{}}),children:[d(Yn,{n:"plus",size:26}),d("span",{children:"Sow"})]}),d("div",{class:"time",children:[d("input",{type:"range",min:T,max:60,step:matchMedia("(prefers-reduced-motion: reduce)").matches?1:.25,value:a,"aria-label":"Day shown","aria-valuetext":jn(E,N.today),style:{"--now":`${-T/(60-T)*100}%`},onInput:I=>{let R=+I.target.value;h(Math.abs(R)<1?0:R)}}),d("output",{children:a===0?"Today":jn(E,N.today)}),a!==0&&d("button",{type:"button",class:"link",onClick:()=>h(0),children:"Back to today"})]}),x&&d("aside",{class:"panel",ref:f,children:[d("div",{class:"p-tools",children:[d("button",{type:"button",class:"plain grow","aria-label":r?"Show less":"Show more",onClick:()=>o(!r),children:d(Yn,{n:r?"more":"less"})}),d("button",{type:"button",class:"plain","aria-label":"Close",onClick:_,children:d(Yn,{n:"close"})})]}),N.sample&&d("p",{class:"sample",children:["This is a sample garden. Nothing you do here is saved. ",d("button",{type:"button",class:"link",onClick:()=>{_(),ir(!1)},children:"Leave it"})]}),e.screen==="tree"?d(Zm,{id:e.id,go:b},e.id):d(y,{go:b})]}),N.sample&&!x&&d("p",{class:"sample float",children:["This is a sample garden. ",d("button",{type:"button",class:"link",onClick:()=>ir(!1),children:"Leave it"})]}),(i==null?void 0:i.sow)&&d(zm,{...i.sow,onClose:g}),(i==null?void 0:i.edit)&&d(Hm,{a:i.edit,onClose:g}),(i==null?void 0:i.project)&&d(Gm,{p:i.project.blank?null:i.project,area:i.project.area,onClose:g}),(i==null?void 0:i.area)&&d(Vm,{a:i.area.id?i.area:null,onClose:I=>{g(),I==="gone"&&t({screen:"trees"})}}),(i==null?void 0:i.token)&&d(Wm,{t:i.token.id?i.token:null,onClose:g}),(i==null?void 0:i.root)&&d(Xm,{from:i.root,onClose:g}),(i==null?void 0:i.record)&&d($m,{...i.record,onClose:g}),d(ig,{})]})}function ig(){let n=N.toast;return n?d("div",{class:"toast",role:"status",children:[d("span",{children:n.text}),n.undo&&d("button",{type:"button",onClick:()=>{n.undo(),N.toast=null},children:"Undo"})]}):null}globalThis.__kerem=N;pf().catch(n=>{console.error(n),document.getElementById("app").textContent="Kerem could not open its storage in this browser. A private window may be the cause."});Ed(d(Kb,{}),document.getElementById("app"));"serviceWorker"in navigator&&location.protocol==="https:"&&!globalThis.KeremNative&&navigator.serviceWorker.register("sw.js").catch(()=>{});
