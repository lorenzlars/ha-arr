const e=globalThis,t=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),r=new WeakMap;let s=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const i=this.t;if(t&&void 0===e){const t=void 0!==i&&1===i.length;t&&(e=r.get(i)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&r.set(i,e))}return e}toString(){return this.cssText}};const n=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new s("string"==typeof e?e:e+"",void 0,i))(t)})(e):e,{is:o,defineProperty:a,getOwnPropertyDescriptor:l,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:c}=Object,u=globalThis,p=u.trustedTypes,f=p?p.emptyScript:"",m=u.reactiveElementPolyfillSupport,g=(e,t)=>e,_={toAttribute(e,t){switch(t){case Boolean:e=e?f:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},v=(e,t)=>!o(e,t),y={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:v};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let b=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=y){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(e,i,t);void 0!==r&&a(this.prototype,e,r)}}static getPropertyDescriptor(e,t,i){const{get:r,set:s}=l(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){const n=r?.call(this);s?.call(this,t),this.requestUpdate(e,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??y}static _$Ei(){if(this.hasOwnProperty(g("elementProperties")))return;const e=c(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(g("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(g("properties"))){const e=this.properties,t=[...d(e),...h(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(n(e))}else void 0!==e&&t.push(n(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,r)=>{if(t)i.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const t of r){const r=document.createElement("style"),s=e.litNonce;void 0!==s&&r.setAttribute("nonce",s),r.textContent=t.cssText,i.appendChild(r)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(void 0!==r&&!0===i.reflect){const s=(void 0!==i.converter?.toAttribute?i.converter:_).toAttribute(t,i.type);this._$Em=e,null==s?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(e,t){const i=this.constructor,r=i._$Eh.get(e);if(void 0!==r&&this._$Em!==r){const e=i.getPropertyOptions(r),s="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:_;this._$Em=r;const n=s.fromAttribute(t,e.type);this[r]=n??this._$Ej?.get(r)??n,this._$Em=null}}requestUpdate(e,t,i,r=!1,s){if(void 0!==e){const n=this.constructor;if(!1===r&&(s=this[e]),i??=n.getPropertyOptions(e),!((i.hasChanged??v)(s,t)||i.useDefault&&i.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:r,wrapped:s},n){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,n??t??this[e]),!0!==s||void 0!==n)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,r=this[t];!0!==e||this._$AL.has(t)||void 0===r||this.C(t,void 0,i,r)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};b.elementStyles=[],b.shadowRootOptions={mode:"open"},b[g("elementProperties")]=new Map,b[g("finalized")]=new Map,m?.({ReactiveElement:b}),(u.reactiveElementVersions??=[]).push("2.1.2");const $=globalThis,w=e=>e,A=$.trustedTypes,x=A?A.createPolicy("lit-html",{createHTML:e=>e}):void 0,E="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,k="?"+S,C=`<${k}>`,P=document,T=()=>P.createComment(""),H=e=>null===e||"object"!=typeof e&&"function"!=typeof e,M=Array.isArray,U="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,z=/-->/g,R=/>/g,N=RegExp(`>|${U}(?:([^\\s"'>=/]+)(${U}*=${U}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),D=/'/g,j=/"/g,I=/^(?:script|style|textarea|title)$/i,L=(e,...t)=>({_$litType$:1,strings:e,values:t}),q=Symbol.for("lit-noChange"),K=Symbol.for("lit-nothing"),B=new WeakMap,W=P.createTreeWalker(P,129);function Z(e,t){if(!M(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==x?x.createHTML(t):t}const J=(e,t)=>{const i=e.length-1,r=[];let s,n=2===t?"<svg>":3===t?"<math>":"",o=O;for(let t=0;t<i;t++){const i=e[t];let a,l,d=-1,h=0;for(;h<i.length&&(o.lastIndex=h,l=o.exec(i),null!==l);)h=o.lastIndex,o===O?"!--"===l[1]?o=z:void 0!==l[1]?o=R:void 0!==l[2]?(I.test(l[2])&&(s=RegExp("</"+l[2],"g")),o=N):void 0!==l[3]&&(o=N):o===N?">"===l[0]?(o=s??O,d=-1):void 0===l[1]?d=-2:(d=o.lastIndex-l[2].length,a=l[1],o=void 0===l[3]?N:'"'===l[3]?j:D):o===j||o===D?o=N:o===z||o===R?o=O:(o=N,s=void 0);const c=o===N&&e[t+1].startsWith("/>")?" ":"";n+=o===O?i+C:d>=0?(r.push(a),i.slice(0,d)+E+i.slice(d)+S+c):i+S+(-2===d?t:c)}return[Z(e,n+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),r]};class V{constructor({strings:e,_$litType$:t},i){let r;this.parts=[];let s=0,n=0;const o=e.length-1,a=this.parts,[l,d]=J(e,t);if(this.el=V.createElement(l,i),W.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(r=W.nextNode())&&a.length<o;){if(1===r.nodeType){if(r.hasAttributes())for(const e of r.getAttributeNames())if(e.endsWith(E)){const t=d[n++],i=r.getAttribute(e).split(S),o=/([.?@])?(.*)/.exec(t);a.push({type:1,index:s,name:o[2],strings:i,ctor:"."===o[1]?Q:"?"===o[1]?ee:"@"===o[1]?te:Y}),r.removeAttribute(e)}else e.startsWith(S)&&(a.push({type:6,index:s}),r.removeAttribute(e));if(I.test(r.tagName)){const e=r.textContent.split(S),t=e.length-1;if(t>0){r.textContent=A?A.emptyScript:"";for(let i=0;i<t;i++)r.append(e[i],T()),W.nextNode(),a.push({type:2,index:++s});r.append(e[t],T())}}}else if(8===r.nodeType)if(r.data===k)a.push({type:2,index:s});else{let e=-1;for(;-1!==(e=r.data.indexOf(S,e+1));)a.push({type:7,index:s}),e+=S.length-1}s++}}static createElement(e,t){const i=P.createElement("template");return i.innerHTML=e,i}}function F(e,t,i=e,r){if(t===q)return t;let s=void 0!==r?i._$Co?.[r]:i._$Cl;const n=H(t)?void 0:t._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),void 0===n?s=void 0:(s=new n(e),s._$AT(e,i,r)),void 0!==r?(i._$Co??=[])[r]=s:i._$Cl=s),void 0!==s&&(t=F(e,s._$AS(e,t.values),s,r)),t}class G{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,r=(e?.creationScope??P).importNode(t,!0);W.currentNode=r;let s=W.nextNode(),n=0,o=0,a=i[0];for(;void 0!==a;){if(n===a.index){let t;2===a.type?t=new X(s,s.nextSibling,this,e):1===a.type?t=new a.ctor(s,a.name,a.strings,this,e):6===a.type&&(t=new ie(s,this,e)),this._$AV.push(t),a=i[++o]}n!==a?.index&&(s=W.nextNode(),n++)}return W.currentNode=P,r}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class X{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,r){this.type=2,this._$AH=K,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=F(this,e,t),H(e)?e===K||null==e||""===e?(this._$AH!==K&&this._$AR(),this._$AH=K):e!==this._$AH&&e!==q&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>M(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==K&&H(this._$AH)?this._$AA.nextSibling.data=e:this.T(P.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,r="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=V.createElement(Z(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(t);else{const e=new G(r,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=B.get(e.strings);return void 0===t&&B.set(e.strings,t=new V(e)),t}k(e){M(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,r=0;for(const s of e)r===t.length?t.push(i=new X(this.O(T()),this.O(T()),this,this.options)):i=t[r],i._$AI(s),r++;r<t.length&&(this._$AR(i&&i._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=w(e).nextSibling;w(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class Y{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,r,s){this.type=1,this._$AH=K,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=s,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=K}_$AI(e,t=this,i,r){const s=this.strings;let n=!1;if(void 0===s)e=F(this,e,t,0),n=!H(e)||e!==this._$AH&&e!==q,n&&(this._$AH=e);else{const r=e;let o,a;for(e=s[0],o=0;o<s.length-1;o++)a=F(this,r[i+o],t,o),a===q&&(a=this._$AH[o]),n||=!H(a)||a!==this._$AH[o],a===K?e=K:e!==K&&(e+=(a??"")+s[o+1]),this._$AH[o]=a}n&&!r&&this.j(e)}j(e){e===K?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class Q extends Y{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===K?void 0:e}}class ee extends Y{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==K)}}class te extends Y{constructor(e,t,i,r,s){super(e,t,i,r,s),this.type=5}_$AI(e,t=this){if((e=F(this,e,t,0)??K)===q)return;const i=this._$AH,r=e===K&&i!==K||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,s=e!==K&&(i===K||r);r&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ie{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){F(this,e)}}const re=$.litHtmlPolyfillSupport;re?.(V,X),($.litHtmlVersions??=[]).push("3.3.3");const se=globalThis;let ne=class extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const r=i?.renderBefore??t;let s=r._$litPart$;if(void 0===s){const e=i?.renderBefore??null;r._$litPart$=s=new X(t.insertBefore(T(),e),e,void 0,i??{})}return s._$AI(e),s})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}};ne._$litElement$=!0,ne.finalized=!0,se.litElementHydrateSupport?.({LitElement:ne});const oe=se.litElementPolyfillSupport;oe?.({LitElement:ne}),(se.litElementVersions??=[]).push("4.2.2");const ae={attribute:!0,type:String,converter:_,reflect:!1,hasChanged:v},le=(e=ae,t,i)=>{const{kind:r,metadata:s}=i;let n=globalThis.litPropertyMetadata.get(s);if(void 0===n&&globalThis.litPropertyMetadata.set(s,n=new Map),"setter"===r&&((e=Object.create(e)).wrapped=!0),n.set(i.name,e),"accessor"===r){const{name:r}=i;return{set(i){const s=t.get.call(this);t.set.call(this,i),this.requestUpdate(r,s,e,!0,i)},init(t){return void 0!==t&&this.C(r,void 0,e,t),t}}}if("setter"===r){const{name:r}=i;return function(i){const s=this[r];t.call(this,i),this.requestUpdate(r,s,e,!0,i)}}throw Error("Unsupported decorator location: "+r)};function de(e){return(t,i)=>"object"==typeof i?le(e,t,i):((e,t,i)=>{const r=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),r?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}function he(e){return de({...e,state:!0,attribute:!1})}const ce=e=>(...t)=>({_$litDirective$:e,values:t});let ue=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};const pe=ce(class extends ue{constructor(e){if(super(e),1!==e.type||"class"!==e.name||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(void 0===this.st){this.st=new Set,void 0!==e.strings&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(e=>""!==e)));for(const e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}const i=e.element.classList;for(const e of this.st)e in t||(i.remove(e),this.st.delete(e));for(const e in t){const r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(i.add(e),this.st.add(e)):(i.remove(e),this.st.delete(e)))}return q}}),fe="important",me=" !"+fe,ge=ce(class extends ue{constructor(e){if(super(e),1!==e.type||"style"!==e.name||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,i)=>{const r=e[i];return null==r?t:t+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${r};`},"")}update(e,[t]){const{style:i}=e.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(t)),this.render(t);for(const e of this.ft)null==t[e]&&(this.ft.delete(e),e.includes("-")?i.removeProperty(e):i[e]=null);for(const e in t){const r=t[e];if(null!=r){this.ft.add(e);const t="string"==typeof r&&r.endsWith(me);e.includes("-")||t?i.setProperty(e,t?r.slice(0,-11):r,t?fe:""):i[e]=r}}return q}}),_e="0.0.0",ve="ha-arr-card",ye="ha-arr-card-editor",be="HA Arr",$e="A poster carousel of what was recently added to Jellyfin.",we="https://github.com/lorenzlars/ha-arr",Ae="HA Arr",xe=9e5,Ee={episode:"mdi:television-play",year:"mdi:calendar-blank",genres:"mdi:drama-masks",runtime:"mdi:clock-outline",rating:"mdi:shield-account-outline"},Se=["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","primary-text","secondary-text","disabled"],ke={columns:12,rows:6,min_columns:6,min_rows:4};class Ce extends Error{constructor(e){super(e),this.name="TimeoutError"}}function Pe(e){return null!==e&&"object"==typeof e&&!Array.isArray(e)}function Te(e,t){return e.replace(/\{(\w+)\}/g,(e,i)=>i in t?String(t[i]):e)}function He(e){return e instanceof Error||Pe(e)&&"string"==typeof e.message?e.message:String(e)}let Me=!1;function Ue(){const e=globalThis,t=e.haArrLogLevel;return"number"==typeof t&&Number.isInteger(t)&&t>=0&&t<=3?t:!0===e.haArrDebug?3:0}const Oe={title:["background: #424242","color: white","display: inline-block","line-height: 20px","text-align: center","border-radius: 20px 0 0 20px","font-size: 12px","font-weight: bold","padding: 4px 8px 4px 12px","margin: 5px 0"].join(";"),version:["background: #aa5cc3","color: white","display: inline-block","line-height: 20px","text-align: center","border-radius: 0 20px 20px 0","font-size: 12px","font-weight: bold","padding: 4px 12px 4px 8px","margin: 5px 0"].join(";"),error:["color: #f44336","font-weight: bold"].join(";"),warn:["color: #ff9800","font-weight: bold"].join(";")};function ze(e,t,...i){if(Ue()<0)return;const r=t?` during ${t}`:"";if(e instanceof Error){const[t,s]=Ne(`Error${r}: ${e.message||"Unknown error"}`,Oe.error);return console.error(t,s,...i),void(e.stack&&console.error(e.stack))}if("string"==typeof e){const[t,s]=Ne(`${e}${r}`,Oe.error);return void console.error(t,s,...i)}const[s,n]=Ne(`Error${r}:`,Oe.error);console.error(s,n,e,...i)}function Re(e,...t){!function(e,t,i,r,...s){if(Ue()<e)return;const[n,o]=Ne(t,i);r(n,o,...s)}(1,e,Oe.warn,console.warn,...t)}function Ne(e,t){return[`%c[${Ae}] ${e}`,t]}const De={type:`custom:${ve}`,entity:"",show_movies:!0,movies_count:10,show_series:!0,series_count:10,slide_duration:12,show_overview:!0,backdrop:!1,accent_color:"primary",random_order:!1,hide_watched:!1,interactive:!1};function je(e,t,i){const r="number"==typeof e?e:"string"==typeof e&&""!==e.trim()?Number(e):Number.NaN;if(!(!Number.isFinite(r)||r<t||r>i))return r}function Ie(e,t,i){const r=je(e,t,i);return void 0!==r&&Number.isInteger(r)?r:void 0}function Le(e){return"boolean"==typeof e?e:void 0}function qe(e){if("string"!=typeof e)return;const t=e.trim();return""===t?void 0:t}function Ke(e,t,i,r){return void 0!==i?i:(void 0!==e[t]&&Re(`Ignoring ${t}: ${JSON.stringify(e[t])} is not a valid value, using ${JSON.stringify(r)} instead.`),r)}function Be(e){return"ha_arr"===e?.platform&&"sensor"===e.entity_id.split(".")[0]}function We(e){const t=Pe(e)&&Pe(e.entities)?e.entities:{},i=Object.keys(t).map(e=>t[e]);for(const e of i)if(Pe(e)&&"string"==typeof e.entity_id){const t=e;if(Be(t))return t.entity_id}}const Ze=["previous","pause","next"];function Je(e,t,i){const r=e[t]?.id;if(void 0===r)return 0;const s=i.findIndex(e=>e.id===r);return-1===s?0:s}const Ve={},Fe=ce(class extends ue{constructor(){super(...arguments),this.key=K}render(e,t){return this.key=e,t}update(e,[t,i]){return t!==this.key&&(((e,t=Ve)=>{e._$AH=t})(e),this.key=t),i}});function Ge(e){return String(e).padStart(2,"0")}function Xe(e){return"series"===e.kind&&null!==e.series_name}function Ye(e){return null===e.episode_number?null===e.season_number?void 0:`S${Ge(e.season_number)}`:null===e.season_number?`E${Ge(e.episode_number)}`:`S${Ge(e.season_number)}E${Ge(e.episode_number)}`}function Qe(e,t,i,r){const s=function(e){return Xe(e)&&null!==e.series_name?e.series_name:e.name}(e),n=function(e){return Xe(e)?e.name:void 0}(e),o=function(e,t){const i=Xe(e)?[["episode",Ye(e)]]:[],r=e.genres.slice(0,3).join(", ");return[...i,["year",null===e.year?void 0:String(e.year)],["genres",r],["runtime",null===e.runtime_minutes?void 0:Te(t.runtime,{minutes:e.runtime_minutes})],["rating",e.official_rating??void 0]].flatMap(([e,t])=>t?[{kind:e,text:t}]:[])}(e,t.translations),a=t.failedPosters.has(e.id),l=t.backdrop&&null!==e.poster_url&&!a;return L`<div class="slide ${i?"leaving":"entering"}" aria-hidden=${i}>
    ${l?L`<img class="backdrop-image" src=${e.poster_url} alt="" aria-hidden="true" />`:K}
    <div class="stage">
      <div class="poster-frame">
        ${function(e,t,i,r){return null===e.poster_url||i?L`<div class="poster placeholder"><span>${t}</span></div>`:L`<img
    class="poster"
    src=${e.poster_url}
    alt=${t}
    @error=${()=>r(e.id)}
  />`}(e,s,a,r)}
        ${i||t.items.length<2?K:function(e){return e.paused?L`<div class="status">
    <span class="paused-pill"
      ><span class="visually-hidden">${e.translations.paused}</span></span
    >
  </div>`:K}(t)}
      </div>
      <div class="info">
        <h2 class="title">${s}</h2>
        ${n?L`<p class="episode-name">${n}</p>`:K}
        ${o.length>0?L`<ul class="meta">
                ${o.map(e=>L`<li class="meta-part ${e.kind}">
                      <ha-icon icon=${Ee[e.kind]} aria-hidden="true"></ha-icon>
                      <span>${e.text}</span>
                    </li>`)}
              </ul>`:K}
        ${t.showOverview&&null!==e.overview?L`<p class="overview">${e.overview}</p>`:K}
      </div>
    </div>
  </div>`}function et(e,t=!1){return L`<div class="notice ${t?"error":""}" role=${t?"alert":"status"}>
    <span class="notice-title">${be}</span>
    <p class="notice-message">${e}</p>
  </div>`}const tt=((e,...t)=>{const r=1===e.length?e[0]:t.reduce((t,i,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[r+1],e[0]);return new s(r,e,i)})`
  :host {
    --ha-arr-surface: var(--ha-card-background, var(--card-background-color, #fff));
    --ha-arr-text: var(--primary-text-color, #212121);
    --ha-arr-text-muted: var(--secondary-text-color, #727272);
    --ha-arr-border: var(--divider-color, rgba(0, 0, 0, 0.12));
    --ha-arr-raised: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
    --ha-arr-track: color-mix(in srgb, var(--primary-text-color, #212121) 16%, transparent);
    --ha-arr-accent: var(--primary-color, #03a9f4);
    --ha-arr-radius: var(--ha-card-border-radius, 12px);
    --ha-arr-poster-shadow: 0 0.75rem 1.5rem rgba(0, 0, 0, 0.25);
    display: block;
  }

  :host([layout='grid']),
  :host([layout='panel']) {
    height: 100%;
  }

  ha-card {
    position: relative;
    overflow: hidden;
    container: ha-arr / inline-size;
    background: var(--ha-arr-surface);
    color: var(--ha-arr-text);
  }

  ha-card:has(> .carousel) {
    aspect-ratio: var(--ha-arr-aspect-ratio, 3 / 4);
    container-type: size;
  }

  :host([layout='grid']) ha-card,
  :host([layout='panel']) ha-card {
    height: 100%;
    aspect-ratio: auto;
    container-type: size;
  }

  ha-card.backdrop {
    --ha-arr-surface: #06070b;
    --ha-arr-text: #f3f4f8;
    --ha-arr-text-muted: #a2abbb;
    --ha-arr-border: rgba(255, 255, 255, 0.12);
    --ha-arr-raised: rgba(255, 255, 255, 0.06);
    --ha-arr-track: rgba(255, 255, 255, 0.16);
    --ha-arr-poster-shadow: 0 1.5rem 3rem rgba(0, 0, 0, 0.55);
  }

  .carousel,
  .notice {
    --ha-arr-gap: clamp(0.5rem, 3cqmin, 1.25rem);
    font-size: clamp(0.75rem, 3.4cqmin, 1.125rem);
    line-height: 1.4;
  }

  .carousel {
    --ha-arr-footer-height: 2.5em;
    position: absolute;
    inset: 0;
    display: grid;
    outline: none;
  }

  .carousel:focus-visible {
    box-shadow: inset 0 0 0 2px var(--ha-arr-accent);
  }

  .slides {
    grid-area: 1 / 1;
    display: grid;
    min-height: 0;
  }

  .slide {
    grid-area: 1 / 1;
    position: relative;
    display: grid;
    place-items: center;
    min-height: 0;
    overflow: hidden;
    isolation: isolate;
    padding: var(--ha-arr-gap) var(--ha-arr-gap) var(--ha-arr-footer-height);
    box-sizing: border-box;
  }

  .slide.entering {
    animation: fade-in var(--ha-arr-crossfade) ease both;
  }

  .slide.leaving {
    animation: fade-out var(--ha-arr-crossfade) ease both;
    pointer-events: none;
  }

  .slide.leaving + .slide.entering {
    animation-delay: var(--ha-arr-crossfade);
  }

  .backdrop-image {
    position: absolute;
    inset: -3rem;
    width: calc(100% + 6rem);
    height: calc(100% + 6rem);
    object-fit: cover;
    filter: blur(2.5rem) brightness(0.32) saturate(1.3);
    z-index: -1;
  }

  .stage {
    display: grid;
    gap: var(--ha-arr-gap);
    grid-template-rows: minmax(0, 1fr) auto;
    justify-items: center;
    width: 100%;
    height: 100%;
    max-width: 34rem;
    min-height: 0;
  }

  .poster-frame {
    position: relative;
    height: 100%;
    max-width: 100%;
    min-height: 0;
    aspect-ratio: 2 / 3;
    overflow: hidden;
    border-radius: var(--ha-arr-radius);
    box-shadow: var(--ha-arr-poster-shadow);
  }

  .poster {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .placeholder {
    box-sizing: border-box;
    display: grid;
    place-items: center;
    padding: 1em;
    background: var(--ha-arr-raised);
    border: 1px solid var(--ha-arr-border);
    border-radius: inherit;
    font-weight: 600;
    text-align: center;
  }

  .info {
    --ha-arr-text-size: clamp(0.75rem, min(3.6cqi, 5.8cqh), 1.0625rem);
    --ha-arr-body-size: clamp(0.9375rem, min(4.5cqi, 7.25cqh), 1.3125rem);
    container: ha-arr-info / inline-size;
    position: relative;
    justify-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: calc(var(--ha-arr-gap) * 0.7);
    min-width: 0;
    text-align: center;
  }

  .title,
  .episode-name,
  .overview {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;
    margin: 0;
  }

  .title {
    -webkit-line-clamp: 2;
    font-size: clamp(1.25rem, min(8.125cqi, 11.25cqh), 2.5rem);
    font-weight: 700;
    line-height: 1.15;
  }

  .episode-name {
    -webkit-line-clamp: 1;
    font-size: var(--ha-arr-body-size);
    font-weight: 600;
  }

  .meta {
    --ha-arr-badge-height: 1.75em;
    --ha-arr-badge-gap: 0.35em;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--ha-arr-badge-gap);
    max-height: calc(var(--ha-arr-badge-height) * 2 + var(--ha-arr-badge-gap));
    margin: 0;
    padding: 0;
    overflow: hidden;
    list-style: none;
    color: var(--ha-arr-text-muted);
    font-size: var(--ha-arr-text-size);
  }

  .meta-part {
    --mdc-icon-size: 1.1em;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 0.3em;
    height: var(--ha-arr-badge-height);
    max-width: 100%;
    padding: 0 0.65em 0 0.5em;
    border-radius: 999px;
    background: var(--ha-arr-raised);
    border: 1px solid var(--ha-arr-border);
    white-space: nowrap;
  }

  .meta-part ha-icon {
    flex: none;
  }

  .meta-part span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .footer {
    grid-area: 1 / 1;
    align-self: end;
    position: relative;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.4em;
    height: var(--ha-arr-footer-height);
    padding: 0 var(--ha-arr-gap);
    color: var(--ha-arr-accent);
    font-weight: 600;
    pointer-events: none;
  }

  .jellyfin-logo {
    flex: none;
    width: 1.15em;
    height: 1.15em;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 72'%3E%3ClinearGradient id='g' x1='12' y1='30' x2='72' y2='63' gradientUnits='userSpaceOnUse'%3E%3Cstop stop-color='%23AA5CC3'/%3E%3Cstop offset='1' stop-color='%2300A4DC'/%3E%3C/linearGradient%3E%3Cpath fill='url(%23g)' d='M24.2116 49.1581C22.6599 46.0424 32.8378 27.5879 35.9999 27.5879C39.1666 27.5895 49.3228 46.0764 47.7882 49.1581C46.2536 52.2398 25.7632 52.2738 24.2116 49.1581Z'/%3E%3Cpath fill='url(%23g)' fill-rule='evenodd' d='M0.481861 64.9951C-4.19479 55.6047 26.4765 0 36 0C45.5328 0 76.153 55.713 71.5274 64.9951C66.9018 74.2773 5.15852 74.3856 0.481861 64.9951ZM12.7358 56.847C15.8005 62.9995 56.2536 62.9314 59.2843 56.847C62.3149 50.761 42.2515 14.2605 36.0093 14.2605C29.767 14.2605 9.67118 50.6944 12.7358 56.847Z'/%3E%3C/svg%3E")
      center / contain no-repeat;
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .overview {
    -webkit-line-clamp: 3;
    color: var(--ha-arr-text-muted);
    font-size: var(--ha-arr-body-size);
  }

  .progress {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: var(--ha-arr-track);
    z-index: 2;
  }

  .progress-bar {
    height: 100%;
    background: var(--ha-arr-accent);
    transform: scaleX(0);
    transform-origin: left;
    animation: fill var(--ha-arr-slide-duration) linear forwards;
  }

  .progress-bar.paused {
    animation-play-state: paused;
  }

  .status {
    position: absolute;
    top: 0.5rem;
    left: 0.5rem;
    display: flex;
    align-items: center;
    padding: 0.1em 0.55em;
    border-radius: 999px;
    background: rgba(0, 0, 0, 0.6);
    color: #fff;
    font-size: 0.75rem;
    pointer-events: none;
  }

  .paused-pill {
    box-sizing: border-box;
    width: 0.65em;
    height: 0.75em;
    border-inline: 0.22em solid currentColor;
  }

  .controls {
    position: absolute;
    inset: 0;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    z-index: 1;
    touch-action: pan-y;
  }

  .controls button {
    appearance: none;
    background: none;
    border: 0;
    margin: 0;
    padding: 0;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }

  .controls button:focus-visible {
    outline: 2px solid var(--ha-arr-accent);
    outline-offset: -2px;
  }

  .preload {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    pointer-events: none;
  }

  .notice {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.5em;
    min-height: 100%;
    padding: 1.5em;
    box-sizing: border-box;
    text-align: center;
  }

  .notice-title {
    font-size: 1.1em;
    font-weight: 600;
  }

  .notice-message {
    margin: 0;
    color: var(--ha-arr-text-muted);
  }

  .notice.error .notice-message {
    color: var(--error-color, #db4437);
  }

  @container ha-arr (orientation: landscape) {
    .carousel {
      --ha-arr-poster-column: min(66.667cqh, 40%);
    }

    .slide {
      padding: 0;
    }

    .stage {
      grid-template-columns: var(--ha-arr-poster-column) minmax(0, 1fr);
      grid-template-rows: minmax(0, 1fr);
      align-items: stretch;
      justify-items: start;
      max-width: none;
    }

    .poster-frame {
      width: 100%;
      border-radius: 0;
      box-shadow: none;
    }

    .info {
      box-sizing: border-box;
      align-items: flex-start;
      margin-bottom: var(--ha-arr-footer-height);
      padding: var(--ha-arr-gap) var(--ha-arr-gap) 0 0;
      overflow: hidden;
      text-align: left;
    }

    .meta {
      justify-content: flex-start;
    }

    .overview {
      -webkit-line-clamp: 4;
    }

    .footer {
      padding-inline-start: calc(var(--ha-arr-poster-column) + var(--ha-arr-gap));
    }
  }

  @container ha-arr (orientation: landscape) and (max-height: 14rem) {
    .overview {
      display: none;
    }
  }

  @container ha-arr (orientation: portrait) and (max-height: 24rem) {
    .title {
      -webkit-line-clamp: 1;
    }

    .meta {
      max-height: var(--ha-arr-badge-height);
    }

    .overview {
      display: none;
    }
  }

  @container ha-arr-info (max-width: 20rem) {
    .meta-part.genres {
      display: none;
    }
  }

  @keyframes fill {
    from {
      transform: scaleX(0);
    }
    to {
      transform: scaleX(1);
    }
  }

  @keyframes fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes fade-out {
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .slide.entering {
      animation: none;
    }

    .slide.leaving {
      display: none;
    }

    .progress-bar {
      animation: none;
      transform: scaleX(1);
    }
  }
`,it={de:{available:"Jetzt verfügbar",carousel:"Neu in Jellyfin",empty:"In Jellyfin wurde noch nichts hinzugefügt.",entityMissing:"Den Sensor {entity} gibt es nicht. Prüfe unter Einstellungen, Geräte & Dienste, ob HA Arr eingerichtet ist, und wähle den Sensor im Karteneditor neu aus.",failed:"Die Liste konnte nicht von HA Arr geladen werden. Die Karte versucht es gleich erneut. ({detail})",invalidResponse:"HA Arr hat eine Antwort geschickt, die diese Karte nicht versteht. Lade die Seite neu; hilft das nicht, installiere HA Arr neu, damit Karte und Integration zusammenpassen.",loading:"Wird geladen …",next:"Weiter",noEntity:"Wähle im Karteneditor den HA-Arr-Sensor aus.",notFound:"{entity} ist kein HA-Arr-Sensor. Wähle im Karteneditor den Sensor der HA-Arr-Integration aus.",notLoaded:"Die HA-Arr-Integration läuft nicht. Richte sie unter Einstellungen, Geräte & Dienste ein oder starte Home Assistant nach der Installation neu.",pause:"Anhalten",paused:"Angehalten",previous:"Zurück",resume:"Fortsetzen",runtime:"{minutes} Min.",timeout:"HA Arr hat nicht rechtzeitig geantwortet. Die Karte versucht es gleich erneut."},en:{available:"Now available",carousel:"Recently added to Jellyfin",empty:"Nothing has been added to Jellyfin yet.",entityMissing:"The sensor {entity} does not exist. Check under Settings, Devices & services that HA Arr is set up, then pick its sensor again in the card editor.",failed:"The list could not be loaded from HA Arr. The card tries again shortly. ({detail})",invalidResponse:"HA Arr sent an answer this card does not understand. Reload the page; if that does not help, reinstall HA Arr so that card and integration match.",loading:"Loading …",next:"Next",noEntity:"Pick the HA Arr sensor in the card editor.",notFound:"{entity} is not an HA Arr sensor. Pick the sensor of the HA Arr integration in the card editor.",notLoaded:"The HA Arr integration is not running. Set it up under Settings, Devices & services, or restart Home Assistant after installing it.",pause:"Pause",paused:"Paused",previous:"Previous",resume:"Resume",runtime:"{minutes} min",timeout:"HA Arr did not answer in time. The card tries again shortly."}};function rt(e,t){if(!e)return;const i=e.toLowerCase();if(t.includes(i))return i;const r=i.split("-")[0];return t.includes(r)?r:void 0}class st extends Error{constructor(e){super(e),this.name="InvalidResponseError"}}const nt=["movie","series"],ot=["show_movies","movies_count","show_series","series_count","random_order","hide_watched"];function at(e,t,i,r){return i?e.filter(e=>e.kind===t).slice(0,r):[]}function lt(e){if(!Array.isArray(e))return[];const t=[];for(const i of e){const e=qe(i);void 0!==e&&t.push(e)}return t}function dt(e){return"number"==typeof e?Ie(e,0,1/0)??null:null}function ht(e){return"number"==typeof e?Ie(e,1,1/0)??null:null}function ct(e){if(!Pe(e))return;const t=qe(e.id),i=qe(e.name),r=qe(e.type),s=nt.find(t=>t===e.kind),n=function(e){const t=qe(e);return void 0===t||Number.isNaN(Date.parse(t))?void 0:t}(e.date_added);return t&&i&&r&&s&&n?{id:t,name:i,type:r,kind:s,series_name:qe(e.series_name)??null,season_number:dt(e.season_number),episode_number:dt(e.episode_number),year:ht(e.year),genres:lt(e.genres),runtime_minutes:ht(e.runtime_minutes),official_rating:qe(e.official_rating)??null,overview:qe(e.overview)??null,date_added:n,poster_url:qe(e.poster_url)??null,played:Le(e.played)??!1}:void 0}function ut(e){const t=He(e);if(e instanceof Ce)return{failure:"timeout",detail:t};if(e instanceof st)return{failure:"invalidResponse",detail:t};const i=Pe(e)?e.code:void 0;return"not_found"===i?{failure:"notFound",detail:t}:"unknown_command"===i?{failure:"notLoaded",detail:t}:{failure:"failed",detail:t}}var pt,ft=Object.defineProperty,mt=(e,t,i,r)=>{for(var s,n=void 0,o=e.length-1;o>=0;o--)(s=e[o])&&(n=s(t,i,n)||n);return n&&ft(t,i,n),n};class gt extends ne{constructor(){super(...arguments),this._config={...De},this._items=[],this._shuffled=[],this._status={kind:"idle"},this._index=0,this._leaving=null,this._paused=!1,this._slideKey=0,this._failedPosters=new Set,this._requestId=0,this._retryDelayMs=6e4,this._slideStartedAt=0,this._slideRemainingMs=0,this._onKeyDown=e=>{const t="ArrowLeft"===(i=e.key)?"previous":"ArrowRight"===i?"next":" "===i?"pause":void 0;var i;t&&("pause"===t&&e.target instanceof HTMLButtonElement||(e.preventDefault(),this._perform(t)))},this._onPointerDown=e=>{if(0!==e.button)return;const t=e.target instanceof HTMLElement?e.target:void 0;var i;this._gestureStart={x:e.clientX,y:e.clientY,pointerId:e.pointerId,zone:(i=t?.dataset.zone,Ze.find(e=>e===i))},e.currentTarget?.setPointerCapture?.(e.pointerId)},this._onPointerUp=e=>{const t=this._gestureStart;if(this._gestureStart=void 0,!t||t.pointerId!==e.pointerId)return;const i=function(e,t){const i=t.x-e.x,r=t.y-e.y;return Math.abs(i)>=40&&Math.abs(i)>Math.abs(r)?i<0?"next":"previous":Math.abs(i)<=10&&Math.abs(r)<=10?"tap":"none"}(t,{x:e.clientX,y:e.clientY});this._perform(function(e,t){return"previous"===e||"next"===e?e:"tap"===e?t:void 0}(i,t.zone))},this._onPointerCancel=()=>{this._gestureStart=void 0},this._onZoneClick=(e,t)=>{0===t.detail&&this._perform(e)},this._onPosterError=e=>{this._failedPosters.has(e)||(Re(`The poster of item ${e} could not be loaded; showing its title instead.`),this._failedPosters=new Set([...this._failedPosters,e]))}}static async getConfigElement(){if(!customElements.get(ye))try{!function(e,t){const i=e,r=i?.HaArrCardEditor;if("function"!=typeof r)throw new Error("HA Arr: the editor file was found but is not the editor of this card. Reinstall HA Arr through the Marketplace so that all of its files are replaced together. The card itself is unaffected.");const s=i?.EDITOR_VERSION;s!==_e&&Re(`Editor file is v${s??"unknown"} but the card is v${_e}. Both files come from the same release, so one of them is stale. Hard-refresh the browser, and if that does not help, reinstall HA Arr so that card and editor are replaced together.`),customElements.get(t)||customElements.define(t,r)}(await(import(function(e){const t=new URL("./editor.js",e);return t.search=new URL(e).search,t.href}(import.meta.url))),ye)}catch(e){throw ze(e,"loading the editor file"),new Error(`HA Arr: the card editor could not be loaded because one of its files is missing. Reinstalling HA Arr through the Marketplace restores it. The card itself is unaffected. (${He(e)})`)}return document.createElement(ye)}get hass(){return this._hass}set hass(e){const t=this._hass;this._hass=e,function(e,t,i){const r=""===i?void 0:t?.states[i];return!!r&&e?.states[i]?.state!==r.state}(t,e,this._config.entity)&&this._load(),function(e,t,i){return e&&t?e.locale?.language!==t.locale?.language||""!==i&&Boolean(e.states[i])!==Boolean(t.states[i]):e!==t}(t,e,this._config.entity)&&this.requestUpdate("hass",t)}setConfig(e){if(!Pe(e))throw new Error('HA Arr: the card configuration must be a set of options, for example "entity: sensor.jellyfin_recently_added". Open the card editor to pick the sensor.');const t=this._config,i=this._visibleItems;this._config=function(e){const t=qe(e.language);return{type:qe(e.type)??De.type,entity:qe(e.entity)??"",show_movies:Ke(e,"show_movies",Le(e.show_movies),De.show_movies),movies_count:Ke(e,"movies_count",Ie(e.movies_count,1,30),De.movies_count),show_series:Ke(e,"show_series",Le(e.show_series),De.show_series),series_count:Ke(e,"series_count",Ie(e.series_count,1,30),De.series_count),slide_duration:Ke(e,"slide_duration",je(e.slide_duration,3,600),De.slide_duration),show_overview:Ke(e,"show_overview",Le(e.show_overview),De.show_overview),backdrop:Ke(e,"backdrop",Le(e.backdrop),De.backdrop),accent_color:Ke(e,"accent_color",qe(e.accent_color),De.accent_color),random_order:Ke(e,"random_order",Le(e.random_order),De.random_order),hide_watched:Ke(e,"hide_watched",Le(e.hide_watched),De.hide_watched),interactive:Ke(e,"interactive",Le(e.interactive),De.interactive),...t?{language:t}:{}}}(e),this._config.entity!==t.entity?(this._items=[],this._index=0,this._leaving=null,this._status={kind:"idle"},this._stopSlide(),this._load()):this._config.slide_duration!==t.slide_duration?this._restartSlide():ot.some(e=>this._config[e]!==t[e])&&(this._index=Je(i,this._index,this._visibleItems),this._restartSlide()),this._paused&&!this._config.interactive&&this._togglePause()}getCardSize(){return 8}getGridOptions(){return{...ke}}connectedCallback(){super.connectedCallback(),this._load()}disconnectedCallback(){super.disconnectedCallback(),this._requestId++,clearTimeout(this._loadTimer),clearTimeout(this._crossfadeTimer),this._leaving=null,this._stopSlide()}get _visibleItems(){return function(e,t,i){const r=i.hide_watched?e.filter(e=>!e.played):e,s=new Set([...at(r,"movie",i.show_movies,i.movies_count),...at(r,"series",i.show_series,i.series_count)]);return(i.random_order?t:e).filter(e=>s.has(e))}(this._items,this._shuffled,this._config)}async _load(){const e=this._hass,t=this._config.entity;if(!this.isConnected||!e||""===t||!e.states[t])return;clearTimeout(this._loadTimer);const i=++this._requestId;0===this._items.length&&(this._status={kind:"loading"});try{const r=await async function(e,t){return function(e){if(!Pe(e)||!Array.isArray(e.items))throw new st("the answer of HA Arr holds no list of items");const t=[];for(const i of e.items){const e=ct(i);e&&t.push(e)}const i=e.items.length-t.length;return i>0&&Re(`Skipped ${i} of ${e.items.length} items from HA Arr that lack a usable id, name, type, kind or date_added.`),t}(await async function(e,t,i){let r;const s=new Promise((e,t)=>{r=setTimeout(()=>t(new Ce(i)),3e4)});try{return await Promise.race([e,s])}finally{clearTimeout(r)}}(e.callWS({type:"ha_arr/items",entity_id:t}),0,"HA Arr did not answer within 30 seconds"))}(e,t);if(i!==this._requestId)return;this._applyItems(r),this._status={kind:"ready"},this._retryDelayMs=6e4,this._loadTimer=setTimeout(()=>{this._load()},xe)}catch(e){if(i!==this._requestId)return;ze(e,`loading the items of ${t}`),this._status={kind:"error",...ut(e)},this._loadTimer=setTimeout(()=>{this._load()},this._retryDelayMs),this._retryDelayMs=Math.min(2*this._retryDelayMs,xe)}}_applyItems(e){const t=this._visibleItems;this._items=e,this._shuffled=function(e){const t=[...e];for(let e=t.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1));[t[e],t[i]]=[t[i],t[e]]}return t}(e);const i=this._visibleItems,r=Je(t,this._index,i);if(t[this._index]?.id!==i[r]?.id)return this._index=r,this._slideKey++,void this._restartSlide();this._index=r,void 0===this._slideTimer&&this._restartSlide()}_restartSlide(){this._startSlide(1e3*this._config.slide_duration)}_startSlide(e){this._stopSlide(),this._paused||this._visibleItems.length<2||!this.isConnected||(this._slideStartedAt=Date.now(),this._slideRemainingMs=e,this._slideTimer=setTimeout(()=>this._go(1),e))}_stopSlide(){clearTimeout(this._slideTimer),this._slideTimer=void 0}_go(e){const t=this._visibleItems;t.length<2||(clearTimeout(this._crossfadeTimer),this._leaving=t[this._index]??null,this._index=function(e,t,i){return i<=0?0:((e+t)%i+i)%i}(this._index,e,t.length),this._slideKey++,this._crossfadeTimer=setTimeout(()=>{this._leaving=null},640),this._restartSlide())}_togglePause(){if(this._paused)return this._paused=!1,void this._startSlide(this._slideRemainingMs);var e,t,i;this._slideRemainingMs=(e=this._slideRemainingMs,t=this._slideStartedAt,i=Date.now(),Math.max(0,e-(i-t))),this._paused=!0,this._stopSlide()}_perform(e){"previous"===e?this._go(-1):"next"===e?this._go(1):"pause"===e&&this._togglePause()}_renderContent(e){const t=this._config.entity;if(""===t)return et(e.noEntity);if(this._hass&&!this._hass.states[t])return et(Te(e.entityMissing,{entity:t}),!0);const i=this._visibleItems;return i.length>0?function(e,t){const i=e.items[e.index],r=e.items.length>1;return L`<div
    class="carousel"
    role="region"
    aria-roledescription="carousel"
    aria-label=${e.translations.carousel}
    tabindex=${e.interactive?"0":K}
    @keydown=${e.interactive?t.onKeyDown:K}
  >
    <div class="slides" aria-live=${e.paused||!r?"polite":"off"}>
      ${e.leaving&&e.leaving!==i?Fe(`leaving-${e.slideKey}`,Qe(e.leaving,e,!0,t.onPosterError)):K}
      ${Fe(`current-${e.slideKey}`,Qe(i,e,!1,t.onPosterError))}
    </div>
    <div class="footer">
      <span class="jellyfin-logo" aria-hidden="true"></span>
      <span>${e.translations.available}</span>
    </div>
    ${r?L`${function(e){return L`<div class="progress" aria-hidden="true">
    ${Fe(e.slideKey,L`<div class="progress-bar ${e.paused?"paused":""}"></div>`)}
  </div>`}(e)}${e.interactive?function(e,t){const i=e.translations,r=(e,i)=>L`<button
      type="button"
      data-zone=${e}
      aria-label=${i}
      @click=${i=>t.onZoneClick(e,i)}
    ></button>`;return L`<div
    class="controls"
    @pointerdown=${t.onPointerDown}
    @pointerup=${t.onPointerUp}
    @pointercancel=${t.onPointerCancel}
  >
    ${r("previous",i.previous)} ${r("pause",e.paused?i.resume:i.pause)}
    ${r("next",i.next)}
  </div>`}(e,t):K}${function(e){const t=e.items[(e.index+1)%e.items.length];return t&&t!==e.items[e.index]&&null!==t.poster_url?L`<img class="preload" src=${t.poster_url} alt="" aria-hidden="true" />`:K}(e)}`:K}
  </div>`}({items:i,index:Math.min(this._index,i.length-1),leaving:this._leaving,slideKey:this._slideKey,paused:this._paused,showOverview:this._config.show_overview,backdrop:this._config.backdrop,interactive:this._config.interactive,failedPosters:this._failedPosters,translations:e},{onPosterError:this._onPosterError,onKeyDown:this._onKeyDown,onPointerDown:this._onPointerDown,onPointerUp:this._onPointerUp,onPointerCancel:this._onPointerCancel,onZoneClick:this._onZoneClick}):"error"===this._status.kind?et(Te(e[this._status.failure],{entity:t,detail:this._status.detail}),!0):"ready"===this._status.kind?et(e.empty):et(e.loading)}render(){const e=function(e){return it[e]??it.en}(function(e,t,i=Object.keys(it)){return rt(e,i)??rt(t?.language,i)??"en"}(this._config.language,this._hass?.locale));return L`<ha-card
      class=${pe({backdrop:this._config.backdrop})}
      style=${ge((t=this._config,{"--ha-arr-slide-duration":`${t.slide_duration}s`,"--ha-arr-crossfade":"320ms","--ha-arr-accent":Se.includes(t.accent_color)?`var(--${t.accent_color}-color)`:t.accent_color}))}
    >
      ${this._renderContent(e)}
    </ha-card>`;var t}}gt.styles=tt,gt.getStubConfig=function(e){return{entity:We(e)??""}},mt([de({reflect:!0})],gt.prototype,"layout"),mt([he()],gt.prototype,"_config"),mt([he()],gt.prototype,"_items"),mt([he()],gt.prototype,"_shuffled"),mt([he()],gt.prototype,"_status"),mt([he()],gt.prototype,"_index"),mt([he()],gt.prototype,"_leaving"),mt([he()],gt.prototype,"_paused"),mt([he()],gt.prototype,"_slideKey"),mt([he()],gt.prototype,"_failedPosters"),customElements.get(ve)||(customElements.define(ve,gt),pt=_e,Me||(console.groupCollapsed(`%c${Ae}%cv${pt} `,Oe.title,Oe.version),console.log(`%c Description: %c ${$e} `,"font-weight: bold","font-weight: normal"),console.log(`%c GitHub: %c ${we} `,"font-weight: bold","font-weight: normal"),console.groupEnd(),Me=!0)),window.customCards=window.customCards||[],window.customCards.some(e=>e.type===ve)||window.customCards.push({type:ve,name:be,preview:!0,description:$e,documentationURL:we,getEntitySuggestion:function(e,t){return"string"==typeof t&&Be(e?.entities?.[t])?{config:{type:De.type,entity:t}}:null}});export{gt as HaArrCard};
