const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),r=new WeakMap;let s=class{constructor(t,e,r){if(this._$cssResult$=!0,r!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=r.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&r.set(i,t))}return t}toString(){return this.cssText}};const n=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new s("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:o,defineProperty:a,getOwnPropertyDescriptor:l,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:c}=Object,u=globalThis,p=u.trustedTypes,f=p?p.emptyScript:"",m=u.reactiveElementPolyfillSupport,g=(t,e)=>t,_={toAttribute(t,e){switch(e){case Boolean:t=t?f:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},y=(t,e)=>!o(t,e),v={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=v){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(t,i,e);void 0!==r&&a(this.prototype,t,r)}}static getPropertyDescriptor(t,e,i){const{get:r,set:s}=l(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:r,set(e){const n=r?.call(this);s?.call(this,e),this.requestUpdate(t,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??v}static _$Ei(){if(this.hasOwnProperty(g("elementProperties")))return;const t=c(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(g("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(g("properties"))){const t=this.properties,e=[...d(t),...h(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(n(t))}else void 0!==t&&e.push(n(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,r)=>{if(e)i.adoptedStyleSheets=r.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of r){const r=document.createElement("style"),s=t.litNonce;void 0!==s&&r.setAttribute("nonce",s),r.textContent=e.cssText,i.appendChild(r)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,i);if(void 0!==r&&!0===i.reflect){const s=(void 0!==i.converter?.toAttribute?i.converter:_).toAttribute(e,i.type);this._$Em=t,null==s?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(t,e){const i=this.constructor,r=i._$Eh.get(t);if(void 0!==r&&this._$Em!==r){const t=i.getPropertyOptions(r),s="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:_;this._$Em=r;const n=s.fromAttribute(e,t.type);this[r]=n??this._$Ej?.get(r)??n,this._$Em=null}}requestUpdate(t,e,i,r=!1,s){if(void 0!==t){const n=this.constructor;if(!1===r&&(s=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??y)(s,e)||i.useDefault&&i.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:r,wrapped:s},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),!0!==s||void 0!==n)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===r&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,r=this[e];!0!==t||this._$AL.has(e)||void 0===r||this.C(e,void 0,i,r)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[g("elementProperties")]=new Map,$[g("finalized")]=new Map,m?.({ReactiveElement:$}),(u.reactiveElementVersions??=[]).push("2.1.2");const b=globalThis,w=t=>t,A=b.trustedTypes,x=A?A.createPolicy("lit-html",{createHTML:t=>t}):void 0,E="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,k="?"+S,C=`<${k}>`,P=document,T=()=>P.createComment(""),M=t=>null===t||"object"!=typeof t&&"function"!=typeof t,H=Array.isArray,U="[ \t\n\f\r]",D=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,O=/-->/g,z=/>/g,R=RegExp(`>|${U}(?:([^\\s"'>=/]+)(${U}*=${U}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),N=/'/g,I=/"/g,j=/^(?:script|style|textarea|title)$/i,L=(t,...e)=>({_$litType$:1,strings:t,values:e}),K=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),B=new WeakMap,W=P.createTreeWalker(P,129);function F(t,e){if(!H(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==x?x.createHTML(e):e}const J=(t,e)=>{const i=t.length-1,r=[];let s,n=2===e?"<svg>":3===e?"<math>":"",o=D;for(let e=0;e<i;e++){const i=t[e];let a,l,d=-1,h=0;for(;h<i.length&&(o.lastIndex=h,l=o.exec(i),null!==l);)h=o.lastIndex,o===D?"!--"===l[1]?o=O:void 0!==l[1]?o=z:void 0!==l[2]?(j.test(l[2])&&(s=RegExp("</"+l[2],"g")),o=R):void 0!==l[3]&&(o=R):o===R?">"===l[0]?(o=s??D,d=-1):void 0===l[1]?d=-2:(d=o.lastIndex-l[2].length,a=l[1],o=void 0===l[3]?R:'"'===l[3]?I:N):o===I||o===N?o=R:o===O||o===z?o=D:(o=R,s=void 0);const c=o===R&&t[e+1].startsWith("/>")?" ":"";n+=o===D?i+C:d>=0?(r.push(a),i.slice(0,d)+E+i.slice(d)+S+c):i+S+(-2===d?e:c)}return[F(t,n+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),r]};class Z{constructor({strings:t,_$litType$:e},i){let r;this.parts=[];let s=0,n=0;const o=t.length-1,a=this.parts,[l,d]=J(t,e);if(this.el=Z.createElement(l,i),W.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(r=W.nextNode())&&a.length<o;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(E)){const e=d[n++],i=r.getAttribute(t).split(S),o=/([.?@])?(.*)/.exec(e);a.push({type:1,index:s,name:o[2],strings:i,ctor:"."===o[1]?Q:"?"===o[1]?tt:"@"===o[1]?et:X}),r.removeAttribute(t)}else t.startsWith(S)&&(a.push({type:6,index:s}),r.removeAttribute(t));if(j.test(r.tagName)){const t=r.textContent.split(S),e=t.length-1;if(e>0){r.textContent=A?A.emptyScript:"";for(let i=0;i<e;i++)r.append(t[i],T()),W.nextNode(),a.push({type:2,index:++s});r.append(t[e],T())}}}else if(8===r.nodeType)if(r.data===k)a.push({type:2,index:s});else{let t=-1;for(;-1!==(t=r.data.indexOf(S,t+1));)a.push({type:7,index:s}),t+=S.length-1}s++}}static createElement(t,e){const i=P.createElement("template");return i.innerHTML=t,i}}function V(t,e,i=t,r){if(e===K)return e;let s=void 0!==r?i._$Co?.[r]:i._$Cl;const n=M(e)?void 0:e._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),void 0===n?s=void 0:(s=new n(t),s._$AT(t,i,r)),void 0!==r?(i._$Co??=[])[r]=s:i._$Cl=s),void 0!==s&&(e=V(t,s._$AS(t,e.values),s,r)),e}class Y{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,r=(t?.creationScope??P).importNode(e,!0);W.currentNode=r;let s=W.nextNode(),n=0,o=0,a=i[0];for(;void 0!==a;){if(n===a.index){let e;2===a.type?e=new G(s,s.nextSibling,this,t):1===a.type?e=new a.ctor(s,a.name,a.strings,this,t):6===a.type&&(e=new it(s,this,t)),this._$AV.push(e),a=i[++o]}n!==a?.index&&(s=W.nextNode(),n++)}return W.currentNode=P,r}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class G{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,r){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=V(this,t,e),M(t)?t===q||null==t||""===t?(this._$AH!==q&&this._$AR(),this._$AH=q):t!==this._$AH&&t!==K&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>H(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==q&&M(this._$AH)?this._$AA.nextSibling.data=t:this.T(P.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,r="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Z.createElement(F(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(e);else{const t=new Y(r,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=B.get(t.strings);return void 0===e&&B.set(t.strings,e=new Z(t)),e}k(t){H(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,r=0;for(const s of t)r===e.length?e.push(i=new G(this.O(T()),this.O(T()),this,this.options)):i=e[r],i._$AI(s),r++;r<e.length&&(this._$AR(i&&i._$AB.nextSibling,r),e.length=r)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=w(t).nextSibling;w(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class X{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,r,s){this.type=1,this._$AH=q,this._$AN=void 0,this.element=t,this.name=e,this._$AM=r,this.options=s,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=q}_$AI(t,e=this,i,r){const s=this.strings;let n=!1;if(void 0===s)t=V(this,t,e,0),n=!M(t)||t!==this._$AH&&t!==K,n&&(this._$AH=t);else{const r=t;let o,a;for(t=s[0],o=0;o<s.length-1;o++)a=V(this,r[i+o],e,o),a===K&&(a=this._$AH[o]),n||=!M(a)||a!==this._$AH[o],a===q?t=q:t!==q&&(t+=(a??"")+s[o+1]),this._$AH[o]=a}n&&!r&&this.j(t)}j(t){t===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class Q extends X{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===q?void 0:t}}class tt extends X{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==q)}}class et extends X{constructor(t,e,i,r,s){super(t,e,i,r,s),this.type=5}_$AI(t,e=this){if((t=V(this,t,e,0)??q)===K)return;const i=this._$AH,r=t===q&&i!==q||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,s=t!==q&&(i===q||r);r&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class it{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){V(this,t)}}const rt=b.litHtmlPolyfillSupport;rt?.(Z,G),(b.litHtmlVersions??=[]).push("3.3.3");const st=globalThis;let nt=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const r=i?.renderBefore??e;let s=r._$litPart$;if(void 0===s){const t=i?.renderBefore??null;r._$litPart$=s=new G(e.insertBefore(T(),t),t,void 0,i??{})}return s._$AI(t),s})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return K}};nt._$litElement$=!0,nt.finalized=!0,st.litElementHydrateSupport?.({LitElement:nt});const ot=st.litElementPolyfillSupport;ot?.({LitElement:nt}),(st.litElementVersions??=[]).push("4.2.2");const at={attribute:!0,type:String,converter:_,reflect:!1,hasChanged:y},lt=(t=at,e,i)=>{const{kind:r,metadata:s}=i;let n=globalThis.litPropertyMetadata.get(s);if(void 0===n&&globalThis.litPropertyMetadata.set(s,n=new Map),"setter"===r&&((t=Object.create(t)).wrapped=!0),n.set(i.name,t),"accessor"===r){const{name:r}=i;return{set(i){const s=e.get.call(this);e.set.call(this,i),this.requestUpdate(r,s,t,!0,i)},init(e){return void 0!==e&&this.C(r,void 0,t,e),e}}}if("setter"===r){const{name:r}=i;return function(i){const s=this[r];e.call(this,i),this.requestUpdate(r,s,t,!0,i)}}throw Error("Unsupported decorator location: "+r)};function dt(t){return(e,i)=>"object"==typeof i?lt(t,e,i):((t,e,i)=>{const r=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),r?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function ht(t){return dt({...t,state:!0,attribute:!1})}const ct=t=>(...e)=>({_$litDirective$:t,values:e});let ut=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};const pt=ct(class extends ut{constructor(t){if(super(t),1!==t.type||"class"!==t.name||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(void 0===this.st){this.st=new Set,void 0!==t.strings&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(t=>""!==t)));for(const t in e)e[t]&&!this.nt?.has(t)&&this.st.add(t);return this.render(e)}const i=t.element.classList;for(const t of this.st)t in e||(i.remove(t),this.st.delete(t));for(const t in e){const r=!!e[t];r===this.st.has(t)||this.nt?.has(t)||(r?(i.add(t),this.st.add(t)):(i.remove(t),this.st.delete(t)))}return K}}),ft="important",mt=" !"+ft,gt=ct(class extends ut{constructor(t){if(super(t),1!==t.type||"style"!==t.name||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,i)=>{const r=t[i];return null==r?e:e+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${r};`},"")}update(t,[e]){const{style:i}=t.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(e)),this.render(e);for(const t of this.ft)null==e[t]&&(this.ft.delete(t),t.includes("-")?i.removeProperty(t):i[t]=null);for(const t in e){const r=e[t];if(null!=r){this.ft.add(t);const e="string"==typeof r&&r.endsWith(mt);t.includes("-")||e?i.setProperty(t,e?r.slice(0,-11):r,e?ft:""):i[t]=r}}return K}}),_t="0.1.0",yt="ha-arr-card",vt="ha-arr-card-editor",$t="HA Arr",bt="A poster carousel of what was recently added to Jellyfin.",wt="https://github.com/lorenzlars/ha-arr",At="HA Arr",xt=9e5,Et=["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","primary-text","secondary-text","disabled"],St={columns:12,rows:6,min_columns:6,min_rows:4};class kt extends Error{constructor(t){super(t),this.name="TimeoutError"}}function Ct(t){return null!==t&&"object"==typeof t&&!Array.isArray(t)}function Pt(t,e){return t.replace(/\{(\w+)\}/g,(t,i)=>i in e?String(e[i]):t)}function Tt(t){return t instanceof Error||Ct(t)&&"string"==typeof t.message?t.message:String(t)}let Mt=!1;function Ht(){const t=globalThis,e=t.haArrLogLevel;return"number"==typeof e&&Number.isInteger(e)&&e>=0&&e<=3?e:!0===t.haArrDebug?3:0}const Ut={title:["background: #424242","color: white","display: inline-block","line-height: 20px","text-align: center","border-radius: 20px 0 0 20px","font-size: 12px","font-weight: bold","padding: 4px 8px 4px 12px","margin: 5px 0"].join(";"),version:["background: #aa5cc3","color: white","display: inline-block","line-height: 20px","text-align: center","border-radius: 0 20px 20px 0","font-size: 12px","font-weight: bold","padding: 4px 12px 4px 8px","margin: 5px 0"].join(";"),error:["color: #f44336","font-weight: bold"].join(";"),warn:["color: #ff9800","font-weight: bold"].join(";")};function Dt(t,e,...i){if(Ht()<0)return;const r=e?` during ${e}`:"";if(t instanceof Error){const[e,s]=zt(`Error${r}: ${t.message||"Unknown error"}`,Ut.error);return console.error(e,s,...i),void(t.stack&&console.error(t.stack))}if("string"==typeof t){const[e,s]=zt(`${t}${r}`,Ut.error);return void console.error(e,s,...i)}const[s,n]=zt(`Error${r}:`,Ut.error);console.error(s,n,t,...i)}function Ot(t,...e){!function(t,e,i,r,...s){if(Ht()<t)return;const[n,o]=zt(e,i);r(n,o,...s)}(1,t,Ut.warn,console.warn,...e)}function zt(t,e){return[`%c[${At}] ${t}`,e]}const Rt={type:`custom:${yt}`,entity:"",max_items:10,slide_duration:12,show_overview:!0,backdrop:!1,accent_color:"primary",random_order:!1};function Nt(t,e,i){const r="number"==typeof t?t:"string"==typeof t&&""!==t.trim()?Number(t):Number.NaN;if(!(!Number.isFinite(r)||r<e||r>i))return r}function It(t,e,i){const r=Nt(t,e,i);return void 0!==r&&Number.isInteger(r)?r:void 0}function jt(t){return"boolean"==typeof t?t:void 0}function Lt(t){if("string"!=typeof t)return;const e=t.trim();return""===e?void 0:e}function Kt(t,e,i,r){return void 0!==i?i:(void 0!==t[e]&&Ot(`Ignoring ${e}: ${JSON.stringify(t[e])} is not a valid value, using ${JSON.stringify(r)} instead.`),r)}function qt(t){return"ha_arr"===t?.platform&&"sensor"===t.entity_id.split(".")[0]}function Bt(t){const e=Ct(t)&&Ct(t.entities)?t.entities:{},i=Object.keys(e).map(t=>e[t]);for(const t of i)if(Ct(t)&&"string"==typeof t.entity_id){const e=t;if(qt(e))return e.entity_id}}const Wt=["previous","pause","next"];function Ft(t,e,i){const r=t[e]?.id;if(void 0===r)return 0;const s=i.findIndex(t=>t.id===r);return-1===s?0:s}const Jt={},Zt=ct(class extends ut{constructor(){super(...arguments),this.key=q}render(t,e){return this.key=t,e}update(t,[e,i]){return e!==this.key&&(((t,e=Jt)=>{t._$AH=e})(t),this.key=e),i}});function Vt(t){return String(t).padStart(2,"0")}function Yt(t){return"Episode"===t.type&&null!==t.series_name}function Gt(t){if(null!==t.episode_number)return null===t.season_number?`E${Vt(t.episode_number)}`:`S${Vt(t.season_number)}E${Vt(t.episode_number)}`}function Xt(t,e,i,r){const s=function(t){return Yt(t)&&null!==t.series_name?t.series_name:t.name}(t),n=function(t,e){const i=Yt(t)?[["episode",Gt(t)],["episode-name",t.name]]:[],r=t.genres.slice(0,3).join(", ");return[...i,["year",null===t.year?void 0:String(t.year)],["genres",r],["runtime",null===t.runtime_minutes?void 0:Pt(e.runtime,{minutes:t.runtime_minutes})],["rating",t.official_rating??void 0]].flatMap(([t,e])=>e?[{kind:t,text:e}]:[])}(t,e.translations),o=e.failedPosters.has(t.id),a=e.backdrop&&null!==t.poster_url&&!o;return L`<div class="slide ${i?"leaving":"entering"}" aria-hidden=${i}>
    ${a?L`<img class="backdrop-image" src=${t.poster_url} alt="" aria-hidden="true" />`:q}
    <div class="stage">
      <div class="poster-frame">
        ${function(t,e,i,r){return null===t.poster_url||i?L`<div class="poster placeholder"><span>${e}</span></div>`:L`<img
    class="poster"
    src=${t.poster_url}
    alt=${e}
    @error=${()=>r(t.id)}
  />`}(t,s,o,r)}
        ${i||e.items.length<2?q:function(t){return L`<div class="status">
    ${t.paused?L`<span class="paused-pill"
            ><span class="visually-hidden">${t.translations.paused}</span></span
          >`:q}
    <span class="counter">${t.index+1} / ${t.items.length}</span>
  </div>`}(e)}
      </div>
      <div class="info">
        <h2 class="title">${s}</h2>
        ${n.length>0?L`<p class="meta">
                ${n.map((t,e)=>L`${e>0?L`<span class="meta-separator">${" · "}</span>`:""}<span class="meta-part ${t.kind}">${t.text}</span>`)}
              </p>`:q}
        <p class="added">
          <span class="jellyfin-logo" aria-hidden="true"></span>
          <span class="visually-hidden">${e.translations.added}</span>
          <span
            >${function(t,e,i,r){const s=new Date(t),n=function(t,e){const i=new Date(t.getFullYear(),t.getMonth(),t.getDate()),r=new Date(e.getFullYear(),e.getMonth(),e.getDate());return Math.round((r.getTime()-i.getTime())/864e5)}(s,e);return n<=0?r.today:1===n?r.yesterday:function(t,e,i){const r=t.getFullYear()!==e.getFullYear();return"de"===i?`${new Intl.DateTimeFormat("de",{weekday:"short"}).format(t).replace(/\.$/,"")} ${Vt(t.getDate())}.${Vt(t.getMonth()+1)}.${r?t.getFullYear():""}`:new Intl.DateTimeFormat(i,{weekday:"short",month:"short",day:"numeric",...r?{year:"numeric"}:{}}).format(t)}(s,e,i)}(t.date_added,e.now,e.language,e.translations)}</span
          >
        </p>
        ${e.showOverview&&null!==t.overview?L`<p class="overview">${t.overview}</p>`:q}
      </div>
    </div>
  </div>`}function Qt(t,e=!1){return L`<div class="notice ${e?"error":""}" role=${e?"alert":"status"}>
    <span class="notice-title">${$t}</span>
    <p class="notice-message">${t}</p>
  </div>`}const te=((t,...e)=>{const r=1===t.length?t[0]:e.reduce((e,i,r)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[r+1],t[0]);return new s(r,t,i)})`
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
    position: absolute;
    inset: 0;
    display: grid;
    outline: none;
  }

  .carousel:focus-visible {
    box-shadow: inset 0 0 0 2px var(--ha-arr-accent);
  }

  .slides {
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
    padding: var(--ha-arr-gap);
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
    container: ha-arr-info / inline-size;
    position: relative;
    justify-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: calc(var(--ha-arr-gap) * 0.45);
    min-width: 0;
    text-align: center;
  }

  .title,
  .meta,
  .overview {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;
    margin: 0;
  }

  .title {
    -webkit-line-clamp: 2;
    font-size: clamp(1rem, min(6.5cqi, 9cqh), 2rem);
    font-weight: 700;
    line-height: 1.15;
  }

  .meta {
    -webkit-line-clamp: 2;
    color: var(--ha-arr-text-muted);
    font-size: var(--ha-arr-text-size);
  }

  .meta-part {
    display: inline-block;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    vertical-align: bottom;
    white-space: nowrap;
  }

  .added {
    display: flex;
    align-items: center;
    gap: 0.4em;
    margin: 0;
    padding: 0.15em 0.6em 0.15em 0.45em;
    border-radius: 999px;
    background: var(--ha-arr-raised);
    border: 1px solid var(--ha-arr-border);
    color: var(--ha-arr-accent);
    font-size: var(--ha-arr-text-size);
    font-variant-numeric: tabular-nums;
    font-weight: 600;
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
    font-size: var(--ha-arr-text-size);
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
    gap: 0.5em;
    padding: 0.1em 0.55em;
    border-radius: 999px;
    background: rgba(0, 0, 0, 0.6);
    color: #fff;
    font-size: 0.75rem;
    white-space: nowrap;
    pointer-events: none;
  }

  .counter {
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.04em;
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
    .slide {
      padding: 0;
    }

    .stage {
      grid-template-columns: min(66.667cqh, 40%) minmax(0, 1fr);
      grid-template-rows: minmax(0, 1fr);
      align-items: center;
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
      padding: var(--ha-arr-gap) var(--ha-arr-gap) var(--ha-arr-gap) 0;
      text-align: left;
    }

    .overview {
      -webkit-line-clamp: 4;
    }
  }

  @container ha-arr (orientation: landscape) and (max-height: 14rem) {
    .overview {
      display: none;
    }
  }

  @container ha-arr (orientation: portrait) and (max-height: 20rem) {
    .title,
    .meta {
      -webkit-line-clamp: 1;
    }

    .overview {
      display: none;
    }
  }

  @container ha-arr-info (max-width: 20rem) {
    .meta-part.genres,
    .meta-separator:has(+ .genres),
    .genres:first-child + .meta-separator {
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
`,ee={de:{added:"In Jellyfin hinzugefügt",carousel:"Neu in Jellyfin",empty:"In Jellyfin wurde noch nichts hinzugefügt.",entityMissing:"Den Sensor {entity} gibt es nicht. Prüfe unter Einstellungen, Geräte & Dienste, ob HA Arr eingerichtet ist, und wähle den Sensor im Karteneditor neu aus.",failed:"Die Liste konnte nicht von HA Arr geladen werden. Die Karte versucht es gleich erneut. ({detail})",invalidResponse:"HA Arr hat eine Antwort geschickt, die diese Karte nicht versteht. Lade die Seite neu; hilft das nicht, installiere HA Arr neu, damit Karte und Integration zusammenpassen.",loading:"Wird geladen …",next:"Weiter",noEntity:"Wähle im Karteneditor den HA-Arr-Sensor aus.",notFound:"{entity} ist kein HA-Arr-Sensor. Wähle im Karteneditor den Sensor der HA-Arr-Integration aus.",notLoaded:"Die HA-Arr-Integration läuft nicht. Richte sie unter Einstellungen, Geräte & Dienste ein oder starte Home Assistant nach der Installation neu.",pause:"Anhalten",paused:"Angehalten",previous:"Zurück",resume:"Fortsetzen",runtime:"{minutes} Min.",timeout:"HA Arr hat nicht rechtzeitig geantwortet. Die Karte versucht es gleich erneut.",today:"Heute",yesterday:"Gestern"},en:{added:"Added to Jellyfin",carousel:"Recently added to Jellyfin",empty:"Nothing has been added to Jellyfin yet.",entityMissing:"The sensor {entity} does not exist. Check under Settings, Devices & services that HA Arr is set up, then pick its sensor again in the card editor.",failed:"The list could not be loaded from HA Arr. The card tries again shortly. ({detail})",invalidResponse:"HA Arr sent an answer this card does not understand. Reload the page; if that does not help, reinstall HA Arr so that card and integration match.",loading:"Loading …",next:"Next",noEntity:"Pick the HA Arr sensor in the card editor.",notFound:"{entity} is not an HA Arr sensor. Pick the sensor of the HA Arr integration in the card editor.",notLoaded:"The HA Arr integration is not running. Set it up under Settings, Devices & services, or restart Home Assistant after installing it.",pause:"Pause",paused:"Paused",previous:"Previous",resume:"Resume",runtime:"{minutes} min",timeout:"HA Arr did not answer in time. The card tries again shortly.",today:"Today",yesterday:"Yesterday"}};function ie(t,e){if(!t)return;const i=t.toLowerCase();if(e.includes(i))return i;const r=i.split("-")[0];return e.includes(r)?r:void 0}class re extends Error{constructor(t){super(t),this.name="InvalidResponseError"}}function se(t){if(!Array.isArray(t))return[];const e=[];for(const i of t){const t=Lt(i);void 0!==t&&e.push(t)}return e}function ne(t){return"number"==typeof t?It(t,0,1/0)??null:null}function oe(t){return"number"==typeof t?It(t,1,1/0)??null:null}function ae(t){if(!Ct(t))return;const e=Lt(t.id),i=Lt(t.name),r=Lt(t.type),s=function(t){const e=Lt(t);return void 0===e||Number.isNaN(Date.parse(e))?void 0:e}(t.date_added);return e&&i&&r&&s?{id:e,name:i,type:r,series_name:Lt(t.series_name)??null,season_number:ne(t.season_number),episode_number:ne(t.episode_number),year:oe(t.year),genres:se(t.genres),runtime_minutes:oe(t.runtime_minutes),official_rating:Lt(t.official_rating)??null,overview:Lt(t.overview)??null,date_added:s,poster_url:Lt(t.poster_url)??null}:void 0}function le(t){const e=Tt(t);if(t instanceof kt)return{failure:"timeout",detail:e};if(t instanceof re)return{failure:"invalidResponse",detail:e};const i=Ct(t)?t.code:void 0;return"not_found"===i?{failure:"notFound",detail:e}:"unknown_command"===i?{failure:"notLoaded",detail:e}:{failure:"failed",detail:e}}var de,he=Object.defineProperty,ce=(t,e,i,r)=>{for(var s,n=void 0,o=t.length-1;o>=0;o--)(s=t[o])&&(n=s(e,i,n)||n);return n&&he(e,i,n),n};class ue extends nt{constructor(){super(...arguments),this._config={...Rt},this._items=[],this._shuffled=[],this._status={kind:"idle"},this._index=0,this._leaving=null,this._paused=!1,this._slideKey=0,this._failedPosters=new Set,this._requestId=0,this._retryDelayMs=6e4,this._slideStartedAt=0,this._slideRemainingMs=0,this._onKeyDown=t=>{const e="ArrowLeft"===(i=t.key)?"previous":"ArrowRight"===i?"next":" "===i?"pause":void 0;var i;e&&("pause"===e&&t.target instanceof HTMLButtonElement||(t.preventDefault(),this._perform(e)))},this._onPointerDown=t=>{if(0!==t.button)return;const e=t.target instanceof HTMLElement?t.target:void 0;var i;this._gestureStart={x:t.clientX,y:t.clientY,pointerId:t.pointerId,zone:(i=e?.dataset.zone,Wt.find(t=>t===i))},t.currentTarget?.setPointerCapture?.(t.pointerId)},this._onPointerUp=t=>{const e=this._gestureStart;if(this._gestureStart=void 0,!e||e.pointerId!==t.pointerId)return;const i=function(t,e){const i=e.x-t.x,r=e.y-t.y;return Math.abs(i)>=40&&Math.abs(i)>Math.abs(r)?i<0?"next":"previous":Math.abs(i)<=10&&Math.abs(r)<=10?"tap":"none"}(e,{x:t.clientX,y:t.clientY});this._perform(function(t,e){return"previous"===t||"next"===t?t:"tap"===t?e:void 0}(i,e.zone))},this._onPointerCancel=()=>{this._gestureStart=void 0},this._onZoneClick=(t,e)=>{0===e.detail&&this._perform(t)},this._onPosterError=t=>{this._failedPosters.has(t)||(Ot(`The poster of item ${t} could not be loaded; showing its title instead.`),this._failedPosters=new Set([...this._failedPosters,t]))}}static async getConfigElement(){if(!customElements.get(vt))try{!function(t,e){const i=t,r=i?.HaArrCardEditor;if("function"!=typeof r)throw new Error("HA Arr: the editor file was found but is not the editor of this card. Reinstall HA Arr through the Marketplace so that all of its files are replaced together. The card itself is unaffected.");const s=i?.EDITOR_VERSION;s!==_t&&Ot(`Editor file is v${s??"unknown"} but the card is v${_t}. Both files come from the same release, so one of them is stale. Hard-refresh the browser, and if that does not help, reinstall HA Arr so that card and editor are replaced together.`),customElements.get(e)||customElements.define(e,r)}(await(import(function(t){const e=new URL("./editor.js",t);return e.search=new URL(t).search,e.href}(import.meta.url))),vt)}catch(t){throw Dt(t,"loading the editor file"),new Error(`HA Arr: the card editor could not be loaded because one of its files is missing. Reinstalling HA Arr through the Marketplace restores it. The card itself is unaffected. (${Tt(t)})`)}return document.createElement(vt)}get hass(){return this._hass}set hass(t){const e=this._hass;this._hass=t,function(t,e,i){const r=""===i?void 0:e?.states[i];return!!r&&t?.states[i]?.state!==r.state}(e,t,this._config.entity)&&this._load(),function(t,e,i){return t&&e?t.locale?.language!==e.locale?.language||""!==i&&Boolean(t.states[i])!==Boolean(e.states[i]):t!==e}(e,t,this._config.entity)&&this.requestUpdate("hass",e)}setConfig(t){if(!Ct(t))throw new Error('HA Arr: the card configuration must be a set of options, for example "entity: sensor.jellyfin_recently_added". Open the card editor to pick the sensor.');const e=this._config,i=this._visibleItems;this._config=function(t){const e=Lt(t.language);return{type:Lt(t.type)??Rt.type,entity:Lt(t.entity)??"",max_items:Kt(t,"max_items",It(t.max_items,1,30),Rt.max_items),slide_duration:Kt(t,"slide_duration",Nt(t.slide_duration,3,600),Rt.slide_duration),show_overview:Kt(t,"show_overview",jt(t.show_overview),Rt.show_overview),backdrop:Kt(t,"backdrop",jt(t.backdrop),Rt.backdrop),accent_color:Kt(t,"accent_color",Lt(t.accent_color),Rt.accent_color),random_order:Kt(t,"random_order",jt(t.random_order),Rt.random_order),...e?{language:e}:{}}}(t),this._config.entity!==e.entity?(this._items=[],this._index=0,this._leaving=null,this._status={kind:"idle"},this._stopSlide(),this._load()):this._config.slide_duration!==e.slide_duration?this._restartSlide():this._config.max_items===e.max_items&&this._config.random_order===e.random_order||(this._index=Ft(i,this._index,this._visibleItems),this._restartSlide())}getCardSize(){return 8}getGridOptions(){return{...St}}connectedCallback(){super.connectedCallback(),this._load()}disconnectedCallback(){super.disconnectedCallback(),this._requestId++,clearTimeout(this._loadTimer),clearTimeout(this._crossfadeTimer),this._leaving=null,this._stopSlide()}get _visibleItems(){const t=this._items.slice(0,this._config.max_items);return this._config.random_order?this._shuffled.filter(e=>t.includes(e)):t}async _load(){const t=this._hass,e=this._config.entity;if(!this.isConnected||!t||""===e||!t.states[e])return;clearTimeout(this._loadTimer);const i=++this._requestId;0===this._items.length&&(this._status={kind:"loading"});try{const r=await async function(t,e){return function(t){if(!Ct(t)||!Array.isArray(t.items))throw new re("the answer of HA Arr holds no list of items");const e=[];for(const i of t.items){const t=ae(i);t&&e.push(t)}const i=t.items.length-e.length;return i>0&&Ot(`Skipped ${i} of ${t.items.length} items from HA Arr that lack a usable id, name, type or date_added.`),e}(await async function(t,e,i){let r;const s=new Promise((t,e)=>{r=setTimeout(()=>e(new kt(i)),3e4)});try{return await Promise.race([t,s])}finally{clearTimeout(r)}}(t.callWS({type:"ha_arr/items",entity_id:e}),0,"HA Arr did not answer within 30 seconds"))}(t,e);if(i!==this._requestId)return;this._applyItems(r),this._status={kind:"ready"},this._retryDelayMs=6e4,this._loadTimer=setTimeout(()=>{this._load()},xt)}catch(t){if(i!==this._requestId)return;Dt(t,`loading the items of ${e}`),this._status={kind:"error",...le(t)},this._loadTimer=setTimeout(()=>{this._load()},this._retryDelayMs),this._retryDelayMs=Math.min(2*this._retryDelayMs,xt)}}_applyItems(t){const e=this._visibleItems;this._items=t,this._shuffled=function(t){const e=[...t];for(let t=e.length-1;t>0;t--){const i=Math.floor(Math.random()*(t+1));[e[t],e[i]]=[e[i],e[t]]}return e}(t);const i=this._visibleItems,r=Ft(e,this._index,i);if(e[this._index]?.id!==i[r]?.id)return this._index=r,this._slideKey++,void this._restartSlide();this._index=r,void 0===this._slideTimer&&this._restartSlide()}_restartSlide(){this._startSlide(1e3*this._config.slide_duration)}_startSlide(t){this._stopSlide(),this._paused||this._visibleItems.length<2||!this.isConnected||(this._slideStartedAt=Date.now(),this._slideRemainingMs=t,this._slideTimer=setTimeout(()=>this._go(1),t))}_stopSlide(){clearTimeout(this._slideTimer),this._slideTimer=void 0}_go(t){const e=this._visibleItems;e.length<2||(clearTimeout(this._crossfadeTimer),this._leaving=e[this._index]??null,this._index=function(t,e,i){return i<=0?0:((t+e)%i+i)%i}(this._index,t,e.length),this._slideKey++,this._crossfadeTimer=setTimeout(()=>{this._leaving=null},640),this._restartSlide())}_togglePause(){if(this._paused)return this._paused=!1,void this._startSlide(this._slideRemainingMs);var t,e,i;this._slideRemainingMs=(t=this._slideRemainingMs,e=this._slideStartedAt,i=Date.now(),Math.max(0,t-(i-e))),this._paused=!0,this._stopSlide()}_perform(t){"previous"===t?this._go(-1):"next"===t?this._go(1):"pause"===t&&this._togglePause()}_renderContent(t,e){const i=this._config.entity;if(""===i)return Qt(t.noEntity);if(this._hass&&!this._hass.states[i])return Qt(Pt(t.entityMissing,{entity:i}),!0);const r=this._visibleItems;return r.length>0?function(t,e){const i=t.items[t.index],r=t.items.length>1;return L`<div
    class="carousel"
    role="region"
    aria-roledescription="carousel"
    aria-label=${t.translations.carousel}
    tabindex="0"
    @keydown=${e.onKeyDown}
  >
    <div class="slides" aria-live=${t.paused||!r?"polite":"off"}>
      ${t.leaving&&t.leaving!==i?Zt(`leaving-${t.slideKey}`,Xt(t.leaving,t,!0,e.onPosterError)):q}
      ${Zt(`current-${t.slideKey}`,Xt(i,t,!1,e.onPosterError))}
    </div>
    ${r?L`${function(t){return L`<div class="progress" aria-hidden="true">
    ${Zt(t.slideKey,L`<div class="progress-bar ${t.paused?"paused":""}"></div>`)}
  </div>`}(t)}${function(t,e){const i=t.translations,r=(t,i)=>L`<button
      type="button"
      data-zone=${t}
      aria-label=${i}
      @click=${i=>e.onZoneClick(t,i)}
    ></button>`;return L`<div
    class="controls"
    @pointerdown=${e.onPointerDown}
    @pointerup=${e.onPointerUp}
    @pointercancel=${e.onPointerCancel}
  >
    ${r("previous",i.previous)} ${r("pause",t.paused?i.resume:i.pause)}
    ${r("next",i.next)}
  </div>`}(t,e)}${function(t){const e=t.items[(t.index+1)%t.items.length];return e&&e!==t.items[t.index]&&null!==e.poster_url?L`<img class="preload" src=${e.poster_url} alt="" aria-hidden="true" />`:q}(t)}`:q}
  </div>`}({items:r,index:Math.min(this._index,r.length-1),leaving:this._leaving,slideKey:this._slideKey,paused:this._paused,showOverview:this._config.show_overview,backdrop:this._config.backdrop,failedPosters:this._failedPosters,translations:t,language:e,now:new Date},{onPosterError:this._onPosterError,onKeyDown:this._onKeyDown,onPointerDown:this._onPointerDown,onPointerUp:this._onPointerUp,onPointerCancel:this._onPointerCancel,onZoneClick:this._onZoneClick}):"error"===this._status.kind?Qt(Pt(t[this._status.failure],{entity:i,detail:this._status.detail}),!0):"ready"===this._status.kind?Qt(t.empty):Qt(t.loading)}render(){const t=function(t,e,i=Object.keys(ee)){return ie(t,i)??ie(e?.language,i)??"en"}(this._config.language,this._hass?.locale),e=function(t){return ee[t]??ee.en}(t);return L`<ha-card
      class=${pt({backdrop:this._config.backdrop})}
      style=${gt((i=this._config,{"--ha-arr-slide-duration":`${i.slide_duration}s`,"--ha-arr-crossfade":"320ms","--ha-arr-accent":Et.includes(i.accent_color)?`var(--${i.accent_color}-color)`:i.accent_color}))}
    >
      ${this._renderContent(e,t)}
    </ha-card>`;var i}}ue.styles=te,ue.getStubConfig=function(t){return{entity:Bt(t)??""}},ce([dt({reflect:!0})],ue.prototype,"layout"),ce([ht()],ue.prototype,"_config"),ce([ht()],ue.prototype,"_items"),ce([ht()],ue.prototype,"_shuffled"),ce([ht()],ue.prototype,"_status"),ce([ht()],ue.prototype,"_index"),ce([ht()],ue.prototype,"_leaving"),ce([ht()],ue.prototype,"_paused"),ce([ht()],ue.prototype,"_slideKey"),ce([ht()],ue.prototype,"_failedPosters"),customElements.get(yt)||(customElements.define(yt,ue),de=_t,Mt||(console.groupCollapsed(`%c${At}%cv${de} `,Ut.title,Ut.version),console.log(`%c Description: %c ${bt} `,"font-weight: bold","font-weight: normal"),console.log(`%c GitHub: %c ${wt} `,"font-weight: bold","font-weight: normal"),console.groupEnd(),Mt=!0)),window.customCards=window.customCards||[],window.customCards.some(t=>t.type===yt)||window.customCards.push({type:yt,name:$t,preview:!0,description:bt,documentationURL:wt,getEntitySuggestion:function(t,e){return"string"==typeof e&&qt(t?.entities?.[e])?{config:{type:Rt.type,entity:e}}:null}});export{ue as HaArrCard};
