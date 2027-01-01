/* MIT License

Copyright (c) 2020 Supabase

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
 */
(()=>{function V(i,e){var t={};for(var r in i)Object.prototype.hasOwnProperty.call(i,r)&&e.indexOf(r)<0&&(t[r]=i[r]);if(i!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,r=Object.getOwnPropertySymbols(i);s<r.length;s++)e.indexOf(r[s])<0&&Object.prototype.propertyIsEnumerable.call(i,r[s])&&(t[r[s]]=i[r[s]]);return t}var we="2.121.0";var $=30*1e3,te=3,pe=te*$,Xe=2*$,Ze="http://localhost:9999",Qe="supabase.auth.token";var et={"X-Client-Info":`gotrue-js/${we}`};var ne="X-Supabase-Api-Version",Oe={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}},tt=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,q="sb_flow_id",rt=5,st=600*1e3;var G=class extends Error{constructor(e,t,r){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=r}toJSON(){return{name:this.name,message:this.message,status:this.status,code:this.code}}};function h(i){return typeof i=="object"&&i!==null&&"__isAuthError"in i}var ge=class extends G{constructor(e,t,r){super(e,t,r),this.name="AuthApiError",this.status=t,this.code=r}};function Ce(i){return h(i)&&i.name==="AuthApiError"}var x=class extends G{constructor(e,t){super(e),this.name="AuthUnknownError",this.originalError=t}},j=class extends G{constructor(e,t,r,s){super(e,r,s),this.name=t,this.status=r}},k=class extends j{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}};function ue(i){return h(i)&&i.name==="AuthSessionMissingError"}var K=class extends j{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}},z=class extends j{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}},J=class extends j{constructor(e,t=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}};function it(i){return h(i)&&i.name==="AuthImplicitGrantRedirectError"}var oe=class extends j{constructor(e,t=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}},ye=class extends j{constructor(){super("PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.","AuthPKCECodeVerifierMissingError",400,"pkce_code_verifier_not_found")}};var H=class extends j{constructor(e,t){super(e,"AuthRetryableFetchError",t,void 0)}};function re(i){return h(i)&&i.name==="AuthRetryableFetchError"}var ae=class extends j{constructor(e="Refresh result discarded: session state changed mid-flight (e.g., concurrent signOut)"){super(e,"AuthRefreshDiscardedError",409,void 0)}};function Pe(i){return h(i)&&i.name==="AuthRefreshDiscardedError"}var le=class extends j{constructor(e,t,r){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=r}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{reasons:this.reasons})}};var M=class extends j{constructor(e){super(e,"AuthInvalidJwtError",400,"invalid_jwt")}};var ve="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""),nt=` 	
\r=`.split(""),Ut=(()=>{let i=new Array(128);for(let e=0;e<i.length;e+=1)i[e]=-1;for(let e=0;e<nt.length;e+=1)i[nt[e].charCodeAt(0)]=-2;for(let e=0;e<ve.length;e+=1)i[ve[e].charCodeAt(0)]=e;return i})();function ot(i,e,t){if(i!==null)for(e.queue=e.queue<<8|i,e.queuedBits+=8;e.queuedBits>=6;){let r=e.queue>>e.queuedBits-6&63;t(ve[r]),e.queuedBits-=6}else if(e.queuedBits>0)for(e.queue=e.queue<<6-e.queuedBits,e.queuedBits=6;e.queuedBits>=6;){let r=e.queue>>e.queuedBits-6&63;t(ve[r]),e.queuedBits-=6}}function at(i,e,t){let r=Ut[i];if(r>-1)for(e.queue=e.queue<<6|r,e.queuedBits+=6;e.queuedBits>=8;)t(e.queue>>e.queuedBits-8&255),e.queuedBits-=8;else{if(r===-2)return;throw new Error(`Invalid Base64-URL character "${String.fromCharCode(i)}"`)}}function je(i){let e=[],t=o=>{e.push(String.fromCodePoint(o))},r={utf8seq:0,codepoint:0},s={queue:0,queuedBits:0},n=o=>{Dt(o,r,t)};for(let o=0;o<i.length;o+=1)at(i.charCodeAt(o),s,n);return e.join("")}function $t(i,e){if(i<=127){e(i);return}else if(i<=2047){e(192|i>>6),e(128|i&63);return}else if(i<=65535){e(224|i>>12),e(128|i>>6&63),e(128|i&63);return}else if(i<=1114111){e(240|i>>18),e(128|i>>12&63),e(128|i>>6&63),e(128|i&63);return}throw new Error(`Unrecognized Unicode codepoint: ${i.toString(16)}`)}function Nt(i,e){for(let t=0;t<i.length;t+=1){let r=i.charCodeAt(t);if(r>55295&&r<=56319){let s=(r-55296)*1024&65535;r=(i.charCodeAt(t+1)-56320&65535|s)+65536,t+=1}$t(r,e)}}function Dt(i,e,t){if(e.utf8seq===0){if(i<=127){t(i);return}for(let r=1;r<6;r+=1)if((i>>7-r&1)===0){e.utf8seq=r;break}if(e.utf8seq===2)e.codepoint=i&31;else if(e.utf8seq===3)e.codepoint=i&15;else if(e.utf8seq===4)e.codepoint=i&7;else throw new Error("Invalid UTF-8 sequence");e.utf8seq-=1}else if(e.utf8seq>0){if(i<=127)throw new Error("Invalid UTF-8 sequence");e.codepoint=e.codepoint<<6|i&63,e.utf8seq-=1,e.utf8seq===0&&t(e.codepoint)}}function B(i){let e=[],t={queue:0,queuedBits:0},r=s=>{e.push(s)};for(let s=0;s<i.length;s+=1)at(i.charCodeAt(s),t,r);return new Uint8Array(e)}function lt(i){let e=[];return Nt(i,t=>e.push(t)),new Uint8Array(e)}function F(i){let e=[],t={queue:0,queuedBits:0},r=s=>{e.push(s)};return i.forEach(s=>ot(s,t,r)),ot(null,t,r),e.join("")}function be(i){return Math.round(Date.now()/1e3)+i}function ut(){return Symbol("auth-callback")}var A=()=>typeof window<"u"&&typeof document<"u",Y={tested:!1,writable:!1},me=()=>{if(!A())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(Y.tested)return Y.writable;let i=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(i,i),globalThis.localStorage.removeItem(i),Y.tested=!0,Y.writable=!0}catch{Y.tested=!0,Y.writable=!1}return Y.writable};function Ue(i){let e={},t=new URL(i);if(t.hash&&t.hash[0]==="#")try{new URLSearchParams(t.hash.substring(1)).forEach((s,n)=>{e[n]=s})}catch{}return t.searchParams.forEach((r,s)=>{e[s]=r}),e}var Re=i=>i?(...e)=>i(...e):(...e)=>fetch(...e),ct=i=>typeof i=="object"&&i!==null&&"status"in i&&"ok"in i&&"json"in i&&typeof i.json=="function",N=async(i,e,t)=>{await i.setItem(e,JSON.stringify(t))},I=async(i,e)=>{let t=await i.getItem(e);if(!t)return null;try{return JSON.parse(t)}catch{return null}},O=async(i,e)=>{await i.removeItem(e)},ce=class i{constructor(){this.promise=new i.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}};ce.promiseConstructor=Promise;function de(i){let e=i.split(".");if(e.length!==3)throw new M("Invalid JWT structure");for(let n=0;n<e.length;n++)if(!tt.test(e[n]))throw new M("JWT not in base64url format");let t,r;try{t=JSON.parse(je(e[0])),r=JSON.parse(je(e[1]))}catch{throw new M("JWT header or payload is not valid JSON")}return{header:t,payload:r,signature:B(e[2]),raw:{header:e[0],payload:e[1]}}}async function ht(i){return await new Promise(e=>{setTimeout(()=>e(null),i)})}function dt(i,e){return new Promise((r,s)=>{(async()=>{for(let n=0;n<1/0;n++)try{let o=await i(n);if(!e(n,null,o)){r(o);return}}catch(o){if(!e(n,o)){s(o);return}}})()})}function ft(i){return("0"+i.toString(16)).substr(-2)}function Lt(){let e=new Uint32Array(56);if(typeof crypto>"u"){let t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",r=t.length,s="";for(let n=0;n<56;n++)s+=t.charAt(Math.floor(Math.random()*r));return s}return crypto.getRandomValues(e),Array.from(e,ft).join("")}async function qt(i){let t=new TextEncoder().encode(i),r=await crypto.subtle.digest("SHA-256",t),s=new Uint8Array(r);return Array.from(s).map(n=>String.fromCharCode(n)).join("")}async function Kt(i){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),i;let t=await qt(i);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}var Mt=/^[a-zA-Z0-9_-]{8,64}$/;function fe(i){return typeof i=="string"&&Mt.test(i)?i:null}function Ft(){if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function"){let e=new Uint8Array(16);return crypto.getRandomValues(e),Array.from(e,ft).join("")}let i="";for(let e=0;e<32;e++)i+=Math.floor(Math.random()*16).toString(16);return i}var X=(i,e)=>`${i}-flow-${e}-code-verifier`,he=i=>`${i}-flows-code-verifier`;async function $e(i,e){let t=await I(i,he(e));return Array.isArray(t)?t.filter(r=>fe(r)!==null):[]}async function Wt(i,e,t,r,s){await N(i,X(e,t),r);let n=(await $e(i,e)).filter(o=>o!==t);for(n.push(t);n.length>rt;){let o=n.shift();await O(i,X(e,o)),s?.(o)}await N(i,he(e),n),await N(i,`${e}-code-verifier`,r)}async function _t(i,e,t){if(t){let s=await I(i,X(e,t));return{verifier:typeof s=="string"?s:null,flowId:t}}let r=await I(i,`${e}-code-verifier`);return{verifier:typeof r=="string"?r:null,flowId:null}}async function U(i,e,t){let r=`${e}-code-verifier`;if(!t){await O(i,r);return}let s=X(e,t),n=await I(i,s);await O(i,s);let o=await $e(i,e),a=o.filter(l=>l!==t);a.length!==o.length&&(a.length>0?await N(i,he(e),a):await O(i,he(e))),n!=null&&n===await I(i,r)&&await O(i,r)}async function wt(i,e){let t=await $e(i,e);for(let r of t)await O(i,X(e,r));await O(i,he(e)),await O(i,`${e}-code-verifier`)}function pt(i,e){let t=i.indexOf("#"),r=t===-1?i:i.slice(0,t),s=t===-1?"":i.slice(t),n=r.indexOf("?");if(n!==-1){let a=r.slice(0,n),l=r.slice(n+1).split("&").filter(u=>u!==""&&u!==q&&!u.startsWith(`${q}=`));r=l.length>0?`${a}?${l.join("&")}`:a}let o=r.includes("?")?"&":"?";return`${r}${o}${q}=${encodeURIComponent(e)}${s}`}async function gt(i,e,t=!1,r){let s=Lt(),n=s;t&&(n+="/recovery");let o=Ft();await Wt(i,e,o,n,r);let a=await Kt(s);return[a,s===a?"plain":"s256",o]}var Gt=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function yt(i){let e=i.headers.get(ne);if(!e||!e.match(Gt))return null;try{return new Date(`${e}T00:00:00.0Z`)}catch{return null}}function vt(i){if(!i)throw new Error("Missing exp claim");let e=Math.floor(Date.now()/1e3);if(i<=e)throw new Error("JWT has expired")}function bt(i){switch(i){case"RS256":return{name:"RSASSA-PKCS1-v1_5",hash:{name:"SHA-256"}};case"ES256":return{name:"ECDSA",namedCurve:"P-256",hash:{name:"SHA-256"}};case"ES384":return{name:"ECDSA",namedCurve:"P-384",hash:{name:"SHA-384"}};case"ES512":return{name:"ECDSA",namedCurve:"P-521",hash:{name:"SHA-512"}};default:throw new Error("Invalid alg claim")}}var Bt=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;function D(i){if(!Bt.test(i))throw new Error("@supabase/auth-js: Expected parameter to be UUID but is not")}function se(i){if(!i.recoveryCodes)throw new Error("@supabase/auth-js: the MFA recovery codes API is experimental and disabled by default. Enable it by passing `auth: { experimental: { recoveryCodes: true } }` to createClient (or to the GoTrueClient constructor).")}function Se(){let i={};return new Proxy(i,{get:(e,t)=>{if(t==="__isUserNotAvailableProxy")return!0;if(typeof t=="symbol"){let r=t.toString();if(r==="Symbol(Symbol.toPrimitive)"||r==="Symbol(Symbol.toStringTag)"||r==="Symbol(util.inspect.custom)")return}throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${t}" property of the session object is not supported. Please use getUser() instead.`)},set:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)},deleteProperty:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)}})}function mt(i,e){return new Proxy(i,{get:(t,r,s)=>{if(r==="__isInsecureUserWarningProxy")return!0;if(typeof r=="symbol"){let n=r.toString();if(n==="Symbol(Symbol.toPrimitive)"||n==="Symbol(Symbol.toStringTag)"||n==="Symbol(util.inspect.custom)"||n==="Symbol(nodejs.util.inspect.custom)")return Reflect.get(t,r,s)}return!e.value&&typeof r=="string"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),e.value=!0),Reflect.get(t,r,s)}})}function Ne(i){return JSON.parse(JSON.stringify(i))}var Z=i=>{if(typeof i=="object"&&i!==null){let e=i;if(typeof e.msg=="string")return e.msg;if(typeof e.message=="string")return e.message;if(typeof e.error_description=="string")return e.error_description;if(typeof e.error=="string")return e.error}return JSON.stringify(i)},Rt=[500,501,502,503,504,520,521,522,523,524,525,526,527,528,529,530];async function St(i){var e;if(!ct(i))throw new H(Z(i),0);let t;try{t=await i.json()}catch(n){throw Rt.includes(i.status)?new H(i.statusText||`HTTP ${i.status}`,i.status):new x(Z(n),n)}if(Rt.includes(i.status))throw new H(Z(t),i.status);let r,s=yt(i);if(s&&s.getTime()>=Oe["2024-01-01"].timestamp&&typeof t=="object"&&t&&typeof t.code=="string"?r=t.code:typeof t=="object"&&t&&typeof t.error_code=="string"&&(r=t.error_code),r){if(r==="weak_password")throw new le(Z(t),i.status,((e=t.weak_password)===null||e===void 0?void 0:e.reasons)||[]);if(r==="session_not_found")throw new k}else if(typeof t=="object"&&t&&typeof t.weak_password=="object"&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((n,o)=>n&&typeof o=="string",!0))throw new le(Z(t),i.status,t.weak_password.reasons);throw new ge(Z(t),i.status||500,r)}var Vt=(i,e,t,r)=>{let s={method:i,headers:e?.headers||{}};return i==="GET"?s:(s.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},e?.headers),s.body=JSON.stringify(r),Object.assign(Object.assign({},s),t))};async function f(i,e,t,r){var s;let n=Object.assign({},r?.headers);n[ne]||(n[ne]=Oe["2024-01-01"].name),r?.jwt&&(n.Authorization=`Bearer ${r.jwt}`);let o=(s=r?.query)!==null&&s!==void 0?s:{};r?.redirectTo&&(o.redirect_to=r.redirectTo);let a=Object.keys(o).length?"?"+new URLSearchParams(o).toString():"",l=await zt(i,e,t+a,{headers:n,noResolveJson:r?.noResolveJson},{},r?.body);return r?.xform?r?.xform(l):{data:Object.assign({},l),error:null}}async function zt(i,e,t,r,s,n){let o=Vt(e,r,s,n),a;try{a=await i(t,Object.assign({},o))}catch(l){throw new H(Z(l),0)}if(a.ok||await St(a),r?.noResolveJson)return a;try{return await a.json()}catch(l){await St(l)}}function C(i){var e;let t=null;Jt(i)&&(t=Object.assign({},i),i.expires_at||(t.expires_at=be(i.expires_in)));let r=(e=i.user)!==null&&e!==void 0?e:typeof i?.id=="string"?i:null;return{data:{session:t,user:r},error:null}}function De(i){let e=C(i);return!e.error&&i.weak_password&&typeof i.weak_password=="object"&&Array.isArray(i.weak_password.reasons)&&i.weak_password.reasons.length&&i.weak_password.message&&typeof i.weak_password.message=="string"&&i.weak_password.reasons.reduce((t,r)=>t&&typeof r=="string",!0)&&(e.data.weak_password=i.weak_password),e}function W(i){var e;return{data:{user:(e=i.user)!==null&&e!==void 0?e:i},error:null}}function Et(i){return{data:i,error:null}}function kt(i){let{action_link:e,email_otp:t,hashed_token:r,redirect_to:s,verification_type:n}=i,o=V(i,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),a={action_link:e,email_otp:t,hashed_token:r,redirect_to:s,verification_type:n},l=Object.assign({},o);return{data:{properties:a,user:l},error:null}}function Le(i){return i}function Jt(i){return!!i.access_token&&!!i.refresh_token&&!!i.expires_in}var Ee=["global","local","others"];var Q=class{constructor({url:e="",headers:t={},fetch:r,experimental:s}){this.url=e,this.headers=t,this.fetch=Re(r),this.experimental=s??{},this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)},this.oauth={listClients:this._listOAuthClients.bind(this),createClient:this._createOAuthClient.bind(this),getClient:this._getOAuthClient.bind(this),updateClient:this._updateOAuthClient.bind(this),deleteClient:this._deleteOAuthClient.bind(this),regenerateClientSecret:this._regenerateOAuthClientSecret.bind(this)},this.customProviders={listProviders:this._listCustomProviders.bind(this),createProvider:this._createCustomProvider.bind(this),getProvider:this._getCustomProvider.bind(this),updateProvider:this._updateCustomProvider.bind(this),deleteProvider:this._deleteCustomProvider.bind(this)},this.passkey={listPasskeys:this._adminListPasskeys.bind(this),deletePasskey:this._adminDeletePasskey.bind(this)}}async signOut(e,t=Ee[0]){if(Ee.indexOf(t)<0)throw new Error(`@supabase/auth-js: Parameter scope must be one of ${Ee.join(", ")}`);try{return await f(this.fetch,"POST",`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(r){if(h(r))return{data:null,error:r};throw r}}async inviteUserByEmail(e,t={}){try{return await f(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:W})}catch(r){if(h(r))return{data:{user:null},error:r};throw r}}async generateLink(e){try{let{options:t}=e,r=V(e,["options"]),s=Object.assign(Object.assign({},r),t);return"newEmail"in r&&(s.new_email=r?.newEmail,delete s.newEmail),await f(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:s,headers:this.headers,xform:kt,redirectTo:t?.redirectTo})}catch(t){if(h(t))return{data:{properties:null,user:null},error:t};throw t}}async createUser(e){try{return await f(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:W})}catch(t){if(h(t))return{data:{user:null},error:t};throw t}}async listUsers(e){var t,r,s,n,o,a,l;try{let u={nextPage:null,lastPage:0,total:0},c=await f(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(r=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&r!==void 0?r:"",per_page:(n=(s=e?.perPage)===null||s===void 0?void 0:s.toString())!==null&&n!==void 0?n:""},xform:Le});if(c.error)throw c.error;let _=await c.json(),w=(o=c.headers.get("x-total-count"))!==null&&o!==void 0?o:0,d=(l=(a=c.headers.get("link"))===null||a===void 0?void 0:a.split(","))!==null&&l!==void 0?l:[];return d.length>0&&(d.forEach(v=>{let y=parseInt(v.split(";")[0].split("=")[1].substring(0,1)),b=JSON.parse(v.split(";")[1].split("=")[1]);u[`${b}Page`]=y}),u.total=parseInt(w)),{data:Object.assign(Object.assign({},_),u),error:null}}catch(u){if(h(u))return{data:{users:[]},error:u};throw u}}async getUserById(e){D(e);try{return await f(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:W})}catch(t){if(h(t))return{data:{user:null},error:t};throw t}}async updateUserById(e,t){D(e);try{return await f(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:W})}catch(r){if(h(r))return{data:{user:null},error:r};throw r}}async deleteUser(e,t=!1){D(e);try{let{data:r,error:s}=await this.getUserById(e);return s?{data:{user:null},error:s}:(await f(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},noResolveJson:!0}),{data:r,error:null})}catch(r){if(h(r))return{data:{user:null},error:r};throw r}}async _listFactors(e){D(e.userId);try{let{data:t,error:r}=await f(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:s=>({data:{factors:s},error:null})});return{data:t,error:r}}catch(t){if(h(t))return{data:null,error:t};throw t}}async _deleteFactor(e){D(e.userId),D(e.id);try{return{data:await f(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(t){if(h(t))return{data:null,error:t};throw t}}async _listOAuthClients(e){var t,r,s,n,o,a,l;try{let u={nextPage:null,lastPage:0,total:0},c=await f(this.fetch,"GET",`${this.url}/admin/oauth/clients`,{headers:this.headers,noResolveJson:!0,query:{page:(r=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&r!==void 0?r:"",per_page:(n=(s=e?.perPage)===null||s===void 0?void 0:s.toString())!==null&&n!==void 0?n:""},xform:Le});if(c.error)throw c.error;let _=await c.json(),w=(o=c.headers.get("x-total-count"))!==null&&o!==void 0?o:0,d=(l=(a=c.headers.get("link"))===null||a===void 0?void 0:a.split(","))!==null&&l!==void 0?l:[];return d.length>0&&(d.forEach(v=>{let y=parseInt(v.split(";")[0].split("=")[1].substring(0,1)),b=JSON.parse(v.split(";")[1].split("=")[1]);u[`${b}Page`]=y}),u.total=parseInt(w)),{data:Object.assign(Object.assign({},_),u),error:null}}catch(u){if(h(u))return{data:{clients:[]},error:u};throw u}}async _createOAuthClient(e){try{return await f(this.fetch,"POST",`${this.url}/admin/oauth/clients`,{body:e,headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(h(t))return{data:null,error:t};throw t}}async _getOAuthClient(e){try{return await f(this.fetch,"GET",`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(h(t))return{data:null,error:t};throw t}}async _updateOAuthClient(e,t){try{return await f(this.fetch,"PUT",`${this.url}/admin/oauth/clients/${e}`,{body:t,headers:this.headers,xform:r=>({data:r,error:null})})}catch(r){if(h(r))return{data:null,error:r};throw r}}async _deleteOAuthClient(e){try{return await f(this.fetch,"DELETE",`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(h(t))return{data:null,error:t};throw t}}async _regenerateOAuthClientSecret(e){try{return await f(this.fetch,"POST",`${this.url}/admin/oauth/clients/${e}/regenerate_secret`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(h(t))return{data:null,error:t};throw t}}async _listCustomProviders(e){try{let t={};return e?.type&&(t.type=e.type),await f(this.fetch,"GET",`${this.url}/admin/custom-providers`,{headers:this.headers,query:t,xform:r=>{var s;return{data:{providers:(s=r?.providers)!==null&&s!==void 0?s:[]},error:null}}})}catch(t){if(h(t))return{data:{providers:[]},error:t};throw t}}async _createCustomProvider(e){try{return await f(this.fetch,"POST",`${this.url}/admin/custom-providers`,{body:e,headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(h(t))return{data:null,error:t};throw t}}async _getCustomProvider(e){try{return await f(this.fetch,"GET",`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(h(t))return{data:null,error:t};throw t}}async _updateCustomProvider(e,t){try{return await f(this.fetch,"PUT",`${this.url}/admin/custom-providers/${e}`,{body:t,headers:this.headers,xform:r=>({data:r,error:null})})}catch(r){if(h(r))return{data:null,error:r};throw r}}async _deleteCustomProvider(e){try{return await f(this.fetch,"DELETE",`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(h(t))return{data:null,error:t};throw t}}async _adminListPasskeys(e){D(e.userId);try{return await f(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/passkeys`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(h(t))return{data:null,error:t};throw t}}async _adminDeletePasskey(e){D(e.userId),D(e.passkeyId);try{return await f(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/passkeys/${e.passkeyId}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(h(t))return{data:null,error:t};throw t}}};function qe(i={}){return{getItem:e=>i[e]||null,setItem:(e,t)=>{i[e]=t},removeItem:e=>{delete i[e]}}}var Ht={debug:!!(globalThis&&me()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug")==="true")},ke=class extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}};function At(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}function Ke(i){if(!/^0x[a-fA-F0-9]{40}$/.test(i))throw new Error(`@supabase/auth-js: Address "${i}" is invalid.`);return i.toLowerCase()}function Tt(i){return parseInt(i,16)}function It(i){let e=new TextEncoder().encode(i);return"0x"+Array.from(e,r=>r.toString(16).padStart(2,"0")).join("")}function xt(i){var e;let{chainId:t,domain:r,expirationTime:s,issuedAt:n=new Date,nonce:o,notBefore:a,requestId:l,resources:u,scheme:c,uri:_,version:w}=i;{if(!Number.isInteger(t))throw new Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${t}`);if(!r)throw new Error('@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.');if(o&&o.length<8)throw new Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${o}`);if(!_)throw new Error('@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.');if(w!=="1")throw new Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${w}`);if(!((e=i.statement)===null||e===void 0)&&e.includes(`
`))throw new Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${i.statement}`)}let d=Ke(i.address),v=c?`${c}://${r}`:r,y=i.statement?`${i.statement}
`:"",b=`${v} wants you to sign in with your Ethereum account:
${d}

${y}`,m=`URI: ${_}
Version: ${w}
Chain ID: ${t}${o?`
Nonce: ${o}`:""}
Issued At: ${n.toISOString()}`;if(s&&(m+=`
Expiration Time: ${s.toISOString()}`),a&&(m+=`
Not Before: ${a.toISOString()}`),l&&(m+=`
Request ID: ${l}`),u){let g=`
Resources:`;for(let p of u){if(!p||typeof p!="string")throw new Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${p}`);g+=`
- ${p}`}m+=g}return`${b}
${m}`}var E=class extends Error{constructor({message:e,code:t,cause:r,name:s}){var n;super(e,{cause:r}),this.__isWebAuthnError=!0,this.name=(n=s??(r instanceof Error?r.name:void 0))!==null&&n!==void 0?n:"Unknown Error",this.code=t}toJSON(){return{name:this.name,message:this.message,code:this.code}}},ee=class extends E{constructor(e,t){super({code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:t,message:e}),this.name="WebAuthnUnknownError",this.originalError=t}};function Ot({error:i,options:e}){var t,r,s;let{publicKey:n}=e;if(!n)throw Error("options was missing required publicKey property");if(i.name==="AbortError"){if(e.signal instanceof AbortSignal)return new E({message:"Registration ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:i})}else if(i.name==="ConstraintError"){if(((t=n.authenticatorSelection)===null||t===void 0?void 0:t.requireResidentKey)===!0)return new E({message:"Discoverable credentials were required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",cause:i});if(e.mediation==="conditional"&&((r=n.authenticatorSelection)===null||r===void 0?void 0:r.userVerification)==="required")return new E({message:"User verification was required during automatic registration but it could not be performed",code:"ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",cause:i});if(((s=n.authenticatorSelection)===null||s===void 0?void 0:s.userVerification)==="required")return new E({message:"User verification was required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",cause:i})}else{if(i.name==="InvalidStateError")return new E({message:"The authenticator was previously registered",code:"ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",cause:i});if(i.name==="NotAllowedError")return new E({message:i.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:i});if(i.name==="NotSupportedError")return n.pubKeyCredParams.filter(a=>a.type==="public-key").length===0?new E({message:'No entry in pubKeyCredParams was of type "public-key"',code:"ERROR_MALFORMED_PUBKEYCREDPARAMS",cause:i}):new E({message:"No available authenticator supported any of the specified pubKeyCredParams algorithms",code:"ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",cause:i});if(i.name==="SecurityError"){let o=window.location.hostname;if(Me(o)){if(n.rp.id!==o)return new E({message:`The RP ID "${n.rp.id}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:i})}else return new E({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:i})}else if(i.name==="TypeError"){if(n.user.id.byteLength<1||n.user.id.byteLength>64)return new E({message:"User ID was not between 1 and 64 characters",code:"ERROR_INVALID_USER_ID_LENGTH",cause:i})}else if(i.name==="UnknownError")return new E({message:"The authenticator was unable to process the specified options, or could not create a new credential",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:i})}return new E({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:i})}function Ct({error:i,options:e}){let{publicKey:t}=e;if(!t)throw Error("options was missing required publicKey property");if(i.name==="AbortError"){if(e.signal instanceof AbortSignal)return new E({message:"Authentication ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:i})}else{if(i.name==="NotAllowedError")return new E({message:i.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:i});if(i.name==="SecurityError"){let r=window.location.hostname;if(Me(r)){if(t.rpId!==r)return new E({message:`The RP ID "${t.rpId}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:i})}else return new E({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:i})}else if(i.name==="UnknownError")return new E({message:"The authenticator was unable to process the specified options, or could not create a new assertion signature",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:i})}return new E({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:i})}var Fe=class{createNewAbortSignal(){if(this.controller){let t=new Error("Cancelling existing WebAuthn API call for new one");t.name="AbortError",this.controller.abort(t)}let e=new AbortController;return this.controller=e,e.signal}cancelCeremony(){if(this.controller){let e=new Error("Manually cancelling existing WebAuthn API call");e.name="AbortError",this.controller.abort(e),this.controller=void 0}}},Ie=new Fe;function We(i){if(!i)throw new Error("Credential creation options are required");if(typeof PublicKeyCredential<"u"&&"parseCreationOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseCreationOptionsFromJSON=="function")return PublicKeyCredential.parseCreationOptionsFromJSON(i);let{challenge:e,user:t,excludeCredentials:r}=i,s=V(i,["challenge","user","excludeCredentials"]),n=B(e).buffer,o=Object.assign(Object.assign({},t),{id:B(t.id).buffer}),a=Object.assign(Object.assign({},s),{challenge:n,user:o});if(r&&r.length>0){a.excludeCredentials=new Array(r.length);for(let l=0;l<r.length;l++){let u=r[l];a.excludeCredentials[l]=Object.assign(Object.assign({},u),{id:B(u.id).buffer,type:u.type||"public-key",transports:u.transports})}}return a}function Ge(i){if(!i)throw new Error("Credential request options are required");if(typeof PublicKeyCredential<"u"&&"parseRequestOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseRequestOptionsFromJSON=="function")return PublicKeyCredential.parseRequestOptionsFromJSON(i);let{challenge:e,allowCredentials:t}=i,r=V(i,["challenge","allowCredentials"]),s=B(e).buffer,n=Object.assign(Object.assign({},r),{challenge:s});if(t&&t.length>0){n.allowCredentials=new Array(t.length);for(let o=0;o<t.length;o++){let a=t[o];n.allowCredentials[o]=Object.assign(Object.assign({},a),{id:B(a.id).buffer,type:a.type||"public-key",transports:a.transports})}}return n}function Be(i){var e;if("toJSON"in i&&typeof i.toJSON=="function")return i.toJSON();let t=i;return{id:i.id,rawId:i.id,response:{attestationObject:F(new Uint8Array(i.response.attestationObject)),clientDataJSON:F(new Uint8Array(i.response.clientDataJSON))},type:"public-key",clientExtensionResults:i.getClientExtensionResults(),authenticatorAttachment:(e=t.authenticatorAttachment)!==null&&e!==void 0?e:void 0}}function Ve(i){var e;if("toJSON"in i&&typeof i.toJSON=="function")return i.toJSON();let t=i,r=i.getClientExtensionResults(),s=i.response;return{id:i.id,rawId:i.id,response:{authenticatorData:F(new Uint8Array(s.authenticatorData)),clientDataJSON:F(new Uint8Array(s.clientDataJSON)),signature:F(new Uint8Array(s.signature)),userHandle:s.userHandle?F(new Uint8Array(s.userHandle)):void 0},type:"public-key",clientExtensionResults:r,authenticatorAttachment:(e=t.authenticatorAttachment)!==null&&e!==void 0?e:void 0}}function Me(i){return i==="localhost"||/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(i)}function _e(){var i,e;return!!(A()&&"PublicKeyCredential"in window&&window.PublicKeyCredential&&"credentials"in navigator&&typeof((i=navigator?.credentials)===null||i===void 0?void 0:i.create)=="function"&&typeof((e=navigator?.credentials)===null||e===void 0?void 0:e.get)=="function")}async function ze(i){try{let e=await navigator.credentials.create(i);return e?e instanceof PublicKeyCredential?{data:e,error:null}:{data:null,error:new ee("Browser returned unexpected credential type",e)}:{data:null,error:new ee("Empty credential response",e)}}catch(e){return{data:null,error:Ot({error:e,options:i})}}}async function Je(i){try{let e=await navigator.credentials.get(i);return e?e instanceof PublicKeyCredential?{data:e,error:null}:{data:null,error:new ee("Browser returned unexpected credential type",e)}:{data:null,error:new ee("Empty credential response",e)}}catch(e){return{data:null,error:Ct({error:e,options:i})}}}var Yt={hints:["security-key"],authenticatorSelection:{authenticatorAttachment:"cross-platform",requireResidentKey:!1,userVerification:"preferred",residentKey:"discouraged"},attestation:"direct"},Xt={userVerification:"preferred",hints:["security-key"],attestation:"direct"};function Ae(...i){let e=s=>s!==null&&typeof s=="object"&&!Array.isArray(s),t=s=>s instanceof ArrayBuffer||ArrayBuffer.isView(s),r={};for(let s of i)if(s)for(let n in s){let o=s[n];if(o!==void 0)if(Array.isArray(o))r[n]=o;else if(t(o))r[n]=o;else if(e(o)){let a=r[n];e(a)?r[n]=Ae(a,o):r[n]=Ae(o)}else r[n]=o}return r}function Zt(i,e){return Ae(Yt,i,e||{})}function Qt(i,e){return Ae(Xt,i,e||{})}var Te=class{constructor(e){this.client=e,this.enroll=this._enroll.bind(this),this.challenge=this._challenge.bind(this),this.verify=this._verify.bind(this),this.authenticate=this._authenticate.bind(this),this.register=this._register.bind(this)}async _enroll(e){return this.client.mfa.enroll(Object.assign(Object.assign({},e),{factorType:"webauthn"}))}async _challenge({factorId:e,webauthn:t,friendlyName:r,signal:s},n){var o;try{let{data:a,error:l}=await this.client.mfa.challenge({factorId:e,webauthn:t});if(!a)return{data:null,error:l};let u=s??Ie.createNewAbortSignal();if(a.webauthn.type==="create"){let{user:c}=a.webauthn.credential_options.publicKey;if(!c.name){let _=r;if(_)c.name=`${c.id}:${_}`;else{let d=(await this.client.getUser()).data.user,v=((o=d?.user_metadata)===null||o===void 0?void 0:o.name)||d?.email||d?.id||"User";c.name=`${c.id}:${v}`}}c.displayName||(c.displayName=c.name)}switch(a.webauthn.type){case"create":{let c=Zt(a.webauthn.credential_options.publicKey,n?.create),{data:_,error:w}=await ze({publicKey:c,signal:u});return _?{data:{factorId:e,challengeId:a.id,webauthn:{type:a.webauthn.type,credential_response:_}},error:null}:{data:null,error:w}}case"request":{let c=Qt(a.webauthn.credential_options.publicKey,n?.request),{data:_,error:w}=await Je(Object.assign(Object.assign({},a.webauthn.credential_options),{publicKey:c,signal:u}));return _?{data:{factorId:e,challengeId:a.id,webauthn:{type:a.webauthn.type,credential_response:_}},error:null}:{data:null,error:w}}}}catch(a){return h(a)?{data:null,error:a}:{data:null,error:new x("Unexpected error in challenge",a)}}}async _verify({challengeId:e,factorId:t,webauthn:r}){return this.client.mfa.verify({factorId:t,challengeId:e,webauthn:r})}async _authenticate({factorId:e,webauthn:{rpId:t=typeof window<"u"?window.location.hostname:void 0,rpOrigins:r=typeof window<"u"?[window.location.origin]:void 0,signal:s}={}},n){if(!t)return{data:null,error:new G("rpId is required for WebAuthn authentication")};try{if(!_e())return{data:null,error:new x("Browser does not support WebAuthn",null)};let{data:o,error:a}=await this.challenge({factorId:e,webauthn:{rpId:t,rpOrigins:r},signal:s},{request:n});if(!o)return{data:null,error:a};let{webauthn:l}=o;return this._verify({factorId:e,challengeId:o.challengeId,webauthn:{type:l.type,rpId:t,rpOrigins:r,credential_response:l.credential_response}})}catch(o){return h(o)?{data:null,error:o}:{data:null,error:new x("Unexpected error in authenticate",o)}}}async _register({friendlyName:e,webauthn:{rpId:t=typeof window<"u"?window.location.hostname:void 0,rpOrigins:r=typeof window<"u"?[window.location.origin]:void 0,signal:s}={}},n){if(!t)return{data:null,error:new G("rpId is required for WebAuthn registration")};try{if(!_e())return{data:null,error:new x("Browser does not support WebAuthn",null)};let{data:o,error:a}=await this._enroll({friendlyName:e});if(!o)return await this.client.mfa.listFactors().then(c=>{var _;return(_=c.data)===null||_===void 0?void 0:_.all.find(w=>w.factor_type==="webauthn"&&w.friendly_name===e&&w.status==="unverified")}).then(c=>c?this.client.mfa.unenroll({factorId:c?.id}):void 0),{data:null,error:a};let{data:l,error:u}=await this._challenge({factorId:o.id,friendlyName:o.friendly_name,webauthn:{rpId:t,rpOrigins:r},signal:s},{create:n});return l?this._verify({factorId:o.id,challengeId:l.challengeId,webauthn:{rpId:t,rpOrigins:r,type:l.webauthn.type,credential_response:l.webauthn.credential_response}}):{data:null,error:u}}catch(o){return h(o)?{data:null,error:o}:{data:null,error:new x("Unexpected error in register",o)}}}};At();var er={url:Ze,storageKey:Qe,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:et,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1,throwOnError:!1,lockAcquireTimeout:5e3,skipAutoInitialize:!1,experimental:{}};var ie={},Pt=!1,xe=class i{get jwks(){var e,t;return(t=(e=ie[this.storageKey])===null||e===void 0?void 0:e.jwks)!==null&&t!==void 0?t:{keys:[]}}set jwks(e){ie[this.storageKey]=Object.assign(Object.assign({},ie[this.storageKey]),{jwks:e})}get jwks_cached_at(){var e,t;return(t=(e=ie[this.storageKey])===null||e===void 0?void 0:e.cachedAt)!==null&&t!==void 0?t:Number.MIN_SAFE_INTEGER}set jwks_cached_at(e){ie[this.storageKey]=Object.assign(Object.assign({},ie[this.storageKey]),{cachedAt:e})}constructor(e){var t,r,s;this.userStorage=null,this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.autoRefreshTickTimeout=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.lastRefreshFailure=null,this._sessionRemovalEpoch=0,this.initializePromise=null,this._pendingInitNotifications=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lock=null,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log;let n=Object.assign(Object.assign({},er),e);if(this.storageKey=n.storageKey,this.instanceID=(t=i.nextInstanceID[this.storageKey])!==null&&t!==void 0?t:0,i.nextInstanceID[this.storageKey]=this.instanceID+1,this.logDebugMessages=!!n.debug,typeof n.debug=="function"&&(this.logger=n.debug),this.instanceID>0&&A()){let o=`${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;console.warn(o),this.logDebugMessages&&console.trace(o)}if(this.persistSession=n.persistSession,this.autoRefreshToken=n.autoRefreshToken,this.experimental=(r=n.experimental)!==null&&r!==void 0?r:{},this.admin=new Q({url:n.url,headers:n.headers,fetch:n.fetch,experimental:this.experimental}),this.url=n.url,this.headers=n.headers,this.fetch=Re(n.fetch),this.detectSessionInUrl=n.detectSessionInUrl,this.flowType=n.flowType,this.hasCustomAuthorizationHeader=n.hasCustomAuthorizationHeader,this.throwOnError=n.throwOnError,this.lockAcquireTimeout=n.lockAcquireTimeout,n.lock!=null&&(this.lock=n.lock,Pt||(Pt=!0,console.warn(`${this._logPrefix()} The "lock" option is deprecated and will be removed in v3. The client now coordinates session refreshes without a lock, so most apps can drop the option. See https://github.com/supabase/supabase-js/blob/master/packages/core/auth-js/migrations/lockless-coordination.md`))),this.jwks||(this.jwks={keys:[]},this.jwks_cached_at=Number.MIN_SAFE_INTEGER),this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this),webauthn:new Te(this),recoveryCodes:{getStatus:this._getRecoveryCodesStatus.bind(this),generate:this._generateRecoveryCodes.bind(this),verify:this._verifyRecoveryCode.bind(this),regenerate:this._regenerateRecoveryCodes.bind(this),unenroll:this._unenrollRecoveryCodes.bind(this)}},this.oauth={getAuthorizationDetails:this._getAuthorizationDetails.bind(this),approveAuthorization:this._approveAuthorization.bind(this),denyAuthorization:this._denyAuthorization.bind(this),listGrants:this._listOAuthGrants.bind(this),revokeGrant:this._revokeOAuthGrant.bind(this)},this.passkey={startRegistration:this._startPasskeyRegistration.bind(this),verifyRegistration:this._verifyPasskeyRegistration.bind(this),startAuthentication:this._startPasskeyAuthentication.bind(this),verifyAuthentication:this._verifyPasskeyAuthentication.bind(this),list:this._listPasskeys.bind(this),update:this._updatePasskey.bind(this),delete:this._deletePasskey.bind(this)},this.persistSession?(n.storage?this.storage=n.storage:me()?this.storage=globalThis.localStorage:(this.memoryStorage={},this.storage=qe(this.memoryStorage)),n.userStorage&&(this.userStorage=n.userStorage)):(this.memoryStorage={},this.storage=qe(this.memoryStorage)),A()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(o){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",o)}(s=this.broadcastChannel)===null||s===void 0||s.addEventListener("message",async o=>{this._debug("received broadcast notification from other tab or client",o),(o.data.event==="TOKEN_REFRESHED"||o.data.event==="SIGNED_IN")&&(this.lastRefreshFailure=null);try{await this._notifyAllSubscribers(o.data.event,o.data.session,!1)}catch(a){this._debug("#broadcastChannel","error",a)}})}n.skipAutoInitialize||this.initialize().catch(o=>{this._debug("#initialize()","error",o)})}isThrowOnErrorEnabled(){return this.throwOnError}_returnResult(e){if(this.throwOnError&&e&&e.error)throw e.error;return e}_logPrefix(){return`GoTrueClient@${this.storageKey}:${this.instanceID} (${we}) ${new Date().toISOString()}`}_debug(...e){return this.logDebugMessages&&this.logger(this._logPrefix(),...e),this}async initialize(){var e;if(this.initializePromise)return await this.initializePromise;this._pendingInitNotifications=[],this.initializePromise=(async()=>this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._initialize()):await this._initialize())();let t=await this.initializePromise,r=(e=this._pendingInitNotifications)!==null&&e!==void 0?e:[];this._pendingInitNotifications=null;for(let s of r)await this._notifyAllSubscribers(s.event,s.session,s.broadcast);return t}async _initialize(){var e;try{let t={},r="none";if(A()&&(t=Ue(window.location.href),this._isImplicitGrantCallback(t)?r="implicit":await this._isPKCECallback(t)&&(r="pkce")),A()&&this.detectSessionInUrl&&r!=="none"){let{data:s,error:n}=await this._getSessionFromURL(t,r);if(n){if(this._debug("#_initialize()","error detecting session from URL",n),it(n)){let l=(e=n.details)===null||e===void 0?void 0:e.code;if(l==="identity_already_exists"||l==="identity_not_found"||l==="single_identity_not_deletable")return{error:n}}return{error:n}}let{session:o,redirectType:a}=s;return this._debug("#_initialize()","detected session in URL",o,"redirect type",a),await this._saveSession(o),setTimeout(async()=>{a==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",o):await this._notifyAllSubscribers("SIGNED_IN",o)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(t){return h(t)?this._returnResult({error:t}):this._returnResult({error:new x("Unexpected error during initialization",t)})}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var t,r,s;try{let n=await f(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(r=(t=e?.options)===null||t===void 0?void 0:t.data)!==null&&r!==void 0?r:{},gotrue_meta_security:{captcha_token:(s=e?.options)===null||s===void 0?void 0:s.captchaToken}},xform:C}),{data:o,error:a}=n;if(a||!o)return this._returnResult({data:{user:null,session:null},error:a});let l=o.session,u=o.user;return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers("SIGNED_IN",l)),this._returnResult({data:{user:u,session:l},error:null})}catch(n){if(h(n))return this._returnResult({data:{user:null,session:null},error:n});throw n}}async signUp(e){var t,r,s;let n=null;try{let o;if("email"in e){let{email:_,password:w,options:d}=e,v=null,y=null;this.flowType==="pkce"&&([v,y,n]=await this._getCodeChallengeAndMethod()),o=await f(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(d?.emailRedirectTo,n),body:{email:_,password:w,data:(t=d?.data)!==null&&t!==void 0?t:{},gotrue_meta_security:{captcha_token:d?.captchaToken},code_challenge:v,code_challenge_method:y},xform:C})}else if("phone"in e){let{phone:_,password:w,options:d}=e;o=await f(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:_,password:w,data:(r=d?.data)!==null&&r!==void 0?r:{},channel:(s=d?.channel)!==null&&s!==void 0?s:"sms",gotrue_meta_security:{captcha_token:d?.captchaToken}},xform:C})}else throw new z("You must provide either an email or phone number and a password");let{data:a,error:l}=o;if(l||!a)return await U(this.storage,this.storageKey,n),this._returnResult({data:{user:null,session:null},error:l});let u=a.session,c=a.user;return a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",u)),this._returnResult({data:{user:c,session:u},error:null})}catch(o){if(await U(this.storage,this.storageKey,n),h(o))return this._returnResult({data:{user:null,session:null},error:o});throw o}}async signInWithPassword(e){try{let t;if("email"in e){let{email:n,password:o,options:a}=e;t=await f(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:n,password:o,gotrue_meta_security:{captcha_token:a?.captchaToken}},xform:De})}else if("phone"in e){let{phone:n,password:o,options:a}=e;t=await f(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:n,password:o,gotrue_meta_security:{captcha_token:a?.captchaToken}},xform:De})}else throw new z("You must provide either an email or phone number and a password");let{data:r,error:s}=t;if(s)return this._returnResult({data:{user:null,session:null},error:s});if(!r||!r.session||!r.user){let n=new K;return this._returnResult({data:{user:null,session:null},error:n})}return r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers("SIGNED_IN",r.session)),this._returnResult({data:Object.assign({user:r.user,session:r.session},r.weak_password?{weakPassword:r.weak_password}:null),error:s})}catch(t){if(h(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async signInWithOAuth(e){var t,r,s,n;return await this._handleProviderSignIn(e.provider,{redirectTo:(t=e.options)===null||t===void 0?void 0:t.redirectTo,scopes:(r=e.options)===null||r===void 0?void 0:r.scopes,queryParams:(s=e.options)===null||s===void 0?void 0:s.queryParams,skipBrowserRedirect:(n=e.options)===null||n===void 0?void 0:n.skipBrowserRedirect})}async exchangeCodeForSession(e,t){return await this.initializePromise,this.lock!=null?this._acquireLock(this.lockAcquireTimeout,async()=>this._exchangeCodeForSession(e,t)):this._exchangeCodeForSession(e,t)}async signInWithWeb3(e){let{chain:t}=e;switch(t){case"ethereum":return await this.signInWithEthereum(e);case"solana":return await this.signInWithSolana(e);default:throw new Error(`@supabase/auth-js: Unsupported chain "${t}"`)}}async signInWithEthereum(e){var t,r,s,n,o,a,l,u,c,_,w;let d,v;if("message"in e)d=e.message,v=e.signature;else{let{chain:y,wallet:b,statement:m,options:g}=e,p;if(A())if(typeof b=="object")p=b;else{let L=window;if("ethereum"in L&&typeof L.ethereum=="object"&&"request"in L.ethereum&&typeof L.ethereum.request=="function")p=L.ethereum;else throw new Error("@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.")}else{if(typeof b!="object"||!g?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");p=b}let S=new URL((t=g?.url)!==null&&t!==void 0?t:window.location.href),P=await p.request({method:"eth_requestAccounts"}).then(L=>L).catch(()=>{throw new Error("@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid")});if(!P||P.length===0)throw new Error("@supabase/auth-js: No accounts available. Please ensure the wallet is connected.");let R=Ke(P[0]),T=(r=g?.signInWithEthereum)===null||r===void 0?void 0:r.chainId;if(!T){let L=await p.request({method:"eth_chainId"});T=Tt(L)}let jt={domain:S.host,address:R,statement:m,uri:S.href,version:"1",chainId:T,nonce:(s=g?.signInWithEthereum)===null||s===void 0?void 0:s.nonce,issuedAt:(o=(n=g?.signInWithEthereum)===null||n===void 0?void 0:n.issuedAt)!==null&&o!==void 0?o:new Date,expirationTime:(a=g?.signInWithEthereum)===null||a===void 0?void 0:a.expirationTime,notBefore:(l=g?.signInWithEthereum)===null||l===void 0?void 0:l.notBefore,requestId:(u=g?.signInWithEthereum)===null||u===void 0?void 0:u.requestId,resources:(c=g?.signInWithEthereum)===null||c===void 0?void 0:c.resources};d=xt(jt),v=await p.request({method:"personal_sign",params:[It(d),R]})}try{let{data:y,error:b}=await f(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"ethereum",message:d,signature:v},!((_=e.options)===null||_===void 0)&&_.captchaToken?{gotrue_meta_security:{captcha_token:(w=e.options)===null||w===void 0?void 0:w.captchaToken}}:null),xform:C});if(b)throw b;if(!y||!y.session||!y.user){let m=new K;return this._returnResult({data:{user:null,session:null},error:m})}return y.session&&(await this._saveSession(y.session),await this._notifyAllSubscribers("SIGNED_IN",y.session)),this._returnResult({data:Object.assign({},y),error:b})}catch(y){if(h(y))return this._returnResult({data:{user:null,session:null},error:y});throw y}}async signInWithSolana(e){var t,r,s,n,o,a,l,u,c,_,w,d;let v,y;if("message"in e)v=e.message,y=e.signature;else{let{chain:b,wallet:m,statement:g,options:p}=e,S;if(A())if(typeof m=="object")S=m;else{let R=window;if("solana"in R&&typeof R.solana=="object"&&("signIn"in R.solana&&typeof R.solana.signIn=="function"||"signMessage"in R.solana&&typeof R.solana.signMessage=="function"))S=R.solana;else throw new Error("@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.")}else{if(typeof m!="object"||!p?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");S=m}let P=new URL((t=p?.url)!==null&&t!==void 0?t:window.location.href);if("signIn"in S&&S.signIn){let R=await S.signIn(Object.assign(Object.assign(Object.assign({issuedAt:new Date().toISOString()},p?.signInWithSolana),{version:"1",domain:P.host,uri:P.href}),g?{statement:g}:null)),T;if(Array.isArray(R)&&R[0]&&typeof R[0]=="object")T=R[0];else if(R&&typeof R=="object"&&"signedMessage"in R&&"signature"in R)T=R;else throw new Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");if("signedMessage"in T&&"signature"in T&&(typeof T.signedMessage=="string"||T.signedMessage instanceof Uint8Array)&&T.signature instanceof Uint8Array)v=typeof T.signedMessage=="string"?T.signedMessage:new TextDecoder().decode(T.signedMessage),y=T.signature;else throw new Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields")}else{if(!("signMessage"in S)||typeof S.signMessage!="function"||!("publicKey"in S)||typeof S!="object"||!S.publicKey||!("toBase58"in S.publicKey)||typeof S.publicKey.toBase58!="function")throw new Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");v=[`${P.host} wants you to sign in with your Solana account:`,S.publicKey.toBase58(),...g?["",g,""]:[""],"Version: 1",`URI: ${P.href}`,`Issued At: ${(s=(r=p?.signInWithSolana)===null||r===void 0?void 0:r.issuedAt)!==null&&s!==void 0?s:new Date().toISOString()}`,...!((n=p?.signInWithSolana)===null||n===void 0)&&n.notBefore?[`Not Before: ${p.signInWithSolana.notBefore}`]:[],...!((o=p?.signInWithSolana)===null||o===void 0)&&o.expirationTime?[`Expiration Time: ${p.signInWithSolana.expirationTime}`]:[],...!((a=p?.signInWithSolana)===null||a===void 0)&&a.chainId?[`Chain ID: ${p.signInWithSolana.chainId}`]:[],...!((l=p?.signInWithSolana)===null||l===void 0)&&l.nonce?[`Nonce: ${p.signInWithSolana.nonce}`]:[],...!((u=p?.signInWithSolana)===null||u===void 0)&&u.requestId?[`Request ID: ${p.signInWithSolana.requestId}`]:[],...!((_=(c=p?.signInWithSolana)===null||c===void 0?void 0:c.resources)===null||_===void 0)&&_.length?["Resources:",...p.signInWithSolana.resources.map(T=>`- ${T}`)]:[]].join(`
`);let R=await S.signMessage(new TextEncoder().encode(v),"utf8");if(!R||!(R instanceof Uint8Array))throw new Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");y=R}}try{let{data:b,error:m}=await f(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"solana",message:v,signature:F(y)},!((w=e.options)===null||w===void 0)&&w.captchaToken?{gotrue_meta_security:{captcha_token:(d=e.options)===null||d===void 0?void 0:d.captchaToken}}:null),xform:C});if(m)throw m;if(!b||!b.session||!b.user){let g=new K;return this._returnResult({data:{user:null,session:null},error:g})}return b.session&&(await this._saveSession(b.session),await this._notifyAllSubscribers("SIGNED_IN",b.session)),this._returnResult({data:Object.assign({},b),error:m})}catch(b){if(h(b))return this._returnResult({data:{user:null,session:null},error:b});throw b}}async _exchangeCodeForSession(e,t){let r=t?.flowId!=null,s=r?fe(t?.flowId):A()?fe(Ue(window.location.href)[q]):null;r&&!s&&this._debug("#_exchangeCodeForSession()","provided flowId is not a valid flow id",t?.flowId);let{verifier:n,flowId:o}=r&&!s?{verifier:null,flowId:null}:await _t(this.storage,this.storageKey,s),[a,l]=(n??"").split("/");try{if(!a&&this.flowType==="pkce")throw new ye;let{data:u,error:c}=await f(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:a},xform:C});if(await U(this.storage,this.storageKey,o),c)throw c;if(!u||!u.session||!u.user){let _=new K;return this._returnResult({data:{user:null,session:null,redirectType:null},error:_})}return u.session&&(await this._saveSession(u.session),await this._notifyAllSubscribers(l==="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",u.session)),this._returnResult({data:Object.assign(Object.assign({},u),{redirectType:l??null}),error:c})}catch(u){if(await U(this.storage,this.storageKey,o),h(u))return this._returnResult({data:{user:null,session:null,redirectType:null},error:u});throw u}}async signInWithIdToken(e){try{let{options:t,provider:r,token:s,access_token:n,nonce:o}=e,a=await f(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:r,id_token:s,access_token:n,nonce:o,gotrue_meta_security:{captcha_token:t?.captchaToken}},xform:C}),{data:l,error:u}=a;if(u)return this._returnResult({data:{user:null,session:null},error:u});if(!l||!l.session||!l.user){let c=new K;return this._returnResult({data:{user:null,session:null},error:c})}return l.session&&(await this._saveSession(l.session),await this._notifyAllSubscribers("SIGNED_IN",l.session)),this._returnResult({data:l,error:u})}catch(t){if(h(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async signInWithOtp(e){var t,r,s,n,o;let a=null;try{if("email"in e){let{email:l,options:u}=e,c=null,_=null;this.flowType==="pkce"&&([c,_,a]=await this._getCodeChallengeAndMethod());let{error:w}=await f(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:l,data:(t=u?.data)!==null&&t!==void 0?t:{},create_user:(r=u?.shouldCreateUser)!==null&&r!==void 0?r:!0,gotrue_meta_security:{captcha_token:u?.captchaToken},code_challenge:c,code_challenge_method:_},redirectTo:this._maybeAppendFlowIdToRedirect(u?.emailRedirectTo,a)});return this._returnResult({data:{user:null,session:null},error:w})}if("phone"in e){let{phone:l,options:u}=e,{data:c,error:_}=await f(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:l,data:(s=u?.data)!==null&&s!==void 0?s:{},create_user:(n=u?.shouldCreateUser)!==null&&n!==void 0?n:!0,gotrue_meta_security:{captcha_token:u?.captchaToken},channel:(o=u?.channel)!==null&&o!==void 0?o:"sms"}});return this._returnResult({data:{user:null,session:null,messageId:c?.message_id},error:_})}throw new z("You must provide either an email or phone number.")}catch(l){if(await U(this.storage,this.storageKey,a),h(l))return this._returnResult({data:{user:null,session:null},error:l});throw l}}async verifyOtp(e){var t,r;try{let s,n;"options"in e&&(s=(t=e.options)===null||t===void 0?void 0:t.redirectTo,n=(r=e.options)===null||r===void 0?void 0:r.captchaToken);let{data:o,error:a}=await f(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:n}}),redirectTo:s,xform:C});if(a)throw a;if(!o)throw new Error("An error occurred on token verification.");let l=o.session,u=o.user;return l?.access_token&&(await this._saveSession(l),await this._notifyAllSubscribers(e.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",l)),this._returnResult({data:{user:u,session:l},error:null})}catch(s){if(h(s))return this._returnResult({data:{user:null,session:null},error:s});throw s}}async signInWithSSO(e){var t,r,s,n;let o=null;try{let a=null,l=null;this.flowType==="pkce"&&([a,l,o]=await this._getCodeChallengeAndMethod());let u=await f(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:this._maybeAppendFlowIdToRedirect((t=e.options)===null||t===void 0?void 0:t.redirectTo,o)}),!((r=e?.options)===null||r===void 0)&&r.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:a,code_challenge_method:l}),headers:this.headers,xform:Et});return!((s=u.data)===null||s===void 0)&&s.url&&A()&&!(!((n=e.options)===null||n===void 0)&&n.skipBrowserRedirect)&&window.location.assign(u.data.url),this._returnResult(u)}catch(a){if(await U(this.storage,this.storageKey,o),h(a))return this._returnResult({data:null,error:a});throw a}}async reauthenticate(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._reauthenticate()):await this._reauthenticate()}async _reauthenticate(){try{return await this._useSession(async e=>{let{data:{session:t},error:r}=e;if(r)throw r;if(!t)throw new k;let{error:s}=await f(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return this._returnResult({data:{user:null,session:null},error:s})})}catch(e){if(h(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async resend(e){let t=null;try{let r=`${this.url}/resend`;if("email"in e){let{email:s,type:n,options:o}=e,a=null,l=null;this.flowType==="pkce"&&([a,l,t]=await this._getCodeChallengeAndMethod());let{error:u}=await f(this.fetch,"POST",r,{headers:this.headers,body:{email:s,type:n,gotrue_meta_security:{captcha_token:o?.captchaToken},code_challenge:a,code_challenge_method:l},redirectTo:this._maybeAppendFlowIdToRedirect(o?.emailRedirectTo,t)});return u&&await U(this.storage,this.storageKey,t),this._returnResult({data:{user:null,session:null},error:u})}else if("phone"in e){let{phone:s,type:n,options:o}=e,{data:a,error:l}=await f(this.fetch,"POST",r,{headers:this.headers,body:{phone:s,type:n,gotrue_meta_security:{captcha_token:o?.captchaToken}}});return this._returnResult({data:{user:null,session:null,messageId:a?.message_id},error:l})}throw new z("You must provide either an email or phone number and a type")}catch(r){if(await U(this.storage,this.storageKey,t),h(r))return this._returnResult({data:{user:null,session:null},error:r});throw r}}async getSession(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>this._useSession(async e=>e)):await this._useSession(async e=>e)}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){let r=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),s=(async()=>(await r,await t()))();return this.pendingInLock.push((async()=>{try{await s}catch{}})()),s}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;let r=t();for(this.pendingInLock.push((async()=>{try{await r}catch{}})()),await r;this.pendingInLock.length;){let s=[...this.pendingInLock];await Promise.all(s),this.pendingInLock.splice(0,s.length)}return await r}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{let t=await this.__loadSession();return await e(t)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lock!=null&&!this.lockAcquired&&this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let e=null,t=await I(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",t),t!==null&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};let r=e.expires_at?e.expires_at*1e3-Date.now()<pe:!1;if(this._debug("#__loadSession()",`session has${r?"":" not"} expired`,"expires_at",e.expires_at),!r)return{data:{session:await this._hydrateSessionUser(e)},error:null};let{data:s,error:n}=await this._callRefreshToken(e.refresh_token);if(n){let o=await I(this.storage,this.storageKey);return o&&this._isValidSession(o)&&o.expires_at&&o.expires_at*1e3>Date.now()?this._returnResult({data:{session:await this._hydrateSessionUser(o)},error:null}):this._returnResult({data:{session:null},error:n})}return this._returnResult({data:{session:s},error:null})}finally{this._debug("#__loadSession()","end")}}async _hydrateSessionUser(e){if(this.userStorage){let t=await I(this.userStorage,this.storageKey+"-user");e.user=t?.user?t.user:Se()}if(this.storage.isServer&&e.user&&!e.user.__isUserNotAvailableProxy){let t={value:this.suppressGetSessionWarning};e.user=mt(e.user,t),t.value&&(this.suppressGetSessionWarning=!0)}return e}async getUser(e){if(e)return await this._getUser(e);await this.initializePromise;let t;return this.lock!=null?t=await this._acquireLock(this.lockAcquireTimeout,async()=>await this._getUser()):t=await this._getUser(),t.data.user&&(this.suppressGetSessionWarning=!0),t}async _getUser(e){try{return e?await f(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:W}):await this._useSession(async t=>{var r,s,n;let{data:o,error:a}=t;if(a)throw a;return!(!((r=o.session)===null||r===void 0)&&r.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new k}:await f(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(n=(s=o.session)===null||s===void 0?void 0:s.access_token)!==null&&n!==void 0?n:void 0,xform:W})})}catch(t){if(h(t))return ue(t)&&await this._removeSession(),this._returnResult({data:{user:null},error:t});throw t}}async updateUser(e,t={}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._updateUser(e,t)):await this._updateUser(e,t)}async _updateUser(e,t={}){let r=null;try{return await this._useSession(async s=>{let{data:n,error:o}=s;if(o)throw o;if(!n.session)throw new k;let a=n.session,l=null,u=null;this.flowType==="pkce"&&e.email!=null&&([l,u,r]=await this._getCodeChallengeAndMethod());let{data:c,error:_}=await f(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t?.emailRedirectTo,r),body:Object.assign(Object.assign({},e),{code_challenge:l,code_challenge_method:u}),jwt:a.access_token,xform:W});if(_)throw _;return a.user=c.user,await this._saveSession(a),await this._notifyAllSubscribers("USER_UPDATED",a),this._returnResult({data:{user:a.user},error:null})})}catch(s){if(await U(this.storage,this.storageKey,r),h(s))return this._returnResult({data:{user:null},error:s});throw s}}async setSession(e){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._setSession(e)):await this._setSession(e)}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new k;let t=Date.now()/1e3,r=t,s=!0,n=null,{payload:o}=de(e.access_token);if(o.exp&&(r=o.exp,s=r<=t),s){let{data:a,error:l}=await this._callRefreshToken(e.refresh_token);if(l)return this._returnResult({data:{user:null,session:null},error:l});if(!a)return{data:{user:null,session:null},error:null};n=a}else{let{data:a,error:l}=await this._getUser(e.access_token);if(l)return this._returnResult({data:{user:null,session:null},error:l});n={access_token:e.access_token,refresh_token:e.refresh_token,user:a.user,token_type:"bearer",expires_in:r-t,expires_at:r},await this._saveSession(n),await this._notifyAllSubscribers("SIGNED_IN",n)}return this._returnResult({data:{user:n.user,session:n},error:null})}catch(t){if(h(t))return this._returnResult({data:{session:null,user:null},error:t});throw t}}async refreshSession(e){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._refreshSession(e)):await this._refreshSession(e)}async _refreshSession(e){try{return await this._useSession(async t=>{var r;if(!e){let{data:o,error:a}=t;if(a)throw a;e=(r=o.session)!==null&&r!==void 0?r:void 0}if(!e?.refresh_token)throw new k;let{data:s,error:n}=await this._callRefreshToken(e.refresh_token);return n?this._returnResult({data:{user:null,session:null},error:n}):s?this._returnResult({data:{user:s.user,session:s},error:null}):this._returnResult({data:{user:null,session:null},error:null})})}catch(t){if(h(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async _getSessionFromURL(e,t){var r;try{if(!A())throw new J("No browser detected.");if(e.error||e.error_description||e.error_code)throw new J(e.error_description||"Error in URL with unspecified error_description",{error:e.error||"unspecified_error",code:e.error_code||"unspecified_code"});switch(t){case"implicit":if(this.flowType==="pkce")throw new oe("Not a valid PKCE flow url.");break;case"pkce":if(this.flowType==="implicit")throw new J("Not a valid implicit grant flow url.");break;default:}if(t==="pkce"){if(this._debug("#_initialize()","begin","is PKCE flow",!0),!e.code)throw new oe("No code detected.");let{data:p,error:S}=await this._exchangeCodeForSession(e.code,{flowId:e[q]});if(S)throw S;let P=new URL(window.location.href);return P.searchParams.delete("code"),P.searchParams.delete(q),window.history.replaceState(window.history.state,"",P.toString()),{data:{session:p.session,redirectType:(r=p.redirectType)!==null&&r!==void 0?r:null},error:null}}let{provider_token:s,provider_refresh_token:n,access_token:o,refresh_token:a,expires_in:l,expires_at:u,token_type:c}=e;if(!o||!l||!a||!c)throw new J("No session defined in URL");let _=Math.round(Date.now()/1e3),w=parseInt(l),d=_+w;u&&(d=parseInt(u));let v=d-_;v*1e3<=$&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${v}s, should have been closer to ${w}s`);let y=d-w;_-y>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",y,d,_):_-y<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",y,d,_);let{data:b,error:m}=await this._getUser(o);if(m)throw m;let g={provider_token:s,provider_refresh_token:n,access_token:o,expires_in:w,expires_at:d,refresh_token:a,token_type:c,user:b.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),this._returnResult({data:{session:g,redirectType:e.type},error:null})}catch(s){if(h(s))return this._returnResult({data:{session:null,redirectType:null},error:s});throw s}}_isImplicitGrantCallback(e){return typeof this.detectSessionInUrl=="function"?this.detectSessionInUrl(new URL(window.location.href),e):!!(e.access_token||e.error||e.error_description||e.error_code)}async _isPKCECallback(e){if(!e.code)return!1;let t=fe(e[q]);return t&&await I(this.storage,X(this.storageKey,t))?!0:!!await I(this.storage,`${this.storageKey}-code-verifier`)}async signOut(e={scope:"global"}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._signOut(e)):await this._signOut(e)}async _signOut({scope:e="global"}={}){return await this._useSession(async t=>{var r;let s=async()=>{await this._removeSession()},{data:n,error:o}=t;if(o&&!ue(o))return e==="local"&&re(o)&&await s(),this._returnResult({error:o});let a=(r=n.session)===null||r===void 0?void 0:r.access_token,l=null,u=c=>{if(l)throw l.thrown;return c};if(e==="local")try{await s()}catch(c){l={thrown:c}}if(a){let{error:c}=await this.admin.signOut(a,e);if(c&&!(Ce(c)&&(c.status===404||c.status===401||c.status===403)||ue(c)))return u(this._returnResult({error:c}))}return e==="global"&&await s(),u(this._returnResult({error:null}))})}onAuthStateChange(e){let t=ut(),r={id:t,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,r),(async()=>(await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>{this._emitInitialSession(t)}):await this._emitInitialSession(t)))(),{data:{subscription:r}}}async _emitInitialSession(e){return await this._useSession(async t=>{var r,s;try{let{data:{session:n},error:o}=t;if(o)throw o;await((r=this.stateChangeEmitters.get(e))===null||r===void 0?void 0:r.callback("INITIAL_SESSION",n)),this._debug("INITIAL_SESSION","callback id",e,"session",n)}catch(n){if(await((s=this.stateChangeEmitters.get(e))===null||s===void 0?void 0:s.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",n),Pe(n))return;ue(n)||re(n)||Ce(n)&&(n.code==="refresh_token_not_found"||n.code==="refresh_token_already_used"||n.code==="session_expired")?console.warn(n):console.error(n)}})}async resetPasswordForEmail(e,t={}){let r=null,s=null,n=null;this.flowType==="pkce"&&([r,s,n]=await this._getCodeChallengeAndMethod(!0));try{return await f(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:r,code_challenge_method:s,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t.redirectTo,n)})}catch(o){if(await U(this.storage,this.storageKey,n),h(o))return this._returnResult({data:null,error:o});throw o}}async getUserIdentities(){var e;try{let{data:t,error:r}=await this.getUser();if(r)throw r;return this._returnResult({data:{identities:(e=t.user.identities)!==null&&e!==void 0?e:[]},error:null})}catch(t){if(h(t))return this._returnResult({data:null,error:t});throw t}}async linkIdentity(e){return"token"in e?this.linkIdentityIdToken(e):this.linkIdentityOAuth(e)}async linkIdentityOAuth(e){var t;let r=null;try{let{data:s,error:n}=await this._useSession(async o=>{var a,l,u,c,_;let{data:w,error:d}=o;if(d)throw d;let{url:v,flowId:y}=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:(a=e.options)===null||a===void 0?void 0:a.redirectTo,scopes:(l=e.options)===null||l===void 0?void 0:l.scopes,queryParams:(u=e.options)===null||u===void 0?void 0:u.queryParams,skipBrowserRedirect:!0});return r=y,await f(this.fetch,"GET",v,{headers:this.headers,jwt:(_=(c=w.session)===null||c===void 0?void 0:c.access_token)!==null&&_!==void 0?_:void 0})});if(n)throw n;return A()&&!(!((t=e.options)===null||t===void 0)&&t.skipBrowserRedirect)&&window.location.assign(s?.url),this._returnResult({data:{provider:e.provider,url:s?.url,flowId:r},error:null})}catch(s){if(h(s))return this._returnResult({data:{provider:e.provider,url:null,flowId:r},error:s});throw s}}async linkIdentityIdToken(e){return await this._useSession(async t=>{var r;try{let{error:s,data:{session:n}}=t;if(s)throw s;let{options:o,provider:a,token:l,access_token:u,nonce:c}=e,_=await f(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,jwt:(r=n?.access_token)!==null&&r!==void 0?r:void 0,body:{provider:a,id_token:l,access_token:u,nonce:c,link_identity:!0,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:C}),{data:w,error:d}=_;return d?this._returnResult({data:{user:null,session:null},error:d}):!w||!w.session||!w.user?this._returnResult({data:{user:null,session:null},error:new K}):(w.session&&(await this._saveSession(w.session),await this._notifyAllSubscribers("USER_UPDATED",w.session)),this._returnResult({data:w,error:d}))}catch(s){if(await U(this.storage,this.storageKey,null),h(s))return this._returnResult({data:{user:null,session:null},error:s});throw s}})}async unlinkIdentity(e){try{return await this._useSession(async t=>{var r,s;let{data:n,error:o}=t;if(o)throw o;return await f(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:(s=(r=n.session)===null||r===void 0?void 0:r.access_token)!==null&&s!==void 0?s:void 0})})}catch(t){if(h(t))return this._returnResult({data:null,error:t});throw t}}async _refreshAccessToken(e){let t="#_refreshAccessToken()";this._debug(t,"begin");try{let r=Date.now();return await dt(async s=>(s>0&&await ht(200*Math.pow(2,s-1)),this._debug(t,"refreshing attempt",s),await f(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:C})),(s,n)=>{let o=200*Math.pow(2,s);return n&&re(n)&&Date.now()+o-r<$})}catch(r){if(this._debug(t,"error",r),h(r))return this._returnResult({data:{session:null,user:null},error:r});throw r}finally{this._debug(t,"end")}}_isValidSession(e){return typeof e=="object"&&e!==null&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,t){let{url:r,flowId:s}=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",r),A()&&!t.skipBrowserRedirect&&window.location.assign(r),{data:{provider:e,url:r,flowId:s},error:null}}async _recoverAndRefresh(){var e,t;let r="#_recoverAndRefresh()";this._debug(r,"begin");try{let s=await I(this.storage,this.storageKey);if(s&&this.userStorage){let o=await I(this.userStorage,this.storageKey+"-user");!this.storage.isServer&&Object.is(this.storage,this.userStorage)&&!o&&(o={user:s.user},await N(this.userStorage,this.storageKey+"-user",o)),s.user=(e=o?.user)!==null&&e!==void 0?e:Se()}else if(s&&!s.user&&!s.user){let o=await I(this.storage,this.storageKey+"-user");o&&o?.user?(s.user=o.user,await O(this.storage,this.storageKey+"-user"),await N(this.storage,this.storageKey,s)):s.user=Se()}if(this._debug(r,"session from storage",s),!this._isValidSession(s)){this._debug(r,"session is not valid"),s!==null&&await this._removeSession();return}let n=((t=s.expires_at)!==null&&t!==void 0?t:1/0)*1e3-Date.now()<pe;if(this._debug(r,`session has${n?"":" not"} expired with margin of ${pe}s`),n){if(this.autoRefreshToken&&s.refresh_token){let{error:o}=await this._callRefreshToken(s.refresh_token);o&&(Pe(o)?this._debug(r,"refresh discarded by commit guard",o):this._debug(r,"refresh failed",o))}}else if(s.user&&s.user.__isUserNotAvailableProxy===!0)try{let{data:o,error:a}=await this._getUser(s.access_token);!a&&o?.user?(s.user=o.user,await this._saveSession(s),await this._notifyAllSubscribers("SIGNED_IN",s)):this._debug(r,"could not get user data, skipping SIGNED_IN notification")}catch(o){console.error("Error getting user data:",o),this._debug(r,"error getting user data, skipping SIGNED_IN notification",o)}else await this._notifyAllSubscribers("SIGNED_IN",s)}catch(s){this._debug(r,"error",s),re(s)?console.warn(s):console.error(s);return}finally{this._debug(r,"end")}}async _callRefreshToken(e){var t,r;if(!e)throw new k;if(this.refreshingDeferred)return this.refreshingDeferred.promise;if(this.lastRefreshFailure&&this.lastRefreshFailure.refreshToken===e&&Date.now()<this.lastRefreshFailure.expiresAt)return this._debug("#_callRefreshToken()","returning cached failure (cooldown active)"),this.lastRefreshFailure.result;let s="#_callRefreshToken()";this._debug(s,"begin");try{this.refreshingDeferred=new ce,this.refreshingDeferred.promise.then(void 0,()=>{});let n=await I(this.storage,this.storageKey),{data:o,error:a}=await this._refreshAccessToken(e);if(a)throw a;if(!o.session)throw new k;let l=await I(this.storage,this.storageKey);if(n!==null&&(l===null||l.refresh_token!==n.refresh_token)){this._debug(s,"commit guard: storage changed since refresh started, discarding rotated tokens",{startedWith:"present",nowHolds:l?"replaced":"cleared"});let w={data:null,error:new ae};return this.refreshingDeferred.resolve(w),w}let c=this._sessionRemovalEpoch;if(await this._saveSession(o.session),this._sessionRemovalEpoch!==c){this._debug(s,"commit guard (post-save): _removeSession ran during _saveSession, undoing write"),await O(this.storage,this.storageKey),this.userStorage&&await O(this.userStorage,this.storageKey+"-user");let w={data:null,error:new ae};return this.refreshingDeferred.resolve(w),w}await this._notifyAllSubscribers("TOKEN_REFRESHED",o.session);let _={data:o.session,error:null};return this.lastRefreshFailure=null,this.refreshingDeferred.resolve(_),_}catch(n){if(this._debug(s,"error",n),h(n)){let o={data:null,error:n};if(!re(n)){let a=await I(this.storage,this.storageKey);!!(a?.expires_at&&a.expires_at*1e3>Date.now())?this._debug(s,"proactive refresh failed, access token still valid \u2014 preserving session"):await this._removeSession()}return this.lastRefreshFailure={refreshToken:e,result:o,expiresAt:Date.now()+Xe},(t=this.refreshingDeferred)===null||t===void 0||t.resolve(o),o}throw(r=this.refreshingDeferred)===null||r===void 0||r.reject(n),n}finally{this.refreshingDeferred=null,this._debug(s,"end")}}async _notifyAllSubscribers(e,t,r=!0){if(this._pendingInitNotifications!==null&&r){this._pendingInitNotifications.push({event:e,session:t,broadcast:r});return}let s=`#_notifyAllSubscribers(${e})`;this._debug(s,"begin",t,`broadcast = ${r}`);try{this.broadcastChannel&&r&&this.broadcastChannel.postMessage({event:e,session:t});let n=[],o=Array.from(this.stateChangeEmitters.values()).map(async a=>{try{await a.callback(e,t)}catch(l){n.push(l)}});if(await Promise.all(o),n.length>0){for(let a=0;a<n.length;a+=1)console.error(n[a]);throw n[0]}}finally{this._debug(s,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0;let t=Object.assign({},e),r=t.user&&t.user.__isUserNotAvailableProxy===!0;if(this.userStorage){!r&&t.user&&await N(this.userStorage,this.storageKey+"-user",{user:t.user});let s=Object.assign({},t);delete s.user;let n=Ne(s);await N(this.storage,this.storageKey,n)}else{let s=Ne(t);await N(this.storage,this.storageKey,s)}}async _removeSession(){this._sessionRemovalEpoch+=1,this._debug("#_removeSession()"),this.lastRefreshFailure=null,this.suppressGetSessionWarning=!1,await O(this.storage,this.storageKey),await wt(this.storage,this.storageKey),await O(this.storage,this.storageKey+"-user"),this.userStorage&&await O(this.userStorage,this.storageKey+"-user"),await this._notifyAllSubscribers("SIGNED_OUT",null)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");let e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&A()&&window?.removeEventListener&&window.removeEventListener("visibilitychange",e)}catch(t){console.error("removing visibilitychange callback failed",t)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");let e=setInterval(()=>this._autoRefreshTokenTick(),$);this.autoRefreshTicker=e,e&&typeof e=="object"&&typeof e.unref=="function"?e.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(e);let t=setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0);this.autoRefreshTickTimeout=t,t&&typeof t=="object"&&typeof t.unref=="function"?t.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(t)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");let e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e);let t=this.autoRefreshTickTimeout;this.autoRefreshTickTimeout=null,t&&clearTimeout(t)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async dispose(){var e;this._removeVisibilityChangedCallback(),await this._stopAutoRefresh(),(e=this.broadcastChannel)===null||e===void 0||e.close(),this.broadcastChannel=null,this.stateChangeEmitters.clear()}async _autoRefreshTokenTick(){if(this._debug("#_autoRefreshTokenTick()","begin"),this.lock!=null){try{await this._acquireLock(0,async()=>{try{let e=Date.now();try{return await this._useSession(async t=>{let{data:{session:r}}=t;if(!r||!r.refresh_token||!r.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}let s=Math.floor((r.expires_at*1e3-e)/$);this._debug("#_autoRefreshTokenTick()",`access token expires in ${s} ticks, a tick lasts ${$}ms, refresh threshold is ${te} ticks`),s<=te&&await this._callRefreshToken(r.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(e){if(e instanceof ke)this._debug("auto refresh token tick lock not available");else throw e}return}if(this.refreshingDeferred!==null){this._debug("#_autoRefreshTokenTick()","refresh already in flight, skipping");return}try{let e=Date.now();try{await this._useSession(async t=>{let{data:{session:r}}=t;if(!r||!r.refresh_token||!r.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}let s=Math.floor((r.expires_at*1e3-e)/$);this._debug("#_autoRefreshTokenTick()",`access token expires in ${s} ticks, a tick lasts ${$}ms, refresh threshold is ${te} ticks`),s<=te&&await this._callRefreshToken(r.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!A()||!window?.addEventListener)return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>{try{await this._onVisibilityChanged(!1)}catch(e){this._debug("#visibilityChangedCallback","error",e)}},window?.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){let t=`#_onVisibilityChanged(${e})`;if(this._debug(t,"visibilityState",document.visibilityState),document.visibilityState==="visible"){if(this.autoRefreshToken&&this._startAutoRefresh(),!e)if(await this.initializePromise,this.lock!=null)await this._acquireLock(this.lockAcquireTimeout,async()=>{if(document.visibilityState!=="visible"){this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()});else{if(document.visibilityState!=="visible"){this._debug(t,"visibilityState is no longer visible, skipping recovery");return}await this._recoverAndRefresh()}}else document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,r){let s=r?.redirectTo,n=null,o=null,a=null;this.flowType==="pkce"&&([n,o,a]=await this._getCodeChallengeAndMethod(),s=this._maybeAppendFlowIdToRedirect(s,a));let l=[`provider=${encodeURIComponent(t)}`];if(s&&l.push(`redirect_to=${encodeURIComponent(s)}`),r?.scopes&&l.push(`scopes=${encodeURIComponent(r.scopes)}`),n!=null&&o!=null){let u=new URLSearchParams({code_challenge:`${encodeURIComponent(n)}`,code_challenge_method:`${encodeURIComponent(o)}`});l.push(u.toString())}if(r?.queryParams){let u=new URLSearchParams(r.queryParams);l.push(u.toString())}return r?.skipBrowserRedirect&&l.push(`skip_http_redirect=${r.skipBrowserRedirect}`),{url:`${e}?${l.join("&")}`,flowId:a}}_maybeAppendFlowIdToRedirect(e,t){return!e||!t||!this.experimental.appendPkceFlowIdToRedirects?e??void 0:pt(e,t)}async _getCodeChallengeAndMethod(e=!1){return gt(this.storage,this.storageKey,e,t=>this._debug("#_getCodeChallengeAndMethod()","evicted oldest pending PKCE verifier slot",t))}async _unenroll(e){try{return await this._useSession(async t=>{var r;let{data:s,error:n}=t;return n?this._returnResult({data:null,error:n}):await f(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:(r=s?.session)===null||r===void 0?void 0:r.access_token})})}catch(t){if(h(t))return this._returnResult({data:null,error:t});throw t}}async _enroll(e){try{return await this._useSession(async t=>{var r,s;let{data:n,error:o}=t;if(o)return this._returnResult({data:null,error:o});let a=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType==="phone"?{phone:e.phone}:e.factorType==="totp"?{issuer:e.issuer}:{}),{data:l,error:u}=await f(this.fetch,"POST",`${this.url}/factors`,{body:a,headers:this.headers,jwt:(r=n?.session)===null||r===void 0?void 0:r.access_token});return u?this._returnResult({data:null,error:u}):(e.factorType==="totp"&&l.type==="totp"&&(!((s=l?.totp)===null||s===void 0)&&s.qr_code)&&(l.totp.qr_code=`data:image/svg+xml;utf-8,${l.totp.qr_code}`),this._returnResult({data:l,error:null}))})}catch(t){if(h(t))return this._returnResult({data:null,error:t});throw t}}async _verify(e){let t=async()=>{try{return await this._useSession(async r=>{var s;let{data:n,error:o}=r;if(o)return this._returnResult({data:null,error:o});let a=Object.assign({challenge_id:e.challengeId},"webauthn"in e?{webauthn:Object.assign(Object.assign({},e.webauthn),{credential_response:e.webauthn.type==="create"?Be(e.webauthn.credential_response):Ve(e.webauthn.credential_response)})}:{code:e.code}),{data:l,error:u}=await f(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:a,headers:this.headers,jwt:(s=n?.session)===null||s===void 0?void 0:s.access_token});return u?this._returnResult({data:null,error:u}):(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+l.expires_in},l)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",l),this._returnResult({data:l,error:u}))})}catch(r){if(h(r))return this._returnResult({data:null,error:r});throw r}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _challenge(e){let t=async()=>{try{return await this._useSession(async r=>{var s;let{data:n,error:o}=r;if(o)return this._returnResult({data:null,error:o});let a=await f(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:e,headers:this.headers,jwt:(s=n?.session)===null||s===void 0?void 0:s.access_token});if(a.error)return a;let{data:l}=a;if(l.type!=="webauthn")return{data:l,error:null};switch(l.webauthn.type){case"create":return{data:Object.assign(Object.assign({},l),{webauthn:Object.assign(Object.assign({},l.webauthn),{credential_options:Object.assign(Object.assign({},l.webauthn.credential_options),{publicKey:We(l.webauthn.credential_options.publicKey)})})}),error:null};case"request":return{data:Object.assign(Object.assign({},l),{webauthn:Object.assign(Object.assign({},l.webauthn),{credential_options:Object.assign(Object.assign({},l.webauthn.credential_options),{publicKey:Ge(l.webauthn.credential_options.publicKey)})})}),error:null}}})}catch(r){if(h(r))return this._returnResult({data:null,error:r});throw r}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _challengeAndVerify(e){let{data:t,error:r}=await this._challenge({factorId:e.factorId});return r?this._returnResult({data:null,error:r}):await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){var e;let{data:{user:t},error:r}=await this.getUser();if(r)return{data:null,error:r};let s={all:[],phone:[],totp:[],webauthn:[],recovery_code:[]};for(let n of(e=t?.factors)!==null&&e!==void 0?e:[])s.all.push(n),n.status==="verified"&&n.factor_type in s&&Array.isArray(s[n.factor_type])&&s[n.factor_type].push(n);return{data:s,error:null}}async _getAuthenticatorAssuranceLevel(e){var t,r,s,n;if(e)try{let{payload:d}=de(e),v=null;d.aal&&(v=d.aal);let y=v,{data:{user:b},error:m}=await this.getUser(e);if(m)return this._returnResult({data:null,error:m});((r=(t=b?.factors)===null||t===void 0?void 0:t.filter(S=>S.status==="verified"))!==null&&r!==void 0?r:[]).length>0&&(y="aal2");let p=d.amr||[];return{data:{currentLevel:v,nextLevel:y,currentAuthenticationMethods:p},error:null}}catch(d){if(h(d))return this._returnResult({data:null,error:d});throw d}let{data:{session:o},error:a}=await this.getSession();if(a)return this._returnResult({data:null,error:a});if(!o)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};let{payload:l}=de(o.access_token),u=null;l.aal&&(u=l.aal);let c=u;((n=(s=o.user.factors)===null||s===void 0?void 0:s.filter(d=>d.status==="verified"))!==null&&n!==void 0?n:[]).length>0&&(c="aal2");let w=l.amr||[];return{data:{currentLevel:u,nextLevel:c,currentAuthenticationMethods:w},error:null}}async _getRecoveryCodesStatus(){se(this.experimental);try{return await this._useSession(async e=>{var t;let{data:r,error:s}=e;if(s)return this._returnResult({data:null,error:s});let{data:n,error:o}=await f(this.fetch,"GET",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(t=r?.session)===null||t===void 0?void 0:t.access_token});return o?this._returnResult({data:null,error:o}):this._returnResult({data:n,error:null})})}catch(e){if(h(e))return this._returnResult({data:null,error:e});throw e}}async _generateRecoveryCodes(e){se(this.experimental);try{return await this._useSession(async t=>{var r;let{data:s,error:n}=t;if(n)return this._returnResult({data:null,error:n});let{data:o,error:a}=await f(this.fetch,"POST",`${this.url}/factors/recovery-codes`,{body:e?.friendlyName?{friendly_name:e.friendlyName}:void 0,headers:this.headers,jwt:(r=s?.session)===null||r===void 0?void 0:r.access_token});return a?this._returnResult({data:null,error:a}):this._returnResult({data:o,error:null})})}catch(t){if(h(t))return this._returnResult({data:null,error:t});throw t}}async _verifyRecoveryCode(e){se(this.experimental);let t=async()=>{try{return await this._useSession(async r=>{var s;let{data:n,error:o}=r;if(o)return this._returnResult({data:null,error:o});let{data:a,error:l}=await f(this.fetch,"POST",`${this.url}/factors/recovery-codes/verify`,{body:{code:e.code},headers:this.headers,jwt:(s=n?.session)===null||s===void 0?void 0:s.access_token});if(l)return this._returnResult({data:null,error:l});let u=Object.assign({expires_at:be(a.expires_in)},a);return await this._saveSession(u),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",u),this._returnResult({data:a,error:null})})}catch(r){if(h(r))return this._returnResult({data:null,error:r});throw r}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _regenerateRecoveryCodes(){se(this.experimental);try{return await this._useSession(async e=>{var t;let{data:r,error:s}=e;if(s)return this._returnResult({data:null,error:s});let{data:n,error:o}=await f(this.fetch,"POST",`${this.url}/factors/recovery-codes/regenerate`,{headers:this.headers,jwt:(t=r?.session)===null||t===void 0?void 0:t.access_token});return o?this._returnResult({data:null,error:o}):this._returnResult({data:n,error:null})})}catch(e){if(h(e))return this._returnResult({data:null,error:e});throw e}}async _unenrollRecoveryCodes(){se(this.experimental);try{return await this._useSession(async e=>{var t;let{data:r,error:s}=e;if(s)return this._returnResult({data:null,error:s});let{data:n,error:o}=await f(this.fetch,"DELETE",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(t=r?.session)===null||t===void 0?void 0:t.access_token});return o?this._returnResult({data:null,error:o}):this._returnResult({data:n,error:null})})}catch(e){if(h(e))return this._returnResult({data:null,error:e});throw e}}async _getAuthorizationDetails(e){try{return await this._useSession(async t=>{let{data:{session:r},error:s}=t;return s?this._returnResult({data:null,error:s}):r?await f(this.fetch,"GET",`${this.url}/oauth/authorizations/${e}`,{headers:this.headers,jwt:r.access_token,xform:n=>({data:n,error:null})}):this._returnResult({data:null,error:new k})})}catch(t){if(h(t))return this._returnResult({data:null,error:t});throw t}}async _approveAuthorization(e,t){try{return await this._useSession(async r=>{let{data:{session:s},error:n}=r;if(n)return this._returnResult({data:null,error:n});if(!s)return this._returnResult({data:null,error:new k});let o=await f(this.fetch,"POST",`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:s.access_token,body:{action:"approve"},xform:a=>({data:a,error:null})});return o.data&&o.data.redirect_url&&A()&&!t?.skipBrowserRedirect&&window.location.assign(o.data.redirect_url),o})}catch(r){if(h(r))return this._returnResult({data:null,error:r});throw r}}async _denyAuthorization(e,t){try{return await this._useSession(async r=>{let{data:{session:s},error:n}=r;if(n)return this._returnResult({data:null,error:n});if(!s)return this._returnResult({data:null,error:new k});let o=await f(this.fetch,"POST",`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:s.access_token,body:{action:"deny"},xform:a=>({data:a,error:null})});return o.data&&o.data.redirect_url&&A()&&!t?.skipBrowserRedirect&&window.location.assign(o.data.redirect_url),o})}catch(r){if(h(r))return this._returnResult({data:null,error:r});throw r}}async _listOAuthGrants(){try{return await this._useSession(async e=>{let{data:{session:t},error:r}=e;return r?this._returnResult({data:null,error:r}):t?await f(this.fetch,"GET",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:t.access_token,xform:s=>({data:s,error:null})}):this._returnResult({data:null,error:new k})})}catch(e){if(h(e))return this._returnResult({data:null,error:e});throw e}}async _revokeOAuthGrant(e){try{return await this._useSession(async t=>{let{data:{session:r},error:s}=t;return s?this._returnResult({data:null,error:s}):r?(await f(this.fetch,"DELETE",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:r.access_token,query:{client_id:e.clientId},noResolveJson:!0}),{data:{},error:null}):this._returnResult({data:null,error:new k})})}catch(t){if(h(t))return this._returnResult({data:null,error:t});throw t}}async fetchJwk(e,t={keys:[]}){let r=t.keys.find(a=>a.kid===e);if(r)return r;let s=Date.now();if(r=this.jwks.keys.find(a=>a.kid===e),r&&this.jwks_cached_at+st>s)return r;let{data:n,error:o}=await f(this.fetch,"GET",`${this.url}/.well-known/jwks.json`,{headers:this.headers});if(o)throw o;return!n.keys||n.keys.length===0||(this.jwks=n,this.jwks_cached_at=s,r=n.keys.find(a=>a.kid===e),!r)?null:r}async getClaims(e,t={}){try{let r=e;if(!r){let{data:d,error:v}=await this.getSession();if(v||!d.session)return this._returnResult({data:null,error:v});r=d.session.access_token}let{header:s,payload:n,signature:o,raw:{header:a,payload:l}}=de(r);if(!t?.allowExpired)try{vt(n.exp)}catch(d){throw new M(d instanceof Error?d.message:"JWT validation failed")}let u=!s.alg||s.alg.startsWith("HS")||!s.kid||!("crypto"in globalThis&&"subtle"in globalThis.crypto)?null:await this.fetchJwk(s.kid,t?.keys?{keys:t.keys}:t?.jwks);if(!u){let{error:d}=await this.getUser(r);if(d)throw d;return{data:{claims:n,header:s,signature:o},error:null}}let c=bt(s.alg),_=await crypto.subtle.importKey("jwk",u,c,!0,["verify"]);if(!await crypto.subtle.verify(c,_,o,lt(`${a}.${l}`)))throw new M("Invalid JWT signature");return{data:{claims:n,header:s,signature:o},error:null}}catch(r){if(h(r))return this._returnResult({data:null,error:r});throw r}}async signInWithPasskey(e){var t,r,s,n;try{if(!_e())return this._returnResult({data:null,error:new x("Browser does not support WebAuthn",null)});let{data:o,error:a}=await this._startPasskeyAuthentication({options:{captchaToken:(t=e?.options)===null||t===void 0?void 0:t.captchaToken}});if(a||!o)return this._returnResult({data:null,error:a});let l=Ge(o.options),u=(s=(r=e?.options)===null||r===void 0?void 0:r.signal)!==null&&s!==void 0?s:Ie.createNewAbortSignal(),{data:c,error:_}=await Je({publicKey:l,signal:u,mediation:(n=e?.options)===null||n===void 0?void 0:n.mediation});if(_||!c)return this._returnResult({data:null,error:_??new x("WebAuthn ceremony failed",null)});let w=Ve(c);return this._verifyPasskeyAuthentication({challengeId:o.challenge_id,credential:w})}catch(o){if(h(o))return this._returnResult({data:null,error:o});throw o}}async registerPasskey(e){var t,r;try{if(!_e())return this._returnResult({data:null,error:new x("Browser does not support WebAuthn",null)});let{data:s,error:n}=await this._startPasskeyRegistration();if(n||!s)return this._returnResult({data:null,error:n});let o=We(s.options),a=(r=(t=e?.options)===null||t===void 0?void 0:t.signal)!==null&&r!==void 0?r:Ie.createNewAbortSignal(),{data:l,error:u}=await ze({publicKey:o,signal:a});if(u||!l)return this._returnResult({data:null,error:u??new x("WebAuthn ceremony failed",null)});let c=Be(l);return this._verifyPasskeyRegistration({challengeId:s.challenge_id,credential:c})}catch(s){if(h(s))return this._returnResult({data:null,error:s});throw s}}async _startPasskeyRegistration(){try{return await this._useSession(async e=>{let{data:{session:t},error:r}=e;if(r)return this._returnResult({data:null,error:r});if(!t)return this._returnResult({data:null,error:new k});let{data:s,error:n}=await f(this.fetch,"POST",`${this.url}/passkeys/registration/options`,{headers:this.headers,jwt:t.access_token,body:{}});return n?this._returnResult({data:null,error:n}):this._returnResult({data:s,error:null})})}catch(e){if(h(e))return this._returnResult({data:null,error:e});throw e}}async _verifyPasskeyRegistration(e){try{return await this._useSession(async t=>{let{data:{session:r},error:s}=t;if(s)return this._returnResult({data:null,error:s});if(!r)return this._returnResult({data:null,error:new k});let{data:n,error:o}=await f(this.fetch,"POST",`${this.url}/passkeys/registration/verify`,{headers:this.headers,jwt:r.access_token,body:{challenge_id:e.challengeId,credential:e.credential}});return o?this._returnResult({data:null,error:o}):this._returnResult({data:n,error:null})})}catch(t){if(h(t))return this._returnResult({data:null,error:t});throw t}}async _startPasskeyAuthentication(e){var t;try{let{data:r,error:s}=await f(this.fetch,"POST",`${this.url}/passkeys/authentication/options`,{headers:this.headers,body:{gotrue_meta_security:{captcha_token:(t=e?.options)===null||t===void 0?void 0:t.captchaToken}}});return s?this._returnResult({data:null,error:s}):this._returnResult({data:r,error:null})}catch(r){if(h(r))return this._returnResult({data:null,error:r});throw r}}async _verifyPasskeyAuthentication(e){try{let{data:t,error:r}=await f(this.fetch,"POST",`${this.url}/passkeys/authentication/verify`,{headers:this.headers,body:{challenge_id:e.challengeId,credential:e.credential},xform:C});return r?this._returnResult({data:null,error:r}):(t.session&&(await this._saveSession(t.session),await this._notifyAllSubscribers("SIGNED_IN",t.session)),this._returnResult({data:t,error:null}))}catch(t){if(h(t))return this._returnResult({data:null,error:t});throw t}}async _listPasskeys(){try{return await this._useSession(async e=>{let{data:{session:t},error:r}=e;if(r)return this._returnResult({data:null,error:r});if(!t)return this._returnResult({data:null,error:new k});let{data:s,error:n}=await f(this.fetch,"GET",`${this.url}/passkeys`,{headers:this.headers,jwt:t.access_token,xform:o=>({data:o,error:null})});return n?this._returnResult({data:null,error:n}):this._returnResult({data:s,error:null})})}catch(e){if(h(e))return this._returnResult({data:null,error:e});throw e}}async _updatePasskey(e){try{return await this._useSession(async t=>{let{data:{session:r},error:s}=t;if(s)return this._returnResult({data:null,error:s});if(!r)return this._returnResult({data:null,error:new k});let{data:n,error:o}=await f(this.fetch,"PATCH",`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:r.access_token,body:{friendly_name:e.friendlyName}});return o?this._returnResult({data:null,error:o}):this._returnResult({data:n,error:null})})}catch(t){if(h(t))return this._returnResult({data:null,error:t});throw t}}async _deletePasskey(e){try{return await this._useSession(async t=>{let{data:{session:r},error:s}=t;if(s)return this._returnResult({data:null,error:s});if(!r)return this._returnResult({data:null,error:new k});let{error:n}=await f(this.fetch,"DELETE",`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:r.access_token,noResolveJson:!0});return n?this._returnResult({data:null,error:n}):this._returnResult({data:null,error:null})})}catch(t){if(h(t))return this._returnResult({data:null,error:t});throw t}}};xe.nextInstanceID={};var He=xe;var tr=He,Ye=tr;window.XFAuth=Ye;})();

(() => {
    'use strict';

    const INITIAL_CONFIG = window.WORKBENCH_CONFIG;
    // 图标路径来自 @tabler/icons 3.46.0，保持单文件离线可用。
    const ICONS = {
      video: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7 16v-3M11 16V8M15 16v-5M19 16V7"/>',
      diary: '<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v14M6 9h3M6 12h3M15 9h3M15 12h3"/>',
      home: '<path d="M5 12l-2 0l9 -9l9 9l-2 0"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"/><path d="M10 12h4v4h-4z"/>',
      today: '<path d="M11.5 21h-5.5a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v6"/><path d="M16 3v4M8 3v4M4 11h16"/><path d="M15 19l2 2l4 -4"/>',
      inbox: '<path d="M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/><path d="M4 13h3l3 3h4l3 -3h3"/>',
      content: '<path d="M4 4h6M14 4h6"/><path d="M4 10a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M14 10a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/>',
      skills: '<path d="M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6"/>',
      review: '<path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-11a1 1 0 0 1 -1 -1v-14a1 1 0 0 1 1 -1m3 0v18"/><path d="M13 8h2M13 12h2"/>',
      settings: '<path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065"/><path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/>',
      check: '<path d="M9 11l3 3l8 -8"/><path d="M20 12v6a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h9"/>',
      bulb: '<path d="M3 12h1M12 3v1M20 12h1M5.6 5.6l.7 .7M18.4 5.6l-.7 .7"/><path d="M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3"/><path d="M9.7 17h4.6"/>',
      hourglass: '<path d="M6.5 7h11M6.5 17h11"/><path d="M6 20v-2a6 6 0 1 1 12 0v2a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1M6 4v2a6 6 0 1 0 12 0v-2a1 1 0 0 0 -1 -1h-10a1 1 0 0 0 -1 1"/>',
      copy: '<path d="M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667z"/><path d="M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1"/>',
      install: '<path d="M12 3v12"/><path d="M8 11l4 4l4 -4"/><path d="M5 21h14a2 2 0 0 0 2 -2v-3M3 16v3a2 2 0 0 0 2 2"/>',
      wifi: '<path d="M12 18h.01M9.172 15.172a4 4 0 0 1 5.656 0M6.343 12.343a8 8 0 0 1 11.314 0M3.515 9.515c4.686 -4.687 12.284 -4.687 17 0"/>',
      arrowLeft: '<path d="M5 12h14M5 12l6 6M5 12l6 -6"/>',
      arrowRight: '<path d="M5 12h14M13 18l6 -6M13 6l6 6"/>',
      chevronUp: '<path d="M6 15l6 -6l6 6"/>',
      chevronDown: '<path d="M6 9l6 6l6 -6"/>'
    };
    const iconMarkup = name => `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.sparkles}</svg>`;
    function iconNode(name, className) {
      const node = create('span', className || '');
      node.innerHTML = iconMarkup(name);
      return node;
    }
    const MODULE_META = {
      home: { label: '首页', title: '个人工作台', kicker: '属于你的生活与工作中心', icon: 'home', color: '#df7440', bg: '#f6dfca' },
      today: { label: '今日', title: '今天要做什么', kicker: '只留下真正重要的事', icon: 'today', color: '#547b70', bg: '#dcece6' },
      inbox: { label: '收件箱', title: '灵感收件箱', kicker: '先收下来，再决定去哪', icon: 'inbox', color: '#6e7769', bg: '#e8ebdf' },
      content: { label: '内容', title: '内容生产看板', kicker: '让每一个想法看见进度', icon: 'content', color: '#b26a3d', bg: '#efe0c2' },
      skills: { label: 'Skills', title: 'Skill 地图', kicker: '你的 AI 能力工具箱', icon: 'skills', color: '#658477', bg: '#dfece7' },
      review: { label: '复盘', title: '每日复盘', kicker: '把今天好好收起来', icon: 'review', color: '#8c735e', bg: '#eee4d7' },
      diary: { label: '日记', title: '每日日记', kicker: '记录此刻的心情和想法', icon: 'diary', color: '#73659a', bg: '#e9e5f5' },
      settings: { label: '设置', title: '设置', kicker: '让工作台真正像你', icon: 'settings', color: '#77766f', bg: '#eceae4' }
    };
    const MODULE_IDS = ['home', 'today', 'inbox', 'content', 'skills', 'review', 'diary'];
    const CONTENT_STAGES = [
      { id: 'ideas', label: '灵感' }, { id: 'research', label: '待研究' },
      { id: 'drafting', label: '创作中' }, { id: 'review', label: '待发布' },
      { id: 'published', label: '已发布' }
    ];
    const TYPE_LABELS = { task: '任务', idea: '选题', spark: '灵感', resource: '资料', pending: '待确认' };
    let STORAGE_KEY = 'xindao-personal-workbench-v1:' + (INITIAL_CONFIG.instanceId || INITIAL_CONFIG.title);

    const $ = (selector, root = document) => root.querySelector(selector);
    const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    const nowISO = () => new Date().toISOString();
    const localDateKey = value => {
      if (!value) return '';
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return '';
      const offset = date.getTimezoneOffset() * 60000;
      return new Date(date.getTime() - offset).toISOString().slice(0, 10);
    };
    const todayKey = () => localDateKey(new Date());
    const formatDate = (value, options = {}) => new Intl.DateTimeFormat('zh-CN', options).format(new Date(value));

    function create(tag, className, text) {
      const element = document.createElement(tag);
      if (className) element.className = className;
      if (text !== undefined && text !== null) element.textContent = String(text);
      return element;
    }

    function makeButton(text, className, handler, label) {
      const button = create('button', 'button ' + (className || ''), text);
      button.type = 'button';
      if (label) button.setAttribute('aria-label', label);
      if (handler) button.addEventListener('click', handler);
      return button;
    }

    function defaultState() {
      return {
        version: 1,
        profile: { title: INITIAL_CONFIG.title, displayName: INITIAL_CONFIG.displayName, role: INITIAL_CONFIG.role },
        theme: INITIAL_CONFIG.theme || 'warm',
        enabledModules: [...new Set([...(INITIAL_CONFIG.modules || MODULE_IDS), 'diary'])],
        moduleOrder: MODULE_IDS.slice(),
        tasks: [],
        captures: [],
        contents: [],
        skills: [],
        reviews: [],
        diaries: [], videoReviews: [],
        wallpaperPaused: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        dayStartedAt: null,
        updatedAt: nowISO()
      };
    }

    function hydrate(candidate) {
      const base = defaultState();
      if (!candidate || typeof candidate !== 'object') return base;
      const previousOrder = Array.isArray(candidate.moduleOrder) ? candidate.moduleOrder : [];
      const order = [...new Set([...previousOrder, ...MODULE_IDS])].filter(id => MODULE_IDS.includes(id));
      const enabled = new Set(Array.isArray(candidate.enabledModules) ? candidate.enabledModules : base.enabledModules);
      enabled.add('home');
      if (!previousOrder.includes('diary') && !Array.isArray(candidate.diaries)) enabled.add('diary');
      return {
        ...base,
        ...candidate,
        profile: { ...base.profile, ...(candidate.profile || {}) },
        theme: ['warm', 'blue', 'mint'].includes(candidate.theme) ? candidate.theme : base.theme,
        wallpaperPaused: typeof candidate.wallpaperPaused === 'boolean' ? candidate.wallpaperPaused : base.wallpaperPaused,
        enabledModules: [...enabled].filter(id => MODULE_IDS.includes(id)),
        moduleOrder: order,
        diaries: Array.isArray(candidate.diaries) ? candidate.diaries.filter(d => d && typeof d.date === 'string' && typeof d.body === 'string') : [],
        videoReviews: Array.isArray(candidate.videoReviews) ? candidate.videoReviews.filter(v => v && typeof v.title === 'string' && v.snaps && typeof v.snaps === 'object') : [],
        tasks: Array.isArray(candidate.tasks) ? candidate.tasks : base.tasks,
        captures: Array.isArray(candidate.captures) ? candidate.captures : base.captures,
        contents: Array.isArray(candidate.contents) ? candidate.contents : base.contents,
        skills: Array.isArray(candidate.skills) ? candidate.skills : base.skills,
        reviews: Array.isArray(candidate.reviews) ? candidate.reviews : base.reviews
      };
    }

    let storageUnavailable = false;
    function loadState() {
      try { return hydrate(JSON.parse(localStorage.getItem(STORAGE_KEY))); }
      catch (_) { storageUnavailable = true; return defaultState(); }
    }

    let state = loadState();
    let currentView = 'home';
    let toastTimer;
    let deferredInstallPrompt = null;

    const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    const isIOSDevice = () => /iphone|ipad|ipod/i.test(navigator.userAgent);

    function installState() {
      if (!INITIAL_CONFIG.pwaEnabled) return { title: '当前是单文件备用版', detail: '它可以在电脑上双击使用，但不能作为 PWA 安装。请生成或打开软件版文件夹中的 index.html。', actionable: false };
      if (isStandalone()) return { title: '已经作为 App 运行', detail: '工作台已从桌面图标或独立窗口打开，在设置中可登录同步。', actionable: false };
      if (deferredInstallPrompt) return { title: '可以安装到当前设备', detail: '点击“安装个人工作台”，浏览器会创建桌面图标和独立窗口。', actionable: true };
      if (isIOSDevice()) return { title: '在 Safari 中添加到主屏幕', detail: '点击 Safari 底部的分享按钮，再选择“添加到主屏幕”。完成后从桌面图标打开。', actionable: true };
      return { title: '当前作为网页运行', detail: '如果浏览器支持安装，安装入口会自动出现。也可以在浏览器菜单中查找“安装应用”或“添加到主屏幕”。', actionable: false };
    }

    function syncInstallUI() {
      const info = installState();
      const topButton = $('#install-app-button');
      if (topButton) topButton.classList.toggle('visible', info.actionable && !isStandalone());
      const settingsButton = $('#settings-install-button');
      if (settingsButton) {
        settingsButton.disabled = !info.actionable || isStandalone();
        settingsButton.textContent = isStandalone() ? '已经安装' : '安装个人工作台';
      }
      const title = $('#install-status-title');
      const detail = $('#install-status-detail');
      if (title) title.textContent = info.title;
      if (detail) detail.textContent = info.detail;
    }

    async function requestInstall() {
      if (!INITIAL_CONFIG.pwaEnabled) return toast('当前是单文件备用版，请打开软件版地址后安装');
      if (isStandalone()) return toast('已经作为 App 运行');
      if (isIOSDevice() && !deferredInstallPrompt) {
        openPrefs('version');
        syncInstallUI();
        return toast('请按设置页提示添加到主屏幕');
      }
      if (!deferredInstallPrompt) {
        openPrefs('version');
        syncInstallUI();
        return toast('请在浏览器菜单中选择安装应用');
      }
      const prompt = deferredInstallPrompt;
      deferredInstallPrompt = null;
      await prompt.prompt();
      const choice = await prompt.userChoice;
      toast(choice.outcome === 'accepted' ? '安装已确认' : '已取消安装');
      syncInstallUI();
    }

    function saveState(silent=false) {
      if(account && blocked)return false;
      state.updatedAt = nowISO();
      try {
          const disk=account&&localStorage.getItem(STORAGE_KEY);
          if(disk&&disk!==lastSaved){
            const original=snapshot(hydrate(JSON.parse(lastSaved||'null')));
            const other=snapshot(hydrate(JSON.parse(disk)));
            const m=mergeData(original,snapshot(state),other);
            if(m.conflicts.length){
              localStorage.setItem(STORAGE_KEY+':collision',JSON.stringify(snapshot(state)));
              blocked=true;cloudStatus('多窗口冲突 · 请先导出当前备份再刷新');return false;
            }
            Object.assign(state,m.result);delayedTab=false;delayedView=true;
          }
          lastSaved=JSON.stringify(state); localStorage.setItem(STORAGE_KEY,lastSaved); storageUnavailable = false;
        if(!silent)queueChange(); }
      catch (_) { storageUnavailable = true; }
      window.__WORKBENCH_STATE__ = state;
      const warning = $('#storage-warning');
      if (warning) warning.hidden = !storageUnavailable;
      return !storageUnavailable;
    }

    function toast(message) {
      const element = $('#toast');
      element.textContent = message;
      element.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => element.classList.remove('show'), 2200);
    }

    function applyTheme() {
      document.documentElement.dataset.theme = state.theme;
      document.title = state.profile.title;
      $('#brand-title').textContent = state.profile.title;
    }

    function syncWallpaper() {
      const video = $('#wallpaper-video');
      const paused = Boolean(state.wallpaperPaused);
      const button = $('#wallpaper-toggle');
      button.setAttribute('aria-pressed', String(paused));
      button.setAttribute('aria-label', paused ? '播放动态壁纸' : '暂停动态壁纸');
      button.title = paused ? '播放动态壁纸' : '暂停动态壁纸';
      $('#wallpaper-toggle-label').textContent = paused ? '播放壁纸' : '暂停壁纸';
      $('#wallpaper-toggle-glyph').textContent = paused ? '▶' : 'Ⅱ';
      if (paused) video.pause();
      else {
        video.muted = true;
        const play = video.play();
        if (play && typeof play.catch === 'function') play.catch(() => {
          state.wallpaperPaused = true;
          saveState();
          syncWallpaper();
        });
      }
    }

    let openedDay=todayKey(), historyDay='', keepDiaryDay='';
    function taskDay(item){return localDateKey(item.completedAt)||localDateKey(item.createdAt)||'日期未知';}
    function previousTasks(){return state.tasks.filter(t=>t.done&&taskDay(t)!==todayKey());}
    function historyPanel(root){
      const records=previousTasks(),dates=[...new Set(records.map(taskDay))].sort().reverse();
      const card=panel('历史完成记录','按完成日期查看，跨天后仍保留。',true);
      card.box.id='past-tasks';
      const picker=create('select','select past-select');picker.setAttribute('aria-label','查看完成日期');
      picker.add(new Option('全部日期 · '+records.length+' 条',''));
      for(const d of dates)picker.add(new Option(d+' · '+records.filter(t=>taskDay(t)===d).length+' 条',d));
      if(!dates.includes(historyDay))historyDay='';
      picker.value=historyDay;picker.disabled=!dates.length;card.head.append(picker);
      const body=create('div','past-body');
      function draw(){
        body.replaceChildren();
        if(!dates.length)body.append(create('p','muted','今天完成的任务，明天会在这里显示。'));
        for(const d of dates){
          if(historyDay&&d!==historyDay)continue;
          const rows=records.filter(t=>taskDay(t)===d);
          const group=create('details','past-group');group.open=!!historyDay||d===dates[0];
          group.append(create('summary','',d+'　已完成 '+rows.length+' 条'));
          for(const r of rows)group.append(create('p','past-item','✓　'+r.text));
          body.append(group);
        }
      }
      picker.onchange=()=>{historyDay=picker.value;draw();};draw();card.box.append(body);
      root.append(spacer(),card.box);
    }
    function goToHistory(){
      showView('today');
      requestAnimationFrame(()=>document.getElementById('past-tasks')?.scrollIntoView({behavior:'instant',block:'start'}));
    }
    function refreshDay(){
      if(openedDay===todayKey())return;
      if(document.querySelector('dialog[open],.vid-inline,#view-root [data-xf-draft]')||document.activeElement?.matches('input,textarea,select'))return;
      openedDay=todayKey();historyDay='';keepDiaryDay='';
      if(['home','today','diary','review'].includes(currentView))renderCurrentView();
    }
    function watchDay(){
      setInterval(refreshDay,15000);
      window.addEventListener('focus',refreshDay);
      document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshDay();});
      document.addEventListener('focusout',()=>setTimeout(refreshDay,150));
    }

    function todayTasks() {
      return state.tasks.filter(t=>t.done?localDateKey(t.completedAt)===todayKey():!t.planDay||t.planDay<=todayKey()).sort(orderSlot);
    }

    function completedToday() {
      return state.tasks.filter(item => item.done && localDateKey(item.completedAt) === todayKey());
    }

    function dayHasStarted() {
      return localDateKey(state.dayStartedAt) === todayKey();
    }

    function visibleModules() {
      return state.moduleOrder.filter(id => state.enabledModules.includes(id));
    }

    function renderNav() {
      const nav = $('#nav');
      nav.replaceChildren();
      [...visibleModules(), 'settings'].forEach(id => {
        const meta = MODULE_META[id];
        const button = create('button', 'nav-button' + (currentView === id ? ' active' : ''));
        button.type = 'button';
        button.dataset.view = id;
        button.style.setProperty('--nav-color', meta.color);
        button.style.setProperty('--nav-bg', meta.bg);
        button.setAttribute('aria-current', currentView === id ? 'page' : 'false');
        button.append(iconNode(meta.icon, 'nav-icon'), create('span', '', meta.label));
        button.addEventListener('click', () => showView(id));
        nav.append(button);
      });
    }

    function showView(id) {
      closeDock();
      if(id!==currentView){weekMode=false;weekAnchor=planDate="";editingId=null;}
      if (id !== 'settings' && !state.enabledModules.includes(id)) id = 'home';
      if(id!=='diary')keepDiaryDay='';
      currentView = id;
      const meta = MODULE_META[id];
      $('#view-title').textContent = id === 'home' ? state.profile.title : meta.title;
      $('#view-kicker').textContent = meta.kicker;
      $('#page-icon').innerHTML = iconMarkup(meta.icon);
      $('#page-icon').style.color = meta.color;
      $('#page-icon').style.background = meta.bg;
      renderNav();
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const moduleNames={tasks:'今日任务',captures:'灵感收件箱',contents:'内容看板',videoReviews:'视频复盘',skills:'Skill 地图',reviews:'每日复盘',diaries:'每日日记',preferences:'个人设置',all:'全工作台'};
    function prefs(src){
      const {profile,theme,moduleOrder,enabledModules,wallpaperPaused}=src;
      return {profile:{title:profile.title,displayName:profile.displayName,role:profile.role},theme,moduleOrder,enabledModules,wallpaperPaused};
    }
    function moduleTools(root){
      const part=({home:'all',today:'tasks',inbox:'captures',content:contentPane==='video'?'videoReviews':'contents',skills:'skills',review:'reviews',diary:'diaries',settings:'preferences'})[currentView];
      if(!part)return;
      const bar=create('div','part-tools'),group=create('div','part-actions');
      const title=moduleNames[part],full=part==='all',pref=part==='preferences';
      const f=create('input');f.type='file';f.hidden=true;f.accept='.json,application/json';f.setAttribute('aria-label','选择'+title+' JSON');
      f.addEventListener('change',full?importData:async()=>{
        const file=f.files[0];f.value='';if(!file)return;
        try{
          const parsed=JSON.parse((await file.text()).replace(/^\uFEFF/,''));
          if(!bar.isConnected)return;
          if(parsed.module&&parsed.module!==part)throw Error('文件属于其他板块，请切换到对应板块导入');
          const src=parsed.state||parsed;
          if(pref){
            const p=prefs(parsed.data||src);
            if(!Object.values(p.profile).every(v=>typeof v==='string'&&v.trim())||!Array.isArray(p.moduleOrder)||!Array.isArray(p.enabledModules)||!['warm','mint','blue'].includes(p.theme)||typeof p.wallpaperPaused!=='boolean')throw Error('设置文件不完整');
            if(!confirm('替换当前设备的称呼、主题、壁纸播放状态和板块布局？账号、API 和业务记录不会改变。'))return;
            Object.assign(state,prefs(hydrate({...state,...p})));
            applyTheme();syncWallpaper();renderNav();
          }else{
            const records=parsed.module?parsed.data:src[part];
            if(!Array.isArray(records))throw Error('请选本板块导出的 JSON 或工作台完整备份');
            const byDate=part==='reviews'||part==='diaries';
            const index=r=>byDate?r.date:r.id;
            const existing=new Map(state[part].map(r=>[index(r),r]));
            const add=[];let diff=0,repeat=0;
            for(const [i,row] of records.entries()){
              const invalid=()=>{throw Error('第 '+(i+1)+' 条格式不正确，未导入任何记录');};
              if(!row||typeof row!=='object'||Array.isArray(row)||typeof index(row)!=='string'||!index(row).trim())invalid();
              if(byDate&&(!/^\d{4}-\d\d-\d\d$/.test(row.date)||localDateKey(row.date+'T12:00:00')!==row.date))invalid();
              const keys=({tasks:['text'],captures:['text'],contents:['title'],skills:['name','prompt'],diaries:['body'],reviews:['completed','blocked','tomorrow'],videoReviews:['title']})[part];
              if(keys.some(k=>typeof row[k]!=='string'))invalid();
              if(part==='contents'&&!CONTENT_STAGES.some(s=>s.id===row.stage))invalid();
              if(part==='videoReviews'&&(!row.snaps||typeof row.snaps!=='object'||Array.isArray(row.snaps)))invalid();
              if(part==='tasks'&&typeof row.done!=='boolean')invalid();
              const id=index(row);
              if(existing.has(id)){
                if(same(existing.get(id),row))repeat++;else diff++;
              }else{existing.set(id,row);add.push(row);}
            }
            const note=title+' · 新增 '+add.length+' 条，重复 '+repeat+' 条，冲突 '+diff+' 条。\n重复或冲突的记录将跳过，保留现有内容。';
            if(!add.length){alert(note);return;}
            if(!confirm(note+(account?'\n新增记录也会同步到当前账号。':'')+'\n确认导入？'))return;
            state[part]=[...state[part],...add];
            if(part==='videoReviews')clearReviewFilters();
          }
          const stored=saveState();renderCurrentView();toast(stored?title+'已导入':'仅本次打开有效，请立即导出备份');
        }catch(e){alert('无法导入。'+(e instanceof SyntaxError?'请检查 JSON 格式。':e.message));}
      });
      function downloadPart(){
        if(full)return exportData();
        const file={app:'xindao-personal-workbench',module:part,version:1,exportedAt:nowISO(),data:pref?prefs(state):state[part]};
        const a=create('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(file,null,2)],{type:'application/json'}));
        a.download=title+'-'+todayKey()+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
      }
      group.append(f,makeButton(full?'导入备份':pref?'导入设置':'导入 JSON','small',()=>{f.value='';f.click();}),makeButton(full?'完整备份':pref?'导出设置':'导出 JSON','small soft',downloadPart));
      bar.append(create('span','',title+(full||pref?'':' · '+state[part].length+' 条')),group);
      if(currentView==='content')root.querySelector('.production-switch').after(bar);
      else if(currentView==='home')root.append(bar);
      else root.prepend(bar);
    }


    function renderCurrentView() {
      const root = $('#view-root');
      root.replaceChildren();
      const renders = { home: renderHome, today: renderToday, inbox: renderInbox, content: renderContent, skills: renderSkills, review: renderReview, diary: renderDiary, settings: renderSettings };
      renders[currentView](root); moduleTools(root); if(currentView==='settings')organizePrefs(root);
    }

    function panel(title, subtitle, wide = false) {
      const box = create('section', 'panel' + (wide ? ' wide' : ''));
      const head = create('div', 'panel-head');
      const copy = create('div');
      copy.append(create('h3', '', title));
      if (subtitle) copy.append(create('p', '', subtitle));
      head.append(copy);
      box.append(head);
      return { box, head };
    }

    function statCard(value, label, icon, colors) {
      const card = create('div', 'stat');
      if (colors) {
        card.style.setProperty('--stat-bg', colors[0]);
        card.style.setProperty('--stat-ink', colors[1]);
      }
      const copy = create('div');
      copy.append(create('div', 'stat-value', value), create('div', 'stat-label', label));
      card.append(iconNode(icon, 'stat-icon'), copy);
      return card;
    }

    function renderHome(root) {
      const hour = new Date().getHours();
      const greeting = hour < 11 ? '早上好' : hour < 18 ? '下午好' : '晚上好';
      const hero = create('section', 'hero');
      const copy = create('div', 'hero-copy');
      copy.append(create('div', 'eyebrow', state.profile.role));
      copy.append(create('h2', '', `${greeting}，${state.profile.displayName}`));
      copy.append(create('p', '', '先确认今天从哪里开始，再慢慢向前。学习、创作与灵感，都在这里接住。'));
      const goals = INITIAL_CONFIG.focusAreas || [];
      if (goals.length) copy.append(create('div', 'hero-goal', '长期目标 · ' + goals.join(' / ')));
      const focusBox = create('div', 'hero-focus');
      const note = create('div', 'focus-note');
      const nextTask = todayTasks().find(item => !item.done);
      const visibleTasks = todayTasks();
      const nextStep = nextTask ? nextTask.text : (visibleTasks.length ? '今天的重点已经完成' : '先确认今天的一件小事');
      note.append(iconNode('today', 'focus-note-icon'), create('small', '', '现在从这里开始'), create('strong', '', nextStep));
      focusBox.append(note);
      copy.append(focusBox);
      const heroActions = create('div', 'hero-actions');
      heroActions.append(makeButton('确认今日任务', 'primary', () => showView('today')), makeButton('填写每日复盘', 'soft', () => showView('review')));
      if (state.enabledModules.includes('diary')) heroActions.append(makeButton('写日记', '', () => showView('diary')));
      heroActions.append(makeButton('AI 助手','soft',()=>openAIBox()));
      copy.append(heroActions);
      hero.append(copy);

      const done = completedToday().length;
      const activeContent = state.contents.filter(item => item.stage !== 'published').length;
      const reviewed = state.reviews.some(item => item.date === todayKey()) ? '已完成' : '待填写';
      const stats = create('section', 'stats');
      stats.append(
        statCard(`${done}/${visibleTasks.length}`, '今日任务', 'check', ['#d9e9f5', '#3d6887']),
        statCard(state.captures.length, '收件箱', 'bulb', ['#e3efea', '#587c70']),
        statCard(activeContent, '推进中的内容', 'hourglass', ['#f1e4c9', '#9b7040']),
        statCard(reviewed, '今日复盘', 'review', ['#eae6df', '#776e62'])
      );

      const grid = create('section', 'grid');
      const today = panel('今日三件事', '完成比堆满更重要');
      today.box.classList.add('home-today');
      const taskList = create('div', 'task-list');
      visibleTasks.slice().sort((a, b) => Number(a.done) - Number(b.done)).slice(0, 3).forEach(item => taskList.append(taskRow(item, true)));
      if (!visibleTasks.length) taskList.append(create('div', 'empty', '今天还没有任务，先选一件想推进的事'));
      today.box.append(taskList);
      if(previousTasks().length&&state.enabledModules.includes('today'))today.box.append(makeButton('查看历史完成记录 · '+previousTasks().length+' 条','soft small',goToHistory));
      today.head.append(makeButton('管理任务', 'small', () => showView('today')));

      const quick = panel('快速入口', '从下一步进入，不从工具开始');
      quick.box.classList.add('home-quick');
      const quickGrid = create('div', 'quick-grid');
      [
        ['bulb', '记一条灵感', '放进收件箱', 'inbox', '#e3efea', '#587c70'],
        ['content', '推进一篇内容', '打开生产看板', 'content', '#f1e4c9', '#9b7040'],
        ['skills', '找一个 Skill', '复制第一句调用', 'skills', '#f6dfca', '#b65c31'],
        ['review', '结束今天', '完成每日复盘', 'review', '#eae6df', '#776e62']
      ].forEach(([icon, title, desc, view, bg, ink]) => {
        const button = create('button', 'quick-card'); button.type = 'button';
        const iconWrap = iconNode(icon, 'quick-icon');
        iconWrap.style.setProperty('--quick-bg', bg);
        iconWrap.style.setProperty('--quick-ink', ink);
        button.append(iconWrap, create('strong', '', title), create('span', '', desc));
        button.addEventListener('click', () => showView(view)); quickGrid.append(button);
      });
      quick.box.append(quickGrid);

      const recent = panel('最近收集', '所有想法先落地，再决定去向', true);
      const captureList = create('div', 'capture-list');
      state.captures.slice(0, 4).forEach(item => captureList.append(captureRow(item, true)));
      if (!state.captures.length) captureList.append(create('div', 'empty', '收件箱还是空的，先记下一件刚刚想到的事'));
      recent.box.append(captureList);
      recent.head.append(makeButton('打开收件箱', 'small', () => showView('inbox')));
      grid.append(today.box, quick.box, recent.box);
      root.append(hero, stats, grid);
    }

    function taskRow(item, compact = false) {
      const row = create('div', 'task-item' + (item.done ? ' done' : ''));
      const check = create('input', 'task-check'); check.type = 'checkbox'; check.checked = Boolean(item.done); check.setAttribute('aria-label', `完成任务：${item.text}`);
      check.addEventListener('change', () => { item.done = check.checked; item.completedAt = check.checked ? nowISO() : null; saveState(); renderCurrentView(); });
      const copy = create('div', 'task-copy');
      copy.append(create('strong', '', item.text), create('span', '', taskWhen(item)));
      row.append(check, copy);
      if (!compact) {
        const actions = create('div', 'item-actions');
        actions.append(makeButton('编辑', 'small', () => editTask(item)), makeButton('删除', 'small danger', () => deleteTask(item.id)));
        row.append(actions);
      }
      return row;
    }

let weekAnchor='',weekMode=false,editingId=null,planDate='';
    function shiftDay(key,n){
      const d=new Date(key+'T12:00:00');d.setDate(d.getDate()+n);return localDateKey(d);
    }
    function minutes(s){return Number(s.slice(0,2))*60+Number(s.slice(3));}
    function orderSlot(a,b){return (a.startTime||'99').localeCompare(b.startTime||'99');}
    function taskWhen(t){
      return (t.planDay?(t.planDay<todayKey()&&!t.done?'逾期 · ':'')+t.planDay+'  '+(t.startTime?t.startTime+' – '+t.endTime:'全天')+' · ':'')+(Number(t.duration)||0)+' 分钟';
    }
    function editTask(item){
      editingId=item.id; planDate=item.planDay||'';renderCurrentView();focusPlan();
    }
    function focusPlan(){
      const f=document.querySelector('.plan-form');if(f){f.querySelector('input').focus();f.scrollIntoView({block:'center',behavior:'smooth'});}
    }
    function schedule(root,visibleTasks){
      const now=todayKey(),base=weekAnchor||now;
      const monday=shiftDay(base,-((new Date(base+'T12:00:00').getDay()+6)%7));
      const days=Array.from({length:7},(_,i)=>shiftDay(monday,i));
      const view=panel(weekMode?'每周时间表':'今日时间表',weekMode?monday+' 至 '+days[6]:now+' · 按开始时间排列',true);
      const nav=create('div','plan-nav');
      function change(mode,anchor){weekMode=mode;weekAnchor=anchor;renderCurrentView();}
      nav.append(makeButton('今天',weekMode?'soft small':'primary small',()=>change(false,'')),makeButton('周看板',weekMode?'primary small':'soft small',()=>change(true,base)));
      if(weekMode){
        nav.append(makeButton('‹ 上周','soft small',()=>change(true,shiftDay(base,-7))),makeButton('本周','soft small',()=>change(true,'')),makeButton('下周 ›','soft small',()=>change(true,shiftDay(base,7))));
      }
      view.box.append(nav);
      if(weekMode){
        const grid=create('div','plan-week');
        days.forEach((day,i)=>{
          const col=create('section','plan-col'+(day===now?' is-now':''));
          const rows=state.tasks.filter(t=>t.planDay===day).sort(orderSlot);
          col.append(makeButton('周'+'一二三四五六日'[i]+'  '+day.slice(5).replace('-','/')+' ＋','plan-day',()=>{editingId=null;planDate=day;renderCurrentView();focusPlan();},day+' 添加任务'));
          col.append(create('small','plan-total',rows.length?rows.length+' 项 · '+rows.reduce((s,t)=>s+Number(t.duration||0),0)+' 分钟':'暂无安排'));
          rows.forEach(t=>{
            const card=create('div','plan-card'+(t.done?' finished':''));
            const open=makeButton('','plan-open',()=>editTask(t));
            open.append(create('small','',t.startTime?t.startTime+'–'+t.endTime:'全天'),create('strong','',t.text));
            card.append(open,makeButton(t.done?'✓ 已完成':'标记完成','plan-check',()=>{t.done=!t.done;t.completedAt=t.done?nowISO():null;saveState();renderCurrentView();}));
            col.append(card);
          });
          grid.append(col);
        });
        view.box.append(grid,create('small','plan-help','左右滑动查看整周，点日期添加任务，点卡片修改时间。未排日期的任务保留在「今天」。'));
        requestAnimationFrame(()=>{
          const key=current?.planDay||planDate||base;
          const col=grid.children[days.indexOf(key)];
          if(col)grid.scrollLeft=col.getBoundingClientRect().left-grid.getBoundingClientRect().left+grid.scrollLeft-(grid.clientWidth-col.offsetWidth)/2;
        });
      }else{
        const list=create('div','task-list');
        for(const [title,rows] of [['已排时间',visibleTasks.filter(t=>t.planDay===now&&t.startTime)],['待重新安排',visibleTasks.filter(t=>!t.done&&t.planDay&&t.planDay<now)],['其他任务',visibleTasks.filter(t=>!t.planDay||(t.planDay===now&&!t.startTime)||(t.done&&t.planDay!==now))]]){
          if(rows.length)list.append(create('small','plan-help',title+' · '+rows.length));
          rows.forEach(t=>list.append(taskRow(t)));
        }
        if(!visibleTasks.length)list.append(create('div','empty','今天还没有安排，在下方添加第一件事'));
        view.box.append(list);
      }
      const current=state.tasks.find(t=>t.id===editingId);
      const add=panel(current?'编辑任务':'添加任务','只填日期可安排全天，日期留空则保留为待办',true);
      const form=create('form','plan-form');
      function input(label,type,value,placeholder=''){
        const f=field(label,'input',placeholder);f.control.type=type;f.control.value=value;form.append(f.wrap);return f.control;
      }
      const title=input('任务','text',current?.text||'','写下想推进的一件事');
      const date=input('日期','date',planDate||(!current?now:''));
      const start=input('开始','time',current?.startTime||''),end=input('结束','time',current?.endTime||'');
      const duration=input('预计分钟','number',current?.duration??30);duration.min=0;
      function refresh(){duration.readOnly=!!(start.value&&end.value);if(duration.readOnly)duration.value=Math.max(0,minutes(end.value)-minutes(start.value));}
      start.oninput=end.oninput=refresh;refresh();
      const submit=makeButton(current?'保存修改':'添加任务','primary');submit.type='submit';form.append(submit);
      form.append(makeButton('取消排期','soft small',()=>{date.value=start.value=end.value='';refresh();}));
      if(current)form.append(makeButton('取消编辑','soft small',()=>{editingId=null;planDate='';renderCurrentView();}),makeButton('删除任务','small danger',()=>{if(confirm('确认删除这项任务？')){editingId=null;planDate='';deleteTask(current.id);}}));
      form.onsubmit=e=>{
        e.preventDefault();const text=title.value.trim(),planDay=date.value,startTime=start.value,endTime=end.value;
        if(!text)return toast('先写下任务');
        if((startTime||endTime)&&(!planDay||!startTime||!endTime))return toast('请选择日期并填完整开始和结束时间');
        if(startTime&&endTime<=startTime)return toast('结束时间要晚于开始时间，跨天请拆为两项');
        if(startTime&&state.tasks.some(t=>t!==current&&t.planDay===planDay&&t.startTime&&t.startTime<endTime&&t.endTime>startTime)&&!confirm('这个时间段已有安排，仍要保存吗？'))return;
        const t=current||{id:uid(),done:false,completedAt:null,createdAt:nowISO()};
        Object.assign(t,{text,planDay,startTime,endTime,duration:startTime?minutes(endTime)-minutes(startTime):Number(duration.value)||0});
        if(!current)state.tasks.push(t);
        editingId=null;planDate='';saveState();change(!!planDay&&(weekMode||planDay!==now),planDay);toast('任务已保存');
      };
      const chips=create('div','task-chips');
      (INITIAL_CONFIG.taskTopics||[]).forEach(topic=>chips.append(makeButton(topic,'task-chip',()=>{title.value=topic;title.focus();})));
      add.box.append(chips,form);
      root.append(view.box,spacer(),add.box);
    }

    function deleteTask(id) {
      state.tasks = state.tasks.filter(item => item.id !== id); saveState(); renderCurrentView(); toast('任务已删除');
    }

    function renderToday(root) {
      const started = dayHasStarted();
      const progressPanel = panel('今日进度', started ? `开始于 ${formatDate(state.dayStartedAt, { hour: '2-digit', minute: '2-digit' })}` : '先定重点，再开始一天', true);
      const visibleTasks = todayTasks();
      const done = completedToday().length;
      const pending = visibleTasks.filter(item => !item.done);
      const percentage = visibleTasks.length ? Math.round(done / visibleTasks.length * 100) : 0;
      const metrics = create('div', 'metric-strip');
      metrics.append(metric(done, '今日完成'), metric(pending.length, '待推进'), metric(pending.reduce((sum, item) => sum + (Number(item.duration) || 0), 0) + 'm', '剩余预计'));
      const bar = create('div', 'progress'); const fill = create('span'); fill.style.width = percentage + '%'; bar.append(fill);
      progressPanel.box.append(metrics, create('div', '', ''), bar);
      progressPanel.head.append(makeButton(started ? '进入复盘' : '开始今天', 'soft', () => {
        if (!dayHasStarted()) { state.dayStartedAt = nowISO(); saveState(); toast('今天开始了，先推进第一件事'); renderCurrentView(); }
        else showView('review');
      }));

      if(previousTasks().length)progressPanel.box.append(makeButton('查看历史完成记录 · '+previousTasks().length+' 条','soft small',goToHistory));
      root.append(progressPanel.box,spacer());
      schedule(root,visibleTasks);
      historyPanel(root);
    }

    function field(label, type, placeholder) {
      const wrap = create('div', 'field'); const labelNode = create('label', '', label);
      const control = create(type === 'textarea' ? 'textarea' : type === 'select' ? 'select' : 'input', type === 'textarea' ? 'textarea' : type === 'select' ? 'select' : 'input');
      control.id = 'field-' + uid(); labelNode.htmlFor = control.id;
      if (placeholder) control.placeholder = placeholder;
      wrap.append(labelNode, control); return { wrap, control, label: labelNode };
    }

    function spacer() { const space = create('div'); space.style.height = '18px'; return space; }
    function metric(value, label) { const box = create('div', 'metric'); box.append(create('strong', '', value), create('span', '', label)); return box; }

    function captureRow(item, compact = false) {
      const row = create('div', 'capture-item');
      const badge = create('span', 'tag', TYPE_LABELS[item.type] || '记录');
      const copy = create('div', 'capture-copy'); copy.append(create('strong', '', item.text));
      const metaParts = [formatDate(item.createdAt, { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })];
      if (item.link) metaParts.push(item.link); copy.append(create('span', '', metaParts.join(' · ')));
      row.append(badge, copy);
      if (!compact) {
        const actions = create('div', 'item-actions');
        actions.append(makeButton('转任务', 'small', () => captureToTask(item)), makeButton('转内容', 'small', () => captureToContent(item)), makeButton('删除', 'small danger', () => deleteCapture(item.id)));
        row.append(actions);
      }
      return row;
    }

    function captureToTask(item) {
      state.tasks.push({ id: uid(), text: item.text, duration: 30, done: false, completedAt: null, createdAt: nowISO() });
      deleteCapture(item.id, false); saveState(); renderCurrentView(); toast('已转为今日任务');
    }
    function captureToContent(item) {
      state.contents.push({ id: uid(), title: item.text, platform: '待确定', stage: 'ideas', createdAt: nowISO() });
      deleteCapture(item.id, false); saveState(); renderCurrentView(); toast('已进入内容看板');
    }
    function deleteCapture(id, rerender = true) { state.captures = state.captures.filter(item => item.id !== id); saveState(); if (rerender) { renderCurrentView(); toast('记录已删除'); } }

    function renderInbox(root) {
      const add = panel('先收下来', '不要求完整，先让想法有地方落脚', true);
      const form = create('form', 'form-grid four');
      const textField = field('内容', 'input', '刚刚想到什么？');
      const typeField = field('类型', 'select');
      Object.entries(TYPE_LABELS).forEach(([value, label]) => { const option = create('option', '', label); option.value = value; typeField.control.append(option); });
      const linkField = field('相关链接', 'input', '可选'); linkField.control.type = 'url';
      const submit = makeButton('收进来', 'primary'); submit.type = 'submit';
      form.append(textField.wrap, typeField.wrap, linkField.wrap, submit);
      form.addEventListener('submit', event => {
        event.preventDefault(); const text = textField.control.value.trim(); if (!text) return toast('先写下一句话');
        state.captures.unshift({ id: uid(), text, type: typeField.control.value, link: linkField.control.value.trim(), createdAt: nowISO() });
        saveState(); renderCurrentView(); toast('已放进收件箱');
      }); add.box.append(form);

      const listPanel = panel('全部记录', '搜索、筛选，再决定它下一步去哪', true);
      const toolbar = create('div', 'toolbar'); const search = create('input', 'input'); search.placeholder = '搜索记录'; search.setAttribute('aria-label', '搜索灵感记录'); search.style.maxWidth = '260px';
      const filter = create('select', 'select'); filter.setAttribute('aria-label', '筛选灵感类型'); filter.style.maxWidth = '150px';
      [['all', '全部类型'], ...Object.entries(TYPE_LABELS)].forEach(([value, label]) => { const option = create('option', '', label); option.value = value; filter.append(option); });
      toolbar.append(search, filter); const list = create('div', 'capture-list');
      const draw = () => {
        list.replaceChildren(); const query = search.value.trim().toLowerCase();
        const items = state.captures.filter(item => (filter.value === 'all' || item.type === filter.value) && (!query || item.text.toLowerCase().includes(query)));
        items.forEach(item => list.append(captureRow(item)));
        if (!items.length) list.append(create('div', 'empty', state.captures.length ? '没有匹配的记录' : '收件箱还是空的'));
      };
      search.addEventListener('input', draw); filter.addEventListener('change', draw); draw();
      listPanel.box.append(toolbar, list); root.append(add.box, spacer(), listPanel.box);
    }

    function renderProductionBoard(root) {
      const published = state.contents.filter(item => item.stage === 'published');
      const metrics = create('div', 'metric-strip content-metrics');
      metrics.append(metric(state.contents.length, '全部内容'), metric(state.contents.length - published.length, '推进中'), metric(published.length, '累计已发布'));
      root.append(metrics);
      const add = panel('添加内容', '先用一句话记住要解决的问题', true);
      const form = create('form', 'form-grid');
      const titleField = field('内容标题或问题', 'input', '例如：怎么搭自己的个人工作台');
      const platformField = field('平台', 'input', '网文 / 公众号 / AI绘图 / 视频');
      const submit = makeButton('加入看板', 'primary'); submit.type = 'submit';
      form.append(titleField.wrap, platformField.wrap, submit);
      form.addEventListener('submit', event => {
        event.preventDefault(); const title = titleField.control.value.trim(); if (!title) return toast('先写下内容方向');
        state.contents.push({ id: uid(), title, platform: platformField.control.value.trim() || '待确定', stage: 'ideas', createdAt: nowISO() });
        saveState(); renderCurrentView(); toast('内容已加入看板');
      }); add.box.append(form);

      const boardPanel = panel('生产流程', '拖动卡片，或用左右按钮推进', true);
      const board = create('div', 'kanban');
      CONTENT_STAGES.forEach(stage => {
        const column = create('section', 'kanban-column'); column.dataset.stage = stage.id;
        const items = state.contents.filter(item => item.stage === stage.id);
        const head = create('div', 'column-head'); head.append(create('strong', '', stage.label), create('span', 'column-count', items.length));
        const stack = create('div', 'kanban-stack'); items.forEach(item => stack.append(contentCard(item)));
        column.append(head, stack);
        column.addEventListener('dragover', event => { event.preventDefault(); column.classList.add('dragover'); });
        column.addEventListener('dragleave', () => column.classList.remove('dragover'));
        column.addEventListener('drop', event => {
          event.preventDefault(); column.classList.remove('dragover'); const id = event.dataTransfer.getData('text/plain'); moveContentTo(id, stage.id);
        }); board.append(column);
      }); boardPanel.box.append(board); root.append(add.box, spacer(), boardPanel.box);
    }

    function contentCard(item) {
      const card = create('article', 'content-card'); card.draggable = true; card.dataset.id = item.id;
      card.addEventListener('dragstart', event => event.dataTransfer.setData('text/plain', item.id));
      card.append(create('strong', '', item.title), create('p', '', item.platform || '待确定'));
      const actions = create('div', 'button-row'); const index = CONTENT_STAGES.findIndex(stage => stage.id === item.stage);
      if (index > 0) {
        const back = makeButton('', 'small icon', () => moveContent(item.id, -1), '向前移动');
        back.innerHTML = iconMarkup('arrowLeft'); actions.append(back);
      }
      if (index < CONTENT_STAGES.length - 1) {
        const next = makeButton('', 'small icon', () => moveContent(item.id, 1), '向后移动');
        next.innerHTML = iconMarkup('arrowRight'); actions.append(next);
      }
      actions.append(makeButton('删除', 'small danger', () => { state.contents = state.contents.filter(entry => entry.id !== item.id); saveState(); renderCurrentView(); toast('内容已删除'); }));
      if (item.stage === 'published') {
        const linked = state.videoReviews.find(v => v.contentId === item.id);
        actions.prepend(makeButton(linked ? '查看视频复盘' : '录入视频数据', 'small soft', () => {
          contentPane = 'video';
          renderCurrentView();
          editVideo(linked, item);
        }));
      }
      card.append(actions); return card;
    }
    function moveContent(id, delta) {
      const item = state.contents.find(entry => entry.id === id); if (!item) return;
      const index = CONTENT_STAGES.findIndex(stage => stage.id === item.stage);
      moveContentTo(id, CONTENT_STAGES[Math.max(0, Math.min(CONTENT_STAGES.length - 1, index + delta))].id);
    }
    function moveContentTo(id, stage) {
      const item = state.contents.find(entry => entry.id === id);
      if (!item || !CONTENT_STAGES.some(entry => entry.id === stage)) return;
      if (item.stage !== stage) item.publishedAt = stage === 'published' ? nowISO() : null;
      item.stage = stage; saveState(); renderCurrentView();
    }

    function renderSkills(root) {
      const add = panel('添加 Skill 卡', '记录它适合做什么，以及第一句怎么调用', true);
      const form = create('form', 'form-grid four');
      const nameField = field('名称', 'input', '例如：选题研究');
      const categoryField = field('分类', 'input', '内容');
      const promptField = field('第一句调用', 'input', '请帮我……');
      const submit = makeButton('加入地图', 'primary'); submit.type = 'submit';
      form.append(nameField.wrap, categoryField.wrap, promptField.wrap, submit);
      form.addEventListener('submit', event => {
        event.preventDefault(); const name = nameField.control.value.trim(); const prompt = promptField.control.value.trim(); if (!name || !prompt) return toast('名称和第一句调用都要填写');
        state.skills.unshift({ id: uid(), name, category: categoryField.control.value.trim() || '其他', description: '自定义 Skill', prompt, favorite: false, sample: false });
        saveState(); renderCurrentView(); toast('Skill 已加入地图');
      }); add.box.append(form);

      const map = panel('我的 Skills', '只展示自己已安装或准备使用的 Skill；复制调用语后再自行发送', true);
      const toolbar = create('div', 'toolbar'); const search = create('input', 'input'); search.placeholder = '搜索 Skill、分类或用途'; search.setAttribute('aria-label', '搜索 Skill'); search.style.maxWidth = '320px';
      const favoriteOnly = makeButton('只看收藏', 'small'); let onlyFavorites = false;
      favoriteOnly.addEventListener('click', () => { onlyFavorites = !onlyFavorites; favoriteOnly.classList.toggle('soft', onlyFavorites); draw(); });
      toolbar.append(search, favoriteOnly); const grid = create('div', 'skill-grid');
      const draw = () => {
        grid.replaceChildren(); const query = search.value.trim().toLowerCase();
        const items = state.skills.filter(item => (!onlyFavorites || item.favorite) && (!query || [item.name, item.category, item.description].join(' ').toLowerCase().includes(query)));
        items.sort((a, b) => Number(b.favorite) - Number(a.favorite)).forEach(item => grid.append(skillCard(item)));
        if (!items.length) grid.append(create('div', 'empty', state.skills.length ? '没有匹配的 Skill' : '暂不预填 · 可以在上方添加已安装或准备展示的 Skill'));
      };
      search.addEventListener('input', draw); draw(); map.box.append(toolbar, grid); root.append(add.box, spacer(), map.box);
    }

    function skillCard(item) {
      const card = create('article', 'skill-card' + (item.favorite ? ' favorite' : ''));
      const badge = create('span', 'tag', item.category || '其他');
      card.append(badge, create('h4', '', item.name), create('p', '', item.description || '暂无说明'));
      if (item.sample) card.append(create('span', 'muted', '示例卡 · 不代表已经安装'));
      card.append(create('div', 'skill-prompt', item.prompt));
      const actions = create('div', 'item-actions');
      actions.append(makeButton('复制调用语', 'small primary', () => copyText(item.prompt), '复制调用语（只复制，不执行）'), makeButton(item.favorite ? '取消收藏' : '收藏', 'small', () => { item.favorite = !item.favorite; saveState(); renderCurrentView(); }));
      actions.append(makeButton('删除', 'small danger', () => { state.skills = state.skills.filter(entry => entry.id !== item.id); saveState(); renderCurrentView(); toast('Skill 卡已删除'); }));
      card.append(actions); return card;
    }

    async function copyText(text) {
      try { await navigator.clipboard.writeText(text); toast('调用语已复制，请自行发送以调用'); }
      catch (_) {
        const area = create('textarea'); area.value = text; area.style.position = 'fixed'; area.style.opacity = '0'; document.body.append(area); area.select();
        const copied = document.execCommand('copy'); area.remove();
        toast(copied ? '调用语已复制，请自行发送以调用' : '复制未成功，请选中调用语手动复制');
      }
    }

    function renderReview(root) {
      const today = todayKey(); const existing = state.reviews.find(item => item.date === today);
      const summary = panel('今天的数据', '今日按当天完成和发布时间统计；累计发布为当前已发布内容总数', true);
      const done = completedToday().length;
      const published = state.contents.filter(item => item.stage === 'published');
      const publishedToday = published.filter(item => localDateKey(item.publishedAt) === today).length;
      const metrics = create('div', 'metric-strip'); metrics.append(metric(done, '今日完成任务'), metric(publishedToday, '今日发布'), metric(published.length, '累计已发布'), metric(state.captures.length, '待处理灵感'));
      summary.box.append(metrics);

      const formPanel = panel(existing ? '更新今日复盘' : '结束今天', '三句话，把今天收好', true);
      const form = create('form'); const completed = field('今天完成了什么', 'textarea', '记录真正推进的事情');
      const blocked = field('什么事情卡住了', 'textarea', '没有也可以写“无”'); const tomorrow = field('明天最重要的一件事', 'textarea', '只写一件');
      completed.control.value = existing?.completed || ''; blocked.control.value = existing?.blocked || ''; tomorrow.control.value = existing?.tomorrow || '';
      [completed.wrap, blocked.wrap, tomorrow.wrap].forEach((wrap, index) => { if (index) wrap.style.marginTop = '12px'; form.append(wrap); });
      const submit = makeButton(existing ? '更新复盘' : '保存复盘', 'primary'); submit.type = 'submit'; submit.style.marginTop = '14px'; form.append(submit);
      form.addEventListener('submit', event => {
        event.preventDefault(); if (!completed.control.value.trim() || !tomorrow.control.value.trim()) return toast('至少写下完成事项和明日重点');
        const review = { id: existing?.id || uid(), date: today, completed: completed.control.value.trim(), blocked: blocked.control.value.trim(), tomorrow: tomorrow.control.value.trim(), savedAt: nowISO() };
        state.reviews = [review, ...state.reviews.filter(item => item.date !== today)]; saveState(); renderCurrentView(); toast('今天已经收好了');
      }); formPanel.box.append(form);

      const history = panel('历史复盘', '回头看时，只保留真正发生过的事', true); const list = create('div', 'review-list');
      state.reviews.forEach(item => {
        const row = create('article', 'review-item'); row.append(create('div', 'review-date', item.date));
        const body = create('div', 'review-body'); body.append(create('p', '', `完成：${item.completed}`), create('p', '', `卡点：${item.blocked || '无'}`), create('p', '', `明日：${item.tomorrow}`)); row.append(body); list.append(row);
      }); if (!state.reviews.length) list.append(create('div', 'empty', '还没有复盘记录'));
      history.box.append(list); root.append(summary.box, spacer(), formPanel.box, spacer(), history.box);
    }

    function renderSettings(root) {
      addCloud(root);aiSettings(root);
      const layout = create('div', 'settings-grid');
      const profile = panel('身份与主题', '让工作台看起来像你的，而不是模板');
      const form = create('form'); const title = field('工作台名称', 'input'); const name = field('显示姓名', 'input'); const role = field('身份或场景', 'input');
      title.control.value = state.profile.title; name.control.value = state.profile.displayName; role.control.value = state.profile.role;
      [title.wrap, name.wrap, role.wrap].forEach((wrap, index) => { if (index) wrap.style.marginTop = '11px'; form.append(wrap); });
      const save = makeButton('保存身份', 'primary'); save.type = 'submit'; save.style.marginTop = '13px'; form.append(save);
      form.addEventListener('submit', event => {
        event.preventDefault(); const values = [title.control.value.trim(), name.control.value.trim(), role.control.value.trim()]; if (values.some(value => !value)) return toast('三项都需要填写');
        state.profile = { title: values[0], displayName: values[1], role: values[2] }; saveState(); applyTheme(); toast('身份信息已保存');
      }); profile.box.append(form, spacer(), create('div', 'muted', '选择主题'));
      const themes = create('div', 'theme-grid');
      [
        { id: 'warm', name: '暖橙', colors: ['#fffdf9', '#d9652b', '#25221e'] },
        { id: 'blue', name: '雾蓝', colors: ['#fbfdff', '#4267a9', '#17243a'] },
        { id: 'mint', name: '薄荷', colors: ['#fcfefc', '#3f8066', '#1c2b25'] }
      ].forEach(theme => {
        const option = create('button', 'theme-option' + (state.theme === theme.id ? ' active' : '')); option.type = 'button';
        const swatches = create('div', 'swatches'); theme.colors.forEach(color => { const swatch = create('span', 'swatch'); swatch.style.background = color; swatches.append(swatch); });
        option.append(swatches, create('strong', '', theme.name)); option.addEventListener('click', () => { state.theme = theme.id; saveState(); applyTheme(); renderCurrentView(); toast('主题已切换'); }); themes.append(option);
      }); profile.box.append(themes);

      const modules = panel('导航模块', '隐藏不需要的入口，调整使用顺序'); const list = create('div', 'module-list');
      state.moduleOrder.forEach((id, index) => {
        const row = create('div', 'module-row'); const check = create('input'); check.type = 'checkbox'; check.checked = state.enabledModules.includes(id); check.disabled = id === 'home'; check.setAttribute('aria-label', `显示${MODULE_META[id].label}`);
        check.addEventListener('change', () => { state.enabledModules = check.checked ? [...new Set([...state.enabledModules, id])] : state.enabledModules.filter(item => item !== id); saveState(); renderNav(); toast('模块设置已保存'); });
        const label = create('span', 'module-label');
        label.append(iconNode(MODULE_META[id].icon), create('span', '', MODULE_META[id].label));
        const order = create('div', 'module-order');
        const up = makeButton('', 'small icon', () => moveModule(index, -1), '上移'); up.innerHTML = iconMarkup('chevronUp');
        const down = makeButton('', 'small icon', () => moveModule(index, 1), '下移'); down.innerHTML = iconMarkup('chevronDown');
        order.append(up, down);
        row.append(check, label, order); list.append(row);
      }); modules.box.append(list);

      layout.append(profile.box, modules.box); root.append(layout, spacer());
      const install = panel('安装到设备', '把这张工作台放到手机或电脑桌面', true);
      const installCopy = create('div', 'install-panel-copy');
      const installStatus = create('div', 'install-status');
      installStatus.innerHTML = iconMarkup('install');
      const installText = create('div');
      installText.append(create('strong', '', installState().title), create('span', '', installState().detail));
      installText.firstChild.id = 'install-status-title';
      installText.lastChild.id = 'install-status-detail';
      installStatus.append(installText);
      const installButton = makeButton('安装个人工作台', 'primary', requestInstall);
      installButton.id = 'settings-install-button';
      installCopy.append(installStatus, installButton, create('p', 'muted', '安装只改变打开方式，不会自动同步电脑与手机的数据。换设备前请先导出 JSON。'));
      install.box.append(installCopy);
      root.append(install.box, spacer());
      const data = panel('数据与备份', '请定期导出完整备份，妥善保管', true); const zone = create('div', 'data-zone');
      zone.append(makeButton('导出 JSON', 'primary', exportData));
      const importLabel = create('label', 'button file-button', '导入 JSON'); const fileInput = create('input'); fileInput.type = 'file'; fileInput.accept = 'application/json,.json'; fileInput.setAttribute('aria-label', '导入 JSON 备份'); fileInput.addEventListener('change', importData); importLabel.append(fileInput); zone.append(importLabel);
      zone.append(makeButton('恢复初始数据', 'danger', resetData)); data.box.append(zone, create('p', 'muted', '备份包含日记与视频复盘。登录后可跨设备同步，主题和布局保留在本机。'));
      root.append(data.box);
      syncInstallUI();
    }

    function moveModule(index, delta) {
      const next = index + delta; if (next < 0 || next >= state.moduleOrder.length) return;
      [state.moduleOrder[index], state.moduleOrder[next]] = [state.moduleOrder[next], state.moduleOrder[index]]; saveState(); renderNav(); renderCurrentView();
    }

    function exportData() {
      const payload = { app: 'xindao-personal-workbench', exportedAt: nowISO(), state };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const link = create('a');
      link.href = url; link.download = `${state.profile.title}-${todayKey()}.json`; document.body.append(link); link.click(); link.remove(); URL.revokeObjectURL(url); toast('备份已经导出');
    }

    function importData(event) {
      const file = event.target.files?.[0]; if (!file) return; const reader = new FileReader();
      reader.onload = () => {
        try {
          const payload = JSON.parse(String(reader.result)); const candidate = payload.state || payload;
          if (!candidate || candidate.version !== 1 || !Array.isArray(candidate.tasks)) throw new Error('格式不匹配');
          if (!window.confirm('导入会替换当前工作台数据。登录时也会同步替换云端记录。旧版备份中没有的日记和视频复盘将保留。确认继续？')) return;
          const next = hydrate(candidate);
          if (!Array.isArray(candidate.diaries)) next.diaries = state.diaries;
          if (!Array.isArray(candidate.videoReviews)) next.videoReviews = state.videoReviews;
          state = next; clearReviewFilters(); const saved = saveState(); applyTheme(); syncWallpaper(); showView('home');
          toast(saved ? '备份已导入' : '仅本次打开有效，请尽快导出备份');
        } catch (_) { toast('无法导入：请选择本工作台导出的 JSON'); }
        event.target.value = '';
      }; reader.readAsText(file);
    }

    function resetData() {
      if(account)return toast('请先退出账号，再重置本机空间');
      if (!window.confirm('确定恢复初始数据？当前浏览器里的任务、灵感、内容、Skill 卡、复盘、视频数据和日记都会被清空。')) return;
      state = defaultState(); clearReviewFilters(); saveState(); applyTheme(); syncWallpaper(); showView('home'); toast('已经恢复初始数据');
    }

    function updateClock() {
      $('#clock-pill').textContent = new Intl.DateTimeFormat('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
      $('#date-pill').textContent = formatDate(new Date(), { month: 'long', day: 'numeric', weekday: 'short' });
    }

        // 视频复盘：一条作品对应三种统计窗口，百分比按 0–100 保存。
    let contentPane = 'board';
    const periods = {auto:'自动选时点', raw:'原始记录', h24:'24 小时', h72:'72 小时'};
    const snapFields = {
      views:'播放量', likes:'点赞量', comments:'评论量', bounce2:'2秒跳出率', retention5:'5秒完播率',
      completion:'完播率', avgSeconds:'平均播放时长', favorites:'收藏量', shares:'分享量', visits:'主页访问量', followers:'新增粉丝'
    };
    const profileFields = {
      title:'作品', platform:'平台', published:'发布时间', duration:'总时长（秒）', series:'系列', emotion:'情绪类型',
      method:'制作方式', hook:'开头第一句话', firstFrame:'第一帧画面', cost:'制作耗时（分钟）',
      caption:'标题与文案', tags:'标签', reflection:'反思问题', improvement:'改进方向', variable:'下次只改一个变量'
    };
    const percentages = ['bounce2','retention5','completion'];
    const numericFields = new Set([...Object.keys(snapFields),'duration','cost']);
    const goals = [
      ['bounce2','2 秒跳出率',50,'%',true,'中位数'],
      ['retention5','5 秒完播率',25,'%',false,'中位数'],
      ['completion','完播率',10,'%',false,'中位数'],
      ['avgSeconds','平均播放时长',8,'秒',false,'均值'],
      ['likeRate','综合点赞率',4,'%',false,'加权'],
      ['views','单条播放量',500,'',false,'中位数']
    ];
    const vFilters = {};
    function clearReviewFilters(){
      Object.assign(vFilters,{query:'',window:'auto',platform:'',duration:'',view:'core',group:'',sort:'',dir:-1});
    }
    clearReviewFilters();
    const known = n => typeof n === 'number' && Number.isFinite(n);
    const vNumber = n => known(n) ? n.toLocaleString('zh-CN',{maximumFractionDigits:2}) : '—';
    const vPct = n => known(n) ? n.toFixed(2)+'%' : '—';
    const vRatio = (a,b) => known(a) && known(b) && b>0 ? a/b*100 : null;
    const vSum = nums => nums.length ? nums.reduce((a,b)=>a+b,0) : null;
    function vMedian(nums){
      if (!nums.length) return null;
      const ordered=nums.slice().sort((a,b)=>a-b), mid=Math.floor(ordered.length/2);
      return ordered.length%2 ? ordered[mid] : (ordered[mid-1]+ordered[mid])/2;
    }
    function parseMetric(key, value){
      const raw = String(value??'').trim();
      if (!raw || raw==='—' || raw==='-') return null;
      let text = raw.replace(/[，,]/g,'');
      if (percentages.includes(key)) text=text.replace(/[%％]$/,'');
      if (['avgSeconds','duration'].includes(key)) text=text.replace(/秒$|s$/i,'');
      if (key==='cost') text=text.replace(/分钟$/,'');
      const n = Number(text);
      if (!/^(?:\d+\.?\d*|\.\d+)$/.test(text) || !Number.isFinite(n) || n>Number.MAX_SAFE_INTEGER) throw Error('请填写非负数字');
      if (percentages.includes(key) && n>100) throw Error('百分比应在 0 到 100 之间');
      if (!percentages.includes(key) && !['avgSeconds','duration','cost'].includes(key) && !Number.isSafeInteger(n)) throw Error('计数应为整数');
      if (key==='duration' && n===0) throw Error('视频时长应大于 0 秒');
      return n;
    }
    function hasSnap(s){
      return !!s && Object.keys(snapFields).some(k=>known(s[k]));
    }
    function selectedSnapshot(v){
      const win = vFilters.window==='auto' ? (['h72','h24','raw'].find(k=>hasSnap(v.snaps[k])) || 'h24') : vFilters.window;
      const snap = v.snaps[win] || {};
      return {...v,...snap,win,likeRate:vRatio(snap.likes,snap.views),followRate:vRatio(snap.followers,snap.views),source:v};
    }
    function filteredVideos(){
      const {query,platform,duration,window:period}=vFilters;
      return state.videoReviews.map(selectedSnapshot).filter(r=>{
        if (period!=='auto' && !hasSnap(r.snaps[period])) return false;
        if (platform && (r.platform || '未填平台')!==platform) return false;
        if (duration && !known(r.duration)) return false;
        if (duration==='short' && r.duration>=15 || duration==='medium' && (r.duration<15 || r.duration>30) || duration==='long' && r.duration<=30) return false;
        return !query || Object.keys(profileFields).some(k=>String(r[k]||'').toLowerCase().includes(query.trim().toLowerCase()));
      });
    }
    function reportMetrics(rows){
      const values=k=>rows.map(v=>v[k]).filter(known);
      const likesBase=rows.filter(v=>known(v.likes) && known(v.views) && v.views>0);
      const avg=values('avgSeconds');
      const plays=values('views');
      return {total:vSum(plays), likes:vSum(values('likes')),comments:vSum(values('comments')),
        mean:plays.length?vSum(plays)/plays.length:null,views:vMedian(plays),
        likeRate:vRatio(vSum(likesBase.map(v=>v.likes)),vSum(likesBase.map(v=>v.views))),
        bounce2:vMedian(values('bounce2')),retention5:vMedian(values('retention5')),
        completion:vMedian(values('completion')),avgSeconds:avg.length?vSum(avg)/avg.length:null,
        count:k=>k==='likeRate'?likesBase.length:values(k).length};
    }
    function vSelect(label,opts,value,handler){
      const select=create('select','select');
      select.setAttribute('aria-label',label);
      Object.entries(opts).forEach(([key,text])=>select.add(new Option(text,key)));
      select.value=value;select.addEventListener('change',()=>handler(select.value));return select;
    }
    function renderContent(root){
      const strip=create('div','production-switch');
      strip.setAttribute('role','group');strip.setAttribute('aria-label','内容视图');
      for(const [id,title,icon] of [['board','生产看板','content'],['video','视频数据复盘','video']]){
        const btn=makeButton('', 'production-tab',()=>{contentPane=id;renderCurrentView();});
        btn.setAttribute('aria-pressed',String(id===contentPane));
        btn.append(iconNode(icon),create('span','',title));
        strip.append(btn);
      }
      root.append(strip);
      if(contentPane==='board') renderProductionBoard(root);else renderVideos(root);
    }
    function renderVideos(root){
      const suite=create('section','vid-suite');
      const head=create('header','vid-head');
      const title=create('div','vid-title');
      const jump=makeButton('查看明细 ↓','small vid-jump',()=>{
        data.scrollIntoView({block:'start'});
        $('.vid-scroll',data)?.focus({preventScroll:true});
      });
      title.append(create('h3','','视频数据复盘'),create('span','vid-count'),jump);
      const actions=create('div','vid-actions');
      const file=create('input');file.type='file';file.accept='.csv,.tsv,text/csv,text/tab-separated-values';file.hidden=true;
      file.setAttribute('aria-label','选择视频复盘 CSV');
      file.addEventListener('change',async()=>{ const source=file.files?.[0];file.value='';if(source) await importVideoFile(source); });
      const exportBtn=makeButton('导出 CSV','small',()=>exportVideos(filteredVideos().map(r=>r.source)));
      actions.append(makeButton('AI 复盘','soft small',aiVideo),file,makeButton('导入 CSV','small',()=>file.click()),exportBtn,makeButton('＋ 新增作品','primary small',()=>editVideo()));
      head.append(title,actions);
      const controls=create('div','vid-filter');
      const search=create('input','input');search.type='search';search.placeholder='搜索作品、标签、文案…';search.value=vFilters.query;search.setAttribute('aria-label','搜索视频复盘');
      search.addEventListener('input',()=>{vFilters.query=search.value;draw();});
      const platforms=[...new Set(state.videoReviews.map(v=>v.platform||'未填平台'))];
      if(!platforms.includes(vFilters.platform))vFilters.platform='';
      const set=k=>value=>{vFilters[k]=value;draw();};
      controls.append(search,vSelect('统计窗口',periods,vFilters.window,set('window')),
        vSelect('平台筛选',Object.fromEntries([['','所有平台'],...platforms.map(p=>[p,p])]),vFilters.platform,set('platform')),
        vSelect('时长筛选',{'':'全部时长',short:'＜ 15 秒',medium:'15–30 秒',long:'＞ 30 秒'},vFilters.duration,set('duration')),
        makeButton('重置筛选','small',()=>{clearReviewFilters();renderCurrentView();}));
      const overview=create('div','vid-overview');
      const data=create('div','vid-data');
      const periodNote=create('p','vid-period-note');
      const help=create('details','vid-info');help.append(create('summary','','统计口径与导入说明'),
        create('p','','每条作品只计一次。“自动选时点”依次优先选 72 小时、24 小时、原始记录。固定窗口只比较有该时点数据的作品。建议再按相近时长筛选。'),
        create('p','','综合点赞率只使用同时填写了点赞量与正播放量的作品，按总点赞 ÷ 总播放计算。其他指标忽略空值，真实的 0 会参与计算。六项门槛来自你的阶段目标。'),
        create('p','','导入 UTF-8 CSV 或 TSV。可上传配套历史表，也可以先下载模板再用飞书或 Excel 填写。百分比 15.16 代表 15.16%。导出包含筛选内作品的全部统计窗口，不含日记。'),
        makeButton('下载空白模板','small',()=>exportVideos([],true)));
      suite.append(head,controls,overview,periodNote,data,help);root.append(suite);
      function draw(){
        const rows=filteredVideos(), stats=reportMetrics(rows);
        $('.vid-count',title).textContent=rows.length+' / '+state.videoReviews.length+' 条';
        exportBtn.disabled=!rows.length;
        jump.hidden=!rows.length;
        overview.replaceChildren();data.replaceChildren();
        const totals=create('div','vid-totals');
        for(const [name,value] of [['总播放',stats.total],['总点赞',stats.likes],['总评论',stats.comments],['平均播放',stats.mean]]){
          const card=create('div','vid-total');
          card.append(create('span','',name),create('strong','',vNumber(value)));totals.append(card);
        }
        const summary=create('div','vid-goals');
        for(const [k,label,goal,unit,lower,kind] of goals){
          const val=stats[k],ok=known(val)&&(lower?val<=goal:val>=goal);
          const box=create('div','vid-goal'+(known(val)?ok?' reached':' testing':''));
          box.title=kind+' · '+stats.count(k)+' 条有效样本';
          const top=create('span','vid-goal-title',label);
          const judg=create('span','vid-goal-line');
          judg.append(create('span','',kind),create('span','',(lower?'≤ ':'≥ ')+goal+unit));
          const progress=create('div','vid-gauge'),fill=create('i');
          fill.style.width=(known(val)?Math.min(100,lower?(val===0?100:goal/val*100):val/goal*100):0)+'%';
          progress.append(fill);
          box.append(top,create('strong','',known(val)?unit==='%'?vPct(val):vNumber(val)+unit:'—'),judg,progress); summary.append(box);
        }
        overview.append(totals,summary);
        const windows=new Set(rows.filter(v=>hasSnap(v.snaps[v.win])).map(v=>v.win));
        periodNote.textContent=windows.has('raw') || windows.size>1 ? '含原始记录或不同统计时点。切换到 24 小时或 72 小时，可按相同窗口比较。' :
          '每条作品只计一次，空值不参与统计。点作品名编辑全部字段。';
        if(!rows.length){
          const empty=create('div','vid-empty');
          if(state.videoReviews.length) empty.append(create('strong','','没有符合条件的作品'),create('p','','可切换统计窗口，或重置筛选。'),makeButton('显示全部','small',()=>{clearReviewFilters();renderCurrentView();}));
          else empty.append(iconNode('video'),create('strong','','从一条已发布的视频开始'),create('p','','上传历史表，或从生产看板的“已发布”卡片直接录入。'),makeButton('导入历史表','soft small',()=>file.click()),makeButton('下载模板','small',()=>exportVideos([],true)));
          data.append(empty);return;
        }
        renderVideoTable(data,rows,draw);
      }
      draw();
    }

    const videoColumns = {
      core:['win','views','likes','likeRate','bounce2','retention5','completion','avgSeconds','comments','duration','published','observed'],
      interact:['win','views','likes','comments','favorites','shares','visits','followers','followRate','likeRate','platform'],
      creative:['series','emotion','method','hook','firstFrame','duration','cost','caption','tags','reflection','improvement','variable'],
      delta:['v24','v72','vGain','r24','r72','rGain','c24','c72','cGain','variable']
    };
    const columnNames={...profileFields,...snapFields,win:'统计窗口',observed:'统计时间',likeRate:'点赞率',followRate:'播放转粉率',
      v24:'24h 播放',v72:'72h 播放',vGain:'新增播放',r24:'24h 5秒完播',r72:'72h 5秒完播',rGain:'5秒变化',
      c24:'24h 完播',c72:'72h 完播',cGain:'完播变化',avgSeconds:'平均时长'};
    function columnValue(r,k){
      const match=/^([vrc])(24|72|Gain)$/.exec(k);
      if(!match) return r[k];
      const metric={v:'views',r:'retention5',c:'completion'}[match[1]];
      const a=r.snaps.h24?.[metric], b=r.snaps.h72?.[metric];
      if(match[2]==='Gain')return known(a)&&known(b)?b-a:null;
      return match[2]==='24'?a:b;
    }
    function cellDisplay(r,k){
      const val=columnValue(r,k);
      if(k==='win')return hasSnap(r.snaps[r.win]) ? periods[r.win] : '待录入';
      if(val==null || val==='') return '—';
      if([...percentages,'likeRate','followRate','r24','r72','c24','c72'].includes(k))return vPct(val);
      if(['rGain','cGain'].includes(k))return (val>0?'+':'')+vNumber(val)+' 个百分点';
      if(['avgSeconds','duration'].includes(k)) return vNumber(val)+' 秒';
      if(k==='cost')return vNumber(val)+' 分钟';
      return known(val)?vNumber(val):String(val);
    }
    function renderVideoTable(container,rows,draw){
      const tools=create('div','vid-tablebar');
      const switcher=create('div','vid-views');
      for (const [key,name] of Object.entries({core:'数据明细',interact:'互动转化',creative:'创作复盘',delta:'24h ↔ 72h'})){
        const button=makeButton(name,'small',()=>{vFilters.view=key;vFilters.sort='';draw();});
        button.setAttribute('aria-pressed',String(vFilters.view===key));switcher.append(button);
      }
      const groupBy=vSelect('分组方式',{'':'不分组',series:'按系列',method:'按制作方式',emotion:'按情绪',platform:'按平台'},vFilters.group,value=>{vFilters.group=value;draw();});
      tools.append(switcher,groupBy);
      const hint=create('p','vid-table-hint', vFilters.view==='delta' ? '同一作品的两个累计时点并排展示。留存与完播变化按百分点计算。':'左右滑动查看更多列。点表头排序，点作品名编辑，点数字直接修改。');
      const scroll=create('div','vid-scroll');scroll.tabIndex=0;scroll.setAttribute('aria-label','横向滚动查看视频复盘表');
      const table=create('table','vid-table');table.setAttribute('aria-label','视频复盘明细');
      const head=table.createTHead().insertRow();
      const keys=['title',...videoColumns[vFilters.view]];
      for(const k of keys){
        const th=create('th');th.scope='col';
        const active=vFilters.sort===k;
        const label=columnNames[k];
        const b=makeButton(label,'vid-sort',()=>{
          vFilters.dir=active?-vFilters.dir:-1;vFilters.sort=k;const offset=scroll.scrollLeft;draw();$('.vid-scroll',container).scrollLeft=offset;
        },'按'+label+'排序');
        b.append(create('span','',active?(vFilters.dir>0?' ↑':' ↓'):' ↕'));
        if (active) th.setAttribute('aria-sort',vFilters.dir>0?'ascending':'descending');
        th.append(b);head.append(th);
      }
      const groups=new Map();
      for(const r of rows){
        const group=vFilters.group?(r[vFilters.group]||'未填写'):'';
        if(!groups.has(group)) groups.set(group,[]);
        groups.get(group).push(r);
      }
      const body=table.createTBody();
      for (const [group,list] of groups){
        if(group){
          const stats=reportMetrics(list);
          const band=body.insertRow();band.className='vid-band';
          const cell=band.insertCell();cell.colSpan=keys.length;
          const summary=create('div');summary.append(create('strong','',group),create('span','',`${list.length} 条 · 播放 ${vNumber(stats.total)} · 点赞率 ${vPct(stats.likeRate)} · 完播中位数 ${vPct(stats.completion)}`));cell.append(summary);
        }
        if(vFilters.sort)list.sort((a,b)=>{
          const left=columnValue(a,vFilters.sort),right=columnValue(b,vFilters.sort);
          const missing=n=>n==null||n==='';
          if(missing(left)||missing(right)) return Number(missing(left))-Number(missing(right));
          return vFilters.dir*(known(left)&&known(right)?left-right:String(left).localeCompare(String(right),'zh-CN',{numeric:true}));
        });
        const maxViews=Math.max(1,...list.map(r=>r.views||0));
        for(const r of list){
          const tr=body.insertRow();
          const title=tr.insertCell(),open=makeButton('', 'vid-open',()=>editVideo(r.source), '编辑作品 '+r.title);
          open.append(create('strong','',r.title),create('small','',r.platform || r.series || r.method || r.published || '查看详情'));
          title.append(open);
          for(const k of keys.slice(1)){
            const cell=tr.insertCell(), val=columnValue(r,k), text=cellDisplay(r,k);
            if(k==='win'){
              cell.append(create('span','vid-window '+r.win,text));continue;
            }
            if(known(val) || numericFields.has(k))cell.classList.add('vid-number');
            if(k==='views' && known(val))cell.style.setProperty('--play',`${100*val/maxViews}%`);
            if(k==='views')cell.classList.add('vid-plays');
            const target=goals.find(g=>g[0]===k);
            if(target && known(val) && (target[4]?val<=target[2]:val>=target[2])) cell.classList.add('vid-good');
            if (numericFields.has(k)){
              const edit=makeButton(text,'vid-cell',()=>editInline(cell,r,k,draw,container,scroll),`修改${r.title}的${columnNames[k]}`);
              edit.dataset.record=r.id;edit.dataset.metric=k;
              cell.append(edit);
            }else{
              const item=create('span','vid-text',text);
              if (text.length>13) {item.title=text;cell.classList.add('vid-wide');}
              cell.append(item);
            }
          }
        }
      }
      scroll.append(table);container.append(tools,hint,scroll);
    }
    function editInline(cell,row,key,draw,container,scroll){
      const entry=row.source, target=Object.hasOwn(snapFields,key)?entry.snaps[row.win]:entry;
      const input=create('input','vid-inline');
      input.setAttribute('aria-label','输入'+columnNames[key]);
      input.inputMode='decimal';input.value=target?.[key]??'';
      cell.replaceChildren(input);input.focus();input.select();
      let finished=false;
      function finish(commit,nextField){
        if(finished) return;
        if(commit){
          try{
            const n=parseMetric(key,input.value);
            const dest=target || (entry.snaps[row.win]={});
            dest[key]=n;entry.updatedAt=nowISO();
            if(!saveState()) toast('浏览器无法保存，请导出备份');
          }catch(err){
            input.setCustomValidity(err.message);input.reportValidity();
            input.focus();return;
          }
        }
        finished=true;
        const x=scroll.scrollLeft,y=scroll.scrollTop;
        draw();
        const next=$('.vid-scroll',container);
        if(next){
          next.scrollLeft=x;next.scrollTop=y;
          if(nextField?.matches('.vid-cell')){
            const {record,metric}=nextField.dataset;
            const dest=Array.from(next.querySelectorAll('.vid-cell')).find(b=>b.dataset.record===record&&b.dataset.metric===metric);
            dest?.click();
          }
        }
      }
      input.addEventListener('input',()=>input.setCustomValidity(''));
      input.addEventListener('keydown',e=>{
        if(e.key==='Enter' || e.key==='Escape'){e.preventDefault();finish(e.key==='Enter');}
      });
      input.addEventListener('blur',e=>{if(!finished) finish(true,e.relatedTarget);});
    }

    function editVideo(existing, linked){
      if($('.vid-dialog'))return;
      const video=existing || {title:linked?.title || '',platform:linked?.platform==='待确定'?'':linked?.platform||'',
        contentId:linked?.id||'',published:linked?.publishedAt?formatDate(linked.publishedAt,{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}):'',snaps:{}};
      const dialog=create('dialog','vid-dialog');dialog.setAttribute('aria-labelledby','vid-editor-heading');
      const form=create('form','vid-edit');form.noValidate=true;
      const top=create('div','vid-dhead'), heading=create('h3','',existing?'编辑视频复盘':'新增作品');
      heading.id='vid-editor-heading';
      const close=makeButton('×','vid-close',cancel,'关闭编辑');
      top.append(heading,close);
      const body=create('div','vid-dbody');
      const foot=create('div','vid-dfoot');
      const error=create('p','vid-error');error.setAttribute('role','alert');
      const edits=[],choices={},snapBlocks={};
      let active=vFilters.window!=='auto'?vFilters.window:existing?selectedSnapshot(existing).win:'h24';
      let dirty=false;
      function addField(box,group,key,label,value,placeholder,large=false){
        const f=field(label,large?'textarea':'input',placeholder);
        const input=f.control;input.value=value??'';
        input.name=(group?group+'.':'')+key;
        input.autocomplete='off';
        if(numericFields.has(key)) input.inputMode='decimal';
        if(key==='title'){input.required=true;input.maxLength=180;}
        if(large)f.wrap.classList.add('vid-full-field');
        edits.push({group,key,label,input});box.append(f.wrap);
        return input;
      }
      function section(label,details=false,opened=false){
        const part=create(details?'details':'section','vid-edit-block');
        if(details)part.open=opened;
        part.append(create(details?'summary':'h4','',label));
        const grid=create('div','vid-fields');part.append(grid);body.append(part);return grid;
      }
      const profile=section('作品信息');
      const titleInput=addField(profile,null,'title','作品名称',video.title,'填写视频标题');
      addField(profile,null,'platform','平台',video.platform,'如 抖音、视频号');
      addField(profile,null,'published','发布时间',video.published,'如 12.06 22:19');
      addField(profile,null,'duration','视频总时长（秒）',video.duration,'如 25');
      const snapBox=create('section','vid-edit-block');
      const bar=create('div','vid-snapbar');bar.append(create('h4','','表现数据'));
      const tabs=create('div','vid-views');bar.append(tabs);snapBox.append(bar);
      const info=create('p','vid-subtext','分别填写各时点的累计值。百分比填 15.16 即 15.16%，未统计的项目留空。');
      snapBox.append(info);body.append(snapBox);
      function choose(group){
        active=group;
        for(const [key,btn] of Object.entries(choices)){
          btn.setAttribute('aria-pressed',String(key===group));
          snapBlocks[key].hidden=key!==group;
        }
      }
      for (const group of ['raw','h24','h72']){
        choices[group]=makeButton(periods[group],'small',()=>choose(group));
        tabs.append(choices[group]);
        const data=video.snaps[group]||{};
        const grid=create('div','vid-fields vid-metrics');
        snapBlocks[group]=grid;snapBox.append(grid);
        for(const [k,name] of Object.entries(snapFields)){
          const label=name+(percentages.includes(k)?'（%）':k==='avgSeconds'?'（秒）':'');
          addField(grid,group,k,label,data[k],'—');
        }
        addField(grid,group,'observed','统计时间',data.observed,'可选，保留原日期');
        const status=create('div','vid-form-stats');
        grid.append(status);
        function recalc(){
          const value=k=>{try{return parseMetric(k,form.elements.namedItem(group+'.'+k)?.value??grid.querySelector(`[name="${group}.${k}"]`).value);}catch{return null;}};
          status.textContent=`点赞率 ${vPct(vRatio(value('likes'),value('views')))}　·　播放转粉率 ${vPct(vRatio(value('followers'),value('views')))}`;
        }
        recalc();grid.addEventListener('input',recalc);
      }
      choose(active);
      const analysis=section('复盘与下一次实验');
      for(const [k,placeholder] of [['reflection','哪一段流失最多？'],['improvement','下一版具体怎么改？'],['variable','如 只改开头第一句话']])
        addField(analysis,null,k,profileFields[k],video[k],placeholder,true);
      const creative=section('创作变量、文案与标签',true,!!existing);
      for(const [k,hint] of [['series','系列或栏目'],['emotion','如 治愈、孤独、壮阔'],['method','如 绘本、图片转场、代码动画'],['cost','按分钟记录'],['hook','前两秒说了什么？'],['firstFrame','观众最先看见什么？'],['tags','用空格分隔'],['caption','作品标题、简介和发布文案']])
        addField(creative,null,k,profileFields[k],video[k],hint,k==='caption');
      function cancel(){
        if(!dirty || window.confirm('放弃本次未保存的修改吗？'))dialog.close();
      }
      dialog.addEventListener('cancel',e=>{e.preventDefault();cancel();});
      dialog.addEventListener('close',()=>dialog.remove(),{once:true});
      if(existing)foot.append(makeButton('删除作品','danger small',()=>{
        if(!window.confirm('删除《'+video.title+'》的全部视频复盘记录？生产看板卡片将保留。'))return;
        state.videoReviews=state.videoReviews.filter(v=>v!==existing);
        const stored=saveState();dialog.close();renderCurrentView();toast(stored?'视频复盘已删除':'本次修改未保存，请导出备份');
      }));
      const save=makeButton('保存复盘数据','primary');save.type='submit';
      foot.append(error,makeButton('取消','small',cancel),save);
      form.append(top,body,foot);dialog.append(form);
      form.addEventListener('input',()=>{dirty=true;error.textContent='';});
      form.addEventListener('submit',e=>{
        e.preventDefault();
        const draft={...video,id:video.id||uid(),snaps:{raw:{},h24:{},h72:{}},updatedAt:nowISO()};
        for(const {group,key,input,label} of edits){
          const dest=group?draft.snaps[group]:draft;
          try{
            if(key==='title'&&!input.value.trim())throw Error('请填写作品名称');
            dest[key]=numericFields.has(key)?parseMetric(key,input.value):input.value.trim();
          }catch(err){
            if(group)choose(group);
            const fold=input.closest('details');if(fold)fold.open=true;
            error.textContent=label+' · '+err.message;input.focus();return;
          }
        }
        if(existing) Object.assign(existing,draft);else state.videoReviews.unshift(draft);
        const stored=saveState();
        if(!filteredVideos().some(v=>v.id===draft.id))clearReviewFilters();
        dialog.close();renderCurrentView();toast(stored?'视频复盘已保存':'仅本次打开有效，请导出备份');
      });
      document.body.append(dialog);dialog.showModal();titleInput.focus({preventScroll:true});body.scrollTop=0;
    }

    // Wide UTF-8 CSV supports a single work with independent original, 24h and 72h observations.
    const csvWindows={raw:'',h24:'24h ',h72:'72h '};
    const csvFields=Object.entries(profileFields).map(([k,label])=>({k,label}));
    for(const [group,prefix] of Object.entries(csvWindows)){
      for(const [k,name] of Object.entries({observed:'统计时间',...snapFields,likeRate:'点赞率'})){
        csvFields.push({group,k,label:prefix+name});
      }
    }
    function csvQuote(value){
      const raw=String(value??'');
      const safe=/^[\u0000-\u0020]*[=+\-@]/.test(raw)?"'"+raw:raw;
      return '"'+safe.replace(/"/g,'""')+'"';
    }
    function exportVideos(rows,template=false){
      const lines=[csvFields.map(f=>csvQuote(f.label)).join(',')];
      for(const row of rows){
        const record=csvFields.map(({group,k})=>{
          const obj=group?row.snaps[group]||{}:row;
          let val=obj[k];
          if(k==='likeRate') val=vRatio(obj.likes,obj.views);
          if(known(val) && (percentages.includes(k)||k==='likeRate'))val=String(k==='likeRate'?Number(val.toFixed(2)):val)+'%';
          return csvQuote(val);
        });
        lines.push(record.join(','));
      }
      const url=URL.createObjectURL(new Blob(['\uFEFF',lines.join('\r\n')],{type:'text/csv;charset=utf-8;'}));
      const link=create('a');link.href=url;link.download=template?'视频复盘-导入模板.csv':'视频复盘-'+todayKey()+'.csv';
      document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);
    }
    function parseVideoText(text){
      const rows=[];let row=[],value='',quote=false;
      const delimiter=text.split(/\r?\n/,1)[0].includes('\t')?'\t':',';
      for(let i=0;i<text.length;i++){
        const ch=text[i];
        if(quote){
          if(ch==='"' && text[i+1]==='"'){value+='"';i++;}
          else if(ch==='"')quote=false;
          else value+=ch;
        }else if(ch==='"' && value==='')quote=true;
        else if(ch===delimiter){row.push(value);value='';}
        else if(ch==='\n'||ch==='\r'){
          if(ch==='\r' && text[i+1]==='\n')i++;
          row.push(value);if(row.some(s=>s.trim()))rows.push(row);row=[];value='';
        }else value+=ch;
      }
      if(quote)throw Error('有未闭合的引号，请检查表格。');
      row.push(value);if(row.some(s=>s.trim()))rows.push(row);
      if(rows.length<2)throw Error('没有可导入的作品。请先填写模板。');
      return rows;
    }
    function readVideoRows(text){
      const rows=parseVideoText(text.replace(/^\uFEFF/,''));
      const normalize=s=>s.trim().toLowerCase().replace(/\s+/g,'').replace(/小时后?/g,'h').replace(/(\d)s/g,'$1秒').replace(/[(（][%％][)）]/g,'');
      const alias={'作品名称':'作品','视频名称':'作品','选题':'作品','标题+文案':'标题与文案','标题＋文案':'标题与文案',
        '视频总时长':'总时长（秒）','视频总时长（秒）':'总时长（秒）','制作耗时':'制作耗时（分钟）','平均播放时长（秒）':'平均播放时长','播放':'播放量','点赞':'点赞量','评论':'评论量','2秒跳出率':'2秒跳出率'};
      const headers=rows.shift().map(s=>normalize(Object.hasOwn(alias,s.trim())?alias[s.trim()]:s));
      const mapped=csvFields.map(f=>({...f,i:headers.indexOf(normalize(f.label))})).filter(f=>f.i>=0&&f.k!=='likeRate');
      if(!mapped.some(f=>f.k==='title'))throw Error('表头缺少“作品”列。请使用 UTF-8 CSV 或 TSV 模板。');
      return rows.map((cells,i)=>{
        const result={id:uid(),snaps:{raw:{},h24:{},h72:{}},updatedAt:nowISO()};
        if(cells.length!==headers.length)throw Error(`第 ${i+2} 行列数和表头不一致`);
        for(const field of mapped){
          const dest=field.group?result.snaps[field.group]:result;
          const raw=cells[field.i].trim().replace(/^'(?=[=+\-@])/,'');
          try{dest[field.k]=numericFields.has(field.k)?parseMetric(field.k,raw):raw;}
          catch(err){throw Error(`第 ${i+2} 行 ${field.label} · ${err.message}`);}
        }
        if(!result.title)throw Error(`第 ${i+2} 行缺少作品名`);
        return result;
      });
    }
    async function importVideoFile(file){
      try{
        const imported=readVideoRows(await file.text());
        const identity=r=>JSON.stringify([r.title,r.platform||'',r.published||'']);
        const seen=new Set(state.videoReviews.map(identity));
        const fresh=imported.filter(row=>{const id=identity(row);if(seen.has(id))return false;seen.add(id);return true;});
        const skip=imported.length-fresh.length;
        if(!fresh.length)return toast('全部作品已存在，本次未导入');
        const names=fresh.slice(0,3).map(v=>v.title).join('、');
        if(!window.confirm(`将新增 ${fresh.length} 条视频复盘${skip?'，跳过 '+skip+' 条重复记录':''}。\n${names}${fresh.length>3?' 等':''}\n保留现有数据，确认导入？`))return;
        state.videoReviews.unshift(...fresh);clearReviewFilters();
        const stored=saveState();renderCurrentView();toast(stored?'已导入 '+fresh.length+' 条作品':'浏览器未能保存，请导出备份');
      }catch(error){window.alert('导入未完成\n'+error.message);}
    }

    // 每日一页。切换日期只加载选中的记录，留空不会覆盖原文。
    function renderDiary(root) {
      let selected = keepDiaryDay||todayKey();
      let mood = '';
      let composing = false;
      const moods = ['开心', '平静', '期待', '疲惫', '低落'];
      const layout = create('div', 'diary-layout');
      const page = create('section', 'panel diary-page');
      const archive = create('aside', 'panel diary-archive');
      const calendar = create('div', 'diary-calendar');
      const heading = create('h3', 'diary-heading');
      const controls = create('div', 'diary-controls');
      const date = create('input', 'diary-date');
      date.id = 'diary-date';
      date.type = 'date';
      date.min = '0001-01-01';
      date.max = todayKey();
      date.setAttribute('aria-label', '日记日期');
      const prev = makeButton('', 'icon', () => shiftDate(-1), '前一天');
      const next = makeButton('', 'icon', () => shiftDate(1), '后一天');
      prev.append(iconNode('arrowLeft'));
      next.append(iconNode('arrowRight'));
      const today = makeButton('今天', 'soft small', () => openDay(todayKey()));
      controls.append(prev, date, next, today);
      calendar.append(heading, controls);

      const feelings = create('div', 'diary-moods');
      feelings.setAttribute('role', 'group');
      feelings.setAttribute('aria-label', '心情，可选');
      feelings.append(create('span', 'muted', '心情'));
      const moodButtons = moods.map(name => {
        const button = makeButton(name, 'small', () => {
          mood = mood === name ? '' : name;
          syncMood();
          persist();
        });
        feelings.append(button);
        return button;
      });

      const paper = create('div', 'diary-paper');
      const title = create('input', 'diary-title');
      title.id = 'diary-title';
      title.placeholder = '给这一天起个标题（可选）';
      title.setAttribute('aria-label', '日记标题');
      const body = create('textarea', 'diary-body');
      body.id = 'diary-body';
      body.placeholder = '今天有什么想记住的？';
      body.setAttribute('aria-label', '日记正文');
      body.rows = 10;
      const footer = create('div', 'diary-foot');
      const count = create('span', 'diary-count');
      const status = create('span', 'diary-status');
      status.id = 'diary-status';
      status.setAttribute('role', 'status');
      const actions = create('div', 'diary-actions');
      const remove = makeButton('删除日记', 'small danger', deleteEntry);
      const save = makeButton('保存日记', 'primary', () => {
        if (persist()) toast('日记已保存');
        else if (!body.value.trim()) body.focus();
      });
      actions.append(makeButton('AI 整理','soft small',()=>{
        if(!body.value.trim())return toast('请先写下想整理的内容');
        openAIBox('请用中文帮我整理以下日记，保留我的语气，提炼感想和一件明天可以尝试的小事，不要虚构经历。\n'+[title.value,body.value].filter(Boolean).join('\n'),'AI 整理日记');
      }),remove,save);
      footer.append(count, status, actions);
      paper.append(title, body);
      page.append(calendar, feelings, paper, footer);

      const archiveHead = create('div', 'diary-archive-head');
      const total = create('span', 'tag');
      archiveHead.append(create('h3', '', '日记本'), total);
      const search = create('input', 'input diary-search');
      search.id = 'diary-search';
      search.type = 'search';
      search.placeholder = '搜索日期、心情或文字';
      search.setAttribute('aria-label', '搜索日记');
      const entries = create('div', 'diary-entries');
      archive.append(archiveHead, search, entries);
      layout.append(page, archive);
      root.append(layout);

      function getEntry() {
        return state.diaries.find(item => item.date === selected);
      }
      function syncMood() {
        moodButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(moods[i] === mood)));
      }
      function setStatus(message, warning = false) {
        if (status.textContent !== message) status.textContent = message;
        status.classList.toggle('diary-warning', warning);
      }
      function updateCount() {
        count.textContent = Array.from(body.value.replace(/\s/g, '')).length + ' 字';
      }
      function drawArchive() {
        const query = search.value.trim().toLowerCase();
        const records = state.diaries.filter(item => !query || [item.date, item.mood, item.title, item.body].join(' ').toLowerCase().includes(query))
          .sort((a, b) => b.date.localeCompare(a.date));
        total.textContent = query ? '找到 ' + records.length + ' 篇' : '共 ' + records.length + ' 篇';
        entries.replaceChildren();
        if (!records.length) {
          entries.append(create('p', 'diary-empty', query ? '没有找到匹配的日记' : '写下第一篇日记，就能在这里按日期回看。'));
          return;
        }
        records.forEach(item => {
          const row = create('button', 'diary-entry');
          row.type = 'button';
          if (item.date === selected) row.setAttribute('aria-current', 'date');
          const meta = create('span', 'diary-meta');
          meta.append(create('time', '', item.date), create('span', '', item.mood));
          const lines = String(item.body || '').trim().split(/\n+/);
          row.append(meta, create('strong', '', item.title || lines.shift() || '未命名日记'));
          if (lines.length) row.append(create('span', 'diary-preview', lines.join(' ')));
          row.addEventListener('click', () => {
            openDay(item.date);
            page.scrollIntoView({ block: 'nearest' });
          });
          entries.append(row);
        });
      }
      function persist() {
        updateCount();
        const previous = getEntry();
        if (!body.value.trim() && (!title.value.trim() || previous?.body?.trim())) {
          setStatus(previous ? '原文已保留，删除请点“删除日记”' : '写下标题或正文后自动保存', !!previous);
          return false;
        }
        const entry = { date: selected, title: title.value.trim(), body: body.value, mood, updatedAt: nowISO() };
        if (previous) Object.assign(previous, entry);
        else state.diaries.unshift(entry);
        const stored = saveState();
        remove.disabled = false;
        setStatus(stored ? '已保存到本机' : '暂未存入浏览器，请导出备份', !stored);
        drawArchive();
        return stored;
      }
      function deleteEntry() {
        if (!getEntry() || !window.confirm('确定删除 ' + selected + ' 的日记吗？')) return;
        state.diaries = state.diaries.filter(item => item.date !== selected);
        const stored = saveState();
        openDay(selected);
        if (stored) toast('日记已删除');
        else setStatus('删除未存入浏览器，请导出备份', true);
      }
      function shiftDate(delta) {
        const point = new Date(selected + 'T12:00:00');
        point.setDate(point.getDate() + delta);
        openDay(localDateKey(point));
      }
      function openDay(key) {
        date.max = todayKey();
        if (!/^\d{4}-\d{2}-\d{2}$/.test(key) || key < date.min || key > date.max || localDateKey(key + 'T12:00:00') !== key) {
          date.value = selected;
          toast('请选择今天或之前的有效日期');
          return;
        }
        selected = key;keepDiaryDay=key;
        date.value = key;
        prev.disabled = key <= date.min;
        next.disabled = key >= date.max;
        const record = getEntry();
        heading.textContent = formatDate(key + 'T12:00:00', { month: 'long', day: 'numeric', weekday: 'long' });
        title.value = record?.title || '';
        body.value = record?.body || '';
        body.scrollTop = 0;
        mood = record?.mood || '';
        remove.disabled = !record;
        if (storageUnavailable) setStatus('浏览器暂时无法保存，请导出备份', true);
        else setStatus(record ? '已保存到本机' : '输入后自动保存');
        syncMood();
        updateCount();
        drawArchive();
      }
      [title, body].forEach(control => {
        control.addEventListener('compositionstart', () => { composing = true; });
        control.addEventListener('compositionend', () => { composing = false; persist(); });
        control.addEventListener('input', event => {
          if (!composing && !event.isComposing) persist();
        });
        control.addEventListener('blur', () => {
          if (composing) { composing = false; persist(); }
        });
        control.addEventListener('keydown', event => {
          if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
            event.preventDefault();
            if (!composing) save.click();
          }
        });
      });
      date.addEventListener('change', () => openDay(date.value));
      date.addEventListener('blur', () => { if (date.value !== selected) openDay(date.value); });
      search.addEventListener('input', drawArchive);
      openDay(selected);
    }

    let closeDock=()=>{},settingsTab='account';
    function initDock(){
      const sheet=$('.sidebar'),nav=$('#nav'),main=$('.main');
      const handle=create('button','dock-toggle'),mask=create('div','dock-mask');
      const line=create('span','dock-line');
      const name=create('span','','上滑导航');
      handle.type='button';handle.append(line,name);
      handle.setAttribute('aria-label','打开导航');handle.setAttribute('aria-controls','nav');
      const grab=create('button','dock-grab');grab.type='button';grab.setAttribute('aria-label','收起导航');
      grab.append(create('span','dock-line'));
      sheet.prepend(grab);document.body.append(mask,sheet,handle);
      let opened=false,timer,start=null,ignore=0,hoverDelay;
      const mode=matchMedia('(hover: hover) and (pointer: fine)');
      function idle(){
        clearTimeout(timer);
        if(opened)timer=setTimeout(()=>{if(!sheet.matches(':focus-within')&&!(mode.matches&&sheet.matches(':hover')))toggle(false);},4700);
      }
      function toggle(value,keyboard=false){
        clearTimeout(hoverDelay);
        if(value&&document.querySelector('dialog[open]'))return;
        opened=value;document.body.classList.toggle('dock-up',value);
        sheet.inert=!value;sheet.setAttribute('aria-hidden',String(!value));
        handle.setAttribute('aria-expanded',String(value));handle.tabIndex=value?-1:0;
        if(value&&keyboard)(nav.querySelector('.active')||grab).focus({preventScroll:true});
        if(!value&&sheet.contains(document.activeElement))handle.focus({preventScroll:true});
        idle();
      }
      closeDock=()=>toggle(false);toggle(false);
      handle.onclick=e=>{if(Date.now()>ignore)toggle(true,e.detail===0);};
      grab.onclick=closeDock;mask.onclick=closeDock;
      handle.onpointerenter=e=>{if(mode.matches&&e.pointerType==='mouse')hoverDelay=setTimeout(()=>toggle(true),160);};
      handle.onpointerleave=()=>clearTimeout(hoverDelay);
      sheet.onpointermove=idle;sheet.onpointerleave=e=>{if(mode.matches&&e.pointerType==='mouse'){
        clearTimeout(timer);timer=setTimeout(()=>{if(!sheet.matches(':focus-within'))toggle(false);},700);
      }};
      sheet.onfocusout=idle;
      document.addEventListener('keydown',e=>{
        if(e.key==='Escape'&&opened){e.preventDefault();closeDock();handle.focus({preventScroll:true});}
        else if(e.altKey&&e.key==='ArrowUp'){e.preventDefault();toggle(true,true);}
      });
      document.addEventListener('pointerdown',e=>{
        if(!e.isPrimary||document.querySelector('dialog[open]'))return;
        ignore=0;
        if((!opened&&(handle.contains(e.target)||e.clientY>innerHeight-68))||(opened&&(sheet.contains(e.target)||mask===e.target)))
          start={y:e.clientY,x:e.clientX,id:e.pointerId,open:opened};
      },true);
      document.addEventListener('pointermove',e=>{
        if(!start||start.id!==e.pointerId)return;
        const dy=e.clientY-start.y;
        if(Math.abs(dy)<28||Math.abs(dy)<Math.abs(e.clientX-start.x))return;
        if((dy<0&&!start.open)||(dy>0&&start.open)){ignore=Date.now()+450;toggle(!start.open);start=null;}
      },true);
      for(const evt of ['pointerup','pointercancel'])document.addEventListener(evt,()=>{start=null;},true);
      sheet.addEventListener('click',e=>{if(Date.now()<ignore&& !opened){e.preventDefault();e.stopPropagation();}},true);
      window.addEventListener('blur',()=>{if(opened)closeDock();});
      window.xfDismissNav=()=>{if(!opened)return false;closeDock();return true;};
    }
    function openPrefs(id){
      settingsTab=id;
      if(currentView!=='settings')showView('settings');
      else choosePref(id);
    }
    function choosePref(id){
      for(const node of document.querySelectorAll('[data-pref-page]'))node.hidden=node.dataset.prefPage!==id;
      for(const node of document.querySelectorAll('[data-pref]'))node.setAttribute('aria-pressed',String(node.dataset.pref===id));
      settingsTab=id;
    }
    function organizePrefs(root){
      const cloud=root.querySelector('.xf-box')?.closest('.panel'),ai=root.querySelector('#ai-settings');
      const [profile,modules]=root.querySelectorAll('.settings-grid .panel');
      const data=root.querySelector('.file-button').closest('.panel');
      const install=root.querySelector('#settings-install-button')?.closest('.panel');
      const bar=root.querySelector('.part-tools');
      const menu=create('div','pref-menu'),panes=create('div','pref-panes'),layout=create('div','pref-layout');
      const updates=updateCard();
      const groups=[
        ['account','账号同步','home',cloud],['profile','身份外观','settings',profile],
        ['modules','导航模块','content',modules],['ai','大模型','skills',ai],
        ['backup','数据备份','inbox',data],['version','版本更新','review',updates]
      ];
      for(const [id,title,icon,box] of groups){
        if(!box)continue;
        const button=makeButton('','pref-choice',()=>choosePref(id));button.dataset.pref=id;
        button.append(iconNode(icon),create('span','',title));menu.append(button);
        const wrap=create('section','pref-pane');wrap.dataset.prefPage=id;wrap.append(box);panes.append(wrap);
        if(id==='backup'){
          if(bar)wrap.prepend(bar);
          const reset=box.querySelector('.danger');
          if(reset){
            const more=create('details','pref-danger');more.append(create('summary','','重置选项'),create('p','muted','仅在退出账号后可用。请先备份原本机记录。'),reset);
            wrap.append(more);
          }
        }
        if(id==='version'&&install&&INITIAL_CONFIG.pwaEnabled)wrap.append(install);
      }
      layout.append(menu,panes);root.replaceChildren(layout);
      choosePref(panes.querySelector('[data-pref-page="'+settingsTab+'"]')?settingsTab:menu.firstChild.dataset.pref);
      syncInstallUI();
    }

    const releaseVersion='1.6.1',repoSlug='ads172641-hue/xiaofeng-workbench';
    const releaseURL='https://github.com/'+repoSlug+'/releases';
    const apkName='Xiaofeng-Android.apk',exeName='Xiaofeng-Windows-x64.exe';
    const nativeAndroid=!!window.XFUpdates&&location.hostname==='appassets.androidplatform.net';
    const nativeWindows=!!window.chrome?.webview&&location.hostname==='xiaofeng.example';
    const platformLabel=nativeAndroid?'Android':nativeWindows?'Windows':location.protocol==='file:'?'离线版':'网页应用';
    let latestInfo=null,checking=false,downloadBusy=false,downloadText='';
    function newerVersion(a,b){
      const x=a.replace(/^v/,'').split('.').map(Number),y=b.split('.').map(Number);
      for(let i=0;i<3;i++)if(x[i]!==y[i])return x[i]>y[i];
      return false;
    }
    function updateCard(){
      const p=panel('版本更新','从 GitHub Releases 获取最新正式版。',true);
      const header=create('div','version-badge');
      header.append(create('div','v-mark','风'),create('div','v-build',platformLabel+'  ·  v'+releaseVersion));
      const hint=create('div','update-state');hint.setAttribute('role','status');
      const actions=create('div','update-actions');
      const notes=create('details','release-notes');
      const check=makeButton('检查更新','primary',checkNow);
      const log=create('p','muted update-log');log.setAttribute('role','status');
      function paint(msg){
        actions.replaceChildren(check);notes.replaceChildren();notes.hidden=true;
        check.disabled=checking;check.textContent=checking?'正在检查…':'检查更新';
        hint.textContent=msg||'点击检查更新，查看版本和下载选项。';
        log.textContent=downloadText;
        if(latestInfo&&!checking&&!msg){
          const {tag,body,assets,when}=latestInfo;
          const newer=newerVersion(tag,releaseVersion);
          hint.textContent=(newer?'发现新版本 '+tag:tag==='v'+releaseVersion?'已是最新版本':'当前版本高于最新发布版')+' · '+when;
          if(body){notes.append(create('summary','','查看更新说明'),create('div','release-copy',body));notes.hidden=false;}
          if(!nativeWindows&&!nativeAndroid&&newer&&INITIAL_CONFIG.pwaEnabled){
            actions.append(makeButton('刷新网页版','soft',async()=>{
              if(!confirm('请先保存编辑内容。现在重新加载工作台？'))return;
              try{await (await navigator.serviceWorker?.getRegistration())?.update();}catch{}
              location.reload();
            }));
          }
          for(const [file,kind] of [[apkName,'APK'],[exeName,'EXE']]){
            if(nativeWindows&&file!==exeName||nativeAndroid&&file!==apkName)continue;
            const a=assets.find(x=>x.name===file);
            if(!a)continue;
            if(!newer&&tag!=='v'+releaseVersion)continue;
            const label=(newer?'下载 ':'重下 ')+kind+' · '+(a.size/1048576).toFixed(1)+' MB';
            const url=releaseURL+'/download/'+tag+'/'+file;
            const link=makeButton(label,'soft update-get',()=>{
              if(downloadBusy)return;
              if(!nativeWindows&&!nativeAndroid){
                const el=create('a');el.href=url;el.target='_blank';el.rel='noopener noreferrer';document.body.append(el);el.click();el.remove();return;
              }
              if(!confirm('下载 '+tag+' 的 '+kind+' 安装包？下载后请自行打开安装，升级前建议备份。'))return;
              downloadBusy=true;downloadText='请在系统窗口选择保存位置。';paint();
              if(nativeAndroid)window.XFUpdates.download(tag,a.digest);
              else window.chrome.webview.postMessage({update:tag,digest:a.digest});
            });
            link.disabled=downloadBusy;actions.append(link);
          }
          if(assets.length===0)hint.textContent+=' · 暂无安装包';
        }
        if(msg&&!checking){
          actions.append(makeButton('打开发布页','soft',()=>{
            if(nativeAndroid)window.XFUpdates.releases();
            else if(nativeWindows)window.chrome.webview.postMessage({releases:'open'});
            else window.open(releaseURL+'/latest','_blank','noopener');
          }));
        }
      }
      async function checkNow(){
        if(checking)return;
        checking=true;latestInfo=null;paint('正在连接 GitHub…');
        let error='';
        try{
          async function source(url,delay){
            const abort=new AbortController(),wait=setTimeout(()=>abort.abort(),delay);
            try{
              const r=await fetch(url,{credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:abort.signal});
              if(!r.ok)throw Error('版本服务暂不可用，请打开发布页。');
              const data=await r.json();
              if(!data.tag_name||!data.assets?.length)throw Error('版本清单暂不可用。');
              return data;
            }finally{clearTimeout(wait);}
          }
          const info=await source('https://api.github.com/repos/'+repoSlug+'/releases/latest',5500)
            .catch(()=>source('https://ads172641-hue.github.io/xiaofeng-workbench/release.json?t='+Date.now(),16000));
          const tag=info.tag_name;
          if(!/^v\d+\.\d+\.\d+$/.test(tag)||info.draft||info.prerelease||!Array.isArray(info.assets))throw Error('版本信息格式错误。');
          const assets=info.assets.filter(a=>[apkName,exeName].includes(a.name)&&a.state==='uploaded'&&a.size>0&&a.browser_download_url===releaseURL+'/download/'+tag+'/'+a.name&&/^sha256:[a-f0-9]{64}$/i.test(a.digest));
          latestInfo={tag,assets,body:String(info.body||'').split('### SHA-256')[0].slice(0,3500),when:'检查于 '+new Date().toLocaleTimeString('zh-CN',{hour12:false})};
        }catch(e){error=e.name==='AbortError'?'检查超时，请稍后重试。':e instanceof TypeError?'无法连接 GitHub，请检查网络。':e.message;}
        finally{checking=false;if(p.box.isConnected)paint(error);else document.dispatchEvent(new CustomEvent('xf-update',{detail:error}));}
      }
      p.box.append(header,hint,actions,log,notes,create('p','muted','安装前请等待同步完成并备份。安卓直接覆盖安装，Windows 关闭旧程序后打开新版。升级后请重新登录。'));
      p.box.addEventListener('repaint',e=>paint(e.detail));paint(checking?'正在连接 GitHub…':'');p.box.id='version-panel';
      return p.box;
    }
    function repaintUpdate(msg){document.querySelector('#version-panel')?.dispatchEvent(new CustomEvent('repaint',{detail:msg}));}
    document.addEventListener('xf-update',e=>repaintUpdate(e.detail));
    window.xfUpdateDone=code=>{
      downloadBusy=code==='busy';
      downloadText=({busy:'正在下载安装包…',ok:'下载完成，SHA-256 校验通过。请打开保存的文件进行安装。',cancel:'已取消下载。',error:'下载或校验失败，请检查网络和存储空间后重试。'})[code]||'';
      repaintUpdate('');if(code==='ok')toast('下载完成，校验通过');
    };
    if(nativeWindows)window.chrome.webview.addEventListener('message',e=>{if(e.data?.updateState)window.xfUpdateDone(e.data.updateState);});


    function init() {
      initDock();
      watchDay();
      applyTheme();
      $('.footer-note').textContent = INITIAL_CONFIG.pwaEnabled
        ? `${state.profile.displayName}个人工作台 · PWA 版 · 设置中可登录同步 · 可安装 · 随时导出`
        : `${state.profile.displayName}个人工作台 · 单文件备用版 · 本地保存 · 随时导出`;
      $('#wallpaper-toggle').addEventListener('click', () => { state.wallpaperPaused = !state.wallpaperPaused; saveState(); syncWallpaper(); });
      syncWallpaper();
      $('#date-pill').textContent = formatDate(new Date(), { month: 'long', day: 'numeric', weekday: 'short' });
      $('#wifi-icon').innerHTML = iconMarkup('wifi');
      $('#install-app-icon').innerHTML = iconMarkup('install');
      $('#install-app-button').addEventListener('click', requestInstall);
      window.addEventListener('beforeinstallprompt', event => {
        event.preventDefault();
        deferredInstallPrompt = event;
        syncInstallUI();
      });
      window.addEventListener('appinstalled', () => {
        deferredInstallPrompt = null;
        toast('个人工作台已安装');
        syncInstallUI();
      });
      window.matchMedia('(display-mode: standalone)').addEventListener?.('change', syncInstallUI);
      if (INITIAL_CONFIG.pwaEnabled && 'serviceWorker' in navigator && location.protocol !== 'file:') {
        navigator.serviceWorker.register('./sw.js').catch(error => console.warn('Service Worker 注册失败：', error));
      }
      updateClock();
      setInterval(updateClock, 30000);
      if (!state.enabledModules.includes('home')) state.enabledModules.unshift('home');
      if(!account&&!storageUnavailable)saveState(true); showView('home');
      syncInstallUI();
      window.__WORKBENCH_TEST__ = { getState: () => state, showView, storageKey: STORAGE_KEY, installState, requestInstall, pwaEnabled: Boolean(INITIAL_CONFIG.pwaEnabled) };
    }
    const buckets=['tasks','captures','contents','skills','reviews','diaries','videoReviews'];
    const cloudConfig=INITIAL_CONFIG.cloud;
    const localKey=STORAGE_KEY;
    let client, account, busy=false, timer, statusText='本机模式', conflict=null, lastSaved, blocked=false;
    const clone=v=>JSON.parse(JSON.stringify(v));
    const snapshot=source=>Object.fromEntries(buckets.map(k=>[k,source[k]]));
    const canonical=v=>v && typeof v==='object'?(Array.isArray(v)?v.map(canonical):Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])]))):v;
    const same=(a,b)=>JSON.stringify(canonical(a))===JSON.stringify(canonical(b));
    function mergeData(base,local,remote,decision){
      const result={}, conflicts=[];
      for(const k of buckets){
        const index=rows=>{
          const map=new Map();
          for(const row of rows){
            const id=['diaries','reviews'].includes(k)?row.date:row.id;
            if(!id||map.has(id))throw Error('记录缺少唯一标识或有重复，请先检查备份');
            map.set(id,row);
          }
          return map;
        };
        const prev=index(base[k]),here=index(local[k]),there=index(remote[k]);
        result[k]=[];
        for(const id of new Set([...here.keys(),...there.keys()])){
          const a=prev.get(id),b=here.get(id),c=there.get(id);
          let value=b;
          if(same(a,b)) value=c;
          else if(!same(a,c)&&!same(b,c)){
            conflicts.push({k,id,local:b??null,other:c??null});
            if(decision==='other')value=c;
          }
          if(value)result[k].push(value);
        }
      }
      return {result,conflicts};
    }
    let queued=false,failures=0,delayedView=false,delayedTab=false;
    function later(ms=450){
      if(!account||blocked||conflict)return;
      clearTimeout(timer);
      timer=setTimeout(()=>syncNow(),ms);
    }
    function statusBlock(){
      const label=makeButton('','sync-chip',()=>openPrefs('account'),'查看账号与同步状态');
      label.id='sync-chip';
      $('#view-root').before(label);
    }
    function paintStatus(){
      const chip=$('#sync-chip');if(!chip)return;
      const ok=account&&statusText.startsWith('已同步');
      chip.classList.toggle('ready',!!ok);chip.classList.toggle('attention',!!account&&!ok);
      chip.textContent=account?statusText+' ›':'仅本机 · 登录后跨设备同步 ›';
      chip.title=account?.email||'打开设置';
    }
    function refreshTab(){
      if(!account||blocked||storageUnavailable)return;
      const raw=localStorage.getItem(STORAGE_KEY);
      delayedTab=false;
      if(raw===lastSaved)return;
      if(!raw){cloudStatus('本机缓存已变化，请重新打开');return;}
      if(inEditor()||busy||conflict){delayedTab=true;cloudStatus('另一窗口有更改 · 编辑结束后合并');return;}
      state=hydrate(JSON.parse(raw));lastSaved=raw;window.__WORKBENCH_STATE__=state;
      applyTheme();syncWallpaper();renderSynced();later(100);
    }
    function resumeSync(){
      if(!account||blocked||conflict)return;
      if(delayedTab)refreshTab();
      if(delayedView&&!inEditor())renderSynced();
      later(80);
    }
    function watchSync(){
      window.addEventListener('storage',e=>{
        if(e.key===STORAGE_KEY&&e.newValue!==lastSaved)refreshTab();
      });
      document.addEventListener('input',e=>{
        if(e.target.closest('#view-root')&&['today','review','inbox','skills','content'].includes(currentView)&&!e.target.closest('.vid-suite'))
          e.target.toggleAttribute('data-xf-draft',!!e.target.value);
      });
      window.addEventListener('online',resumeSync);
      window.addEventListener('offline',()=>cloudStatus('离线 · 联网后自动同步'));
      window.addEventListener('focus',resumeSync);
      window.addEventListener('pageshow',resumeSync);
      document.addEventListener('focusout',()=>setTimeout(()=>{if(delayedTab||delayedView||statusText.includes('编辑结束'))resumeSync();},160));
      document.addEventListener('visibilitychange',()=>{
        if(document.hidden){clearTimeout(timer);syncNow();}
        else resumeSync();
      });
      window.addEventListener('pagehide',()=>syncNow());
      setInterval(()=>{if(!document.hidden&&navigator.onLine&&!busy&&!failures)syncNow();},5000);
      syncNow();
    }

    function cloudStatus(msg){
      statusText=msg;paintStatus();
      for(const el of document.querySelectorAll('.xf-status,.sidebar-foot'))el.textContent=msg;
    }
    function queueChange(){
      if(!account||blocked)return;
      clearTimeout(timer);
      cloudStatus(conflict?'有冲突，请到设置处理':'本机已保存 · 待同步');
      if(!conflict)later();
    }
    async function requestCloud(session,revision,body){
      let url=cloudConfig.url+'/rest/v1/xf_workbench?select=revision,payload';
      if(!body&&revision)url+='&revision=neq.'+revision;
      const method=!body?'GET':revision?'PATCH':'POST';
      if(method!=='POST')url+='&user_id=eq.'+account.id;
      if(method==='PATCH')url+='&revision=eq.'+revision;
      const controller=new AbortController();
      const stop=setTimeout(()=>controller.abort(),18000);
      let r;
      try{r=await fetch(url,{method,cache:'no-store',signal:controller.signal,keepalive:!!body&&document.hidden&&JSON.stringify(body).length<15000,
        headers:{apikey:cloudConfig.key,Authorization:'Bearer '+session.access_token,'Content-Type':'application/json',Prefer:'return=representation'},
        body:body?JSON.stringify({revision:revision+1,payload:body}):undefined});}finally{clearTimeout(stop);}
      if(!r.ok)throw Error(r.status===401?'需要重新登录':r.status===409?'另一端正在保存，稍后重试':'同步失败 · HTTP '+r.status);
      const rows=await r.json();
      if(!rows.length&&body)throw Error('另一端刚刚修改，正在等待重试');
      return rows[0]||(revision?null:{revision:0,payload:snapshot(defaultState())});
    }
    function inEditor(){
      return !!document.querySelector('dialog[open],.vid-inline')||!!document.activeElement?.matches('textarea,input,select')||
        !!document.querySelector('#view-root [data-xf-draft]');
    }
    function renderSynced(){
      delayedView=false;
      if(currentView==='settings')return;
      if(inEditor()){delayedView=true;return;}
      renderNav();renderCurrentView();
    }
    function baseRead(){
      const record=JSON.parse(localStorage.getItem(STORAGE_KEY+':base')||'null');
      return record||{revision:0,payload:snapshot(defaultState())};
    }
    async function syncNow(choice){
      onDeadline();
      if(!account||blocked||storageUnavailable||conflict&&!choice)return;
      if(busy){queued=true;return;}
      if(delayedTab){refreshTab();if(delayedTab)return;}
      if(!navigator.onLine){cloudStatus('离线 · 联网后自动重试');return;}
      busy=true;
      try{
        const session=(await client.getSession()).data.session;
        if(session?.user.id!==account.id)throw Error('登录已过期，请重新登录');
        const base=baseRead(),remote=(await requestCloud(session,base.revision))||base;
        if(blocked)return;
        if(remote.revision<base.revision)throw Error('云端版本异常，已暂停');
        if(lastSaved!==localStorage.getItem(STORAGE_KEY)){delayedTab=true;queued=true;return;}
        const local=clone(snapshot(state));
        const decision=conflict&&same(remote,conflict.remote)&&same(local,conflict.local)?choice:null;
        const merged=mergeData(base.payload,local,remote.payload,decision);
        if(merged.conflicts.length&&!decision){
          conflict={remote,local,items:merged.conflicts};
          cloudStatus('存在同步冲突 · 请到设置选择版本');
          if(currentView==='settings')renderCloud($('.xf-box'));
          else toast(statusText);
          return;
        }
        const changes=!same(local,merged.result);

        let accepted=remote;
        if(!same(merged.result,remote.payload)) accepted=await requestCloud(session,remote.revision,merged.result);
        if(blocked)return;
        failures=0;
        if(lastSaved!==localStorage.getItem(STORAGE_KEY)){delayedTab=true;queued=true;return;}
        if(changes&&inEditor()&&currentView!=='settings'){
          delayedView=true;cloudStatus('云端有更新 · 编辑结束后合并');return;
        }
        if(!same(local,snapshot(state))){
          if(!changes)localStorage.setItem(STORAGE_KEY+':base',JSON.stringify(accepted));
          queueChange();return;
        }
        if(changes){
          state=hydrate({...state,...merged.result});
          if(!saveState(true))throw Error('本机存储不足，请立即导出备份');
          renderSynced();
        }
        if(accepted.revision!==base.revision)localStorage.setItem(STORAGE_KEY+':base',JSON.stringify(accepted));
        const resolved=!!conflict;
        conflict=null;
        cloudStatus('已同步 · '+new Date().toLocaleTimeString('zh-CN'));
        if(resolved&&currentView==='settings')renderCloud($('.xf-box'));
      }catch(e){
        cloudStatus(e instanceof TypeError||['TimeoutError','AbortError'].includes(e.name)?'连接失败 · 将自动重试':e.message);
        failures++;later(Math.min(30000,1500*2**Math.min(failures-1,5)));
      }finally{busy=false;if(queued){queued=false;later(150);}}
    }
    function renderCloud(box){
      if(!box)return;
      box.replaceChildren();
      const line=create('p','xf-status',statusText);line.setAttribute('role','status');
      const tools=create('div','data-zone');
      box.append(line,tools);
      if(!client){line.textContent='本机模式 · 尚未连接云服务';return;}
      if(!account){
        const email=field('邮箱','input','name@example.com'),password=field('密码','input','至少 8 位');
        email.control.type='email';email.control.autocomplete='email';password.control.type='password';password.control.autocomplete='current-password';
        const auth=async signup=>{
          const credentials={email:email.control.value.trim(),password:password.control.value};
          if(!credentials.email||!email.control.checkValidity()||!credentials.password||signup&&credentials.password.length<8)return cloudStatus('请检查邮箱和密码，注册密码至少 8 位');
          if(busy)return;busy=true;loggingIn=true;cloudStatus('正在连接…');
          try{
            const res=signup?await client.signUp({...credentials,options:{emailRedirectTo:cloudConfig.site}}):await client.signInWithPassword(credentials);
            password.control.value='';
            if(res.error) return cloudStatus(res.error.status===429?'请求过于频繁，请稍后重试':'请检查邮箱、密码或验证邮件后重试');
            if(res.data.session){
              try{keepLogin(res.data.session);}catch{cloudStatus('登录无法保存，请允许本机存储后重试');return;}
              blocked=true;location.reload();
            }
            else cloudStatus('请点击邮件中的确认链接，再回到这里登录。若确认后跳转到无法打开的本地地址，也请返回此页登录。');
          }catch{cloudStatus('暂时无法连接，请稍后重试');}finally{busy=false;loggingIn=false;}
        };
        tools.append(email.wrap,password.wrap,makeButton('登录','primary',()=>auth(false)),makeButton('注册账号','',()=>auth(true)));
        password.control.onkeydown=e=>{if(e.key==='Enter')auth(false);};
        box.append(create('p','muted','登录保留 7 天，更新版本后需重新登录。首次使用请注册并在邮件中确认。两台设备登录同一账号。登录前请导出 JSON 备份，登录后点「合并原本机数据」。原本机记录会保留。'));
        return;
      }
      const expiry=readDeadline()?.until;
      box.prepend(create('strong','',account.email),create('p','muted',expiry?'登录有效至 '+new Date(expiry).toLocaleString('zh-CN',{hour12:false})+' · 更新版本后需重新登录':'登录已到期'));
      tools.append(makeButton('立即同步','soft',()=>syncNow()),makeButton('合并原本机数据','',()=>{
        if(busy||conflict||blocked)return toast('请先完成当前同步');
        const source=hydrate(JSON.parse(localStorage.getItem(localKey)||'null'));
        const merged=mergeData(snapshot(defaultState()),state,source);
        if(merged.conflicts.length)return toast('存在同日期或同编号的不同记录，请先导出两份备份后手动核对');
        const n=buckets.reduce((s,k)=>s+merged.result[k].length-state[k].length,0);
        if(!n)return toast('没有可新增的本机记录');
        if(!confirm('将 '+n+' 条原本机记录（含已有日记）合并到 '+account.email+' 并同步到云端？原本机记录仍保留。'))return;
        Object.assign(state,merged.result);saveState();syncNow();
      }),makeButton('退出账号','',async()=>{
        if(busy)return toast('正在同步，请稍后退出');
        if(!confirm('退出后显示原本机数据。账号缓存保留在此浏览器，下次登录继续同步。'))return;
        blocked=true;
        try{
          const {error}=await client.signOut({scope:'local'});
          if(error)throw error;
          forgetSession();
        }catch{blocked=false;cloudStatus('退出失败，请检查网络后重试');return;}
        location.reload();
      }));
      box.append(create('p','muted','更改自动上传，前台每 5 秒检查更新。两端请使用同一账号。同步任务、灵感、内容、Skill、每日复盘、日记和视频数据。主题与布局按设备保留。请仅在私人设备登录，退出后仍保留离线缓存。'));
      if(conflict){
        const d=create('details');d.append(create('summary','','查看冲突记录（'+conflict.items.length+'）'),create('pre','',JSON.stringify(conflict.items,null,2)));
        d.style.overflow='auto';d.style.maxHeight='230px';box.append(d);
        const actions=create('div','data-zone');box.append(actions);
        actions.append(makeButton('下载双方备份','',()=>{
          const a=create('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(conflict,null,2)],{type:'application/json'}));a.download='同步冲突备份.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
        }));
        for(const [choice,label] of [['local','保留本机版本'],['other','保留云端版本']])actions.append(makeButton(label,'',()=>{
          if(confirm('对所有冲突记录'+label+'？建议先下载双方备份。'))syncNow(choice);
        }));
      }
    }
    function addCloud(root){
      const card=panel('账号与同步','同一账号可在电脑与手机之间同步',true);
      const box=create('div','xf-box');card.box.append(box);root.append(card.box,spacer());renderCloud(box);
    }
    const appRelease='1.7.0', lifetime=7*24*60*60*1000;
    const authKey=localKey+':login', deadlineKey=authKey+':deadline';
    let loggingIn=false,loginMessage='';
    function readDeadline(){
      try{return JSON.parse(localStorage.getItem(deadlineKey));}catch{return null;}
    }
    function loginValid(d,id){
      return d&&d.version===appRelease&&d.id===id&&Number.isSafeInteger(d.until)&&d.until>Date.now()&&d.until-Date.now()<=lifetime;
    }
    function forgetSession(){
      localStorage.removeItem(authKey);
      localStorage.removeItem(authKey+'-user');
      localStorage.removeItem(deadlineKey);
    }
    function onDeadline(){
      if(!account||blocked)return;
      const d=readDeadline();
      if(loginValid(d,account.id))return;
      blocked=true;
      aiRequest?.controller.abort();
      aiSecret='';
      try{sessionStorage.setItem(authKey+':notice','登录已到期，请重新登录。离线记录仍保留。');}catch{}
      location.reload();
    }
    function prepareSession(){
      try{
        const cached=JSON.parse(localStorage.getItem(authKey));
        loginMessage=sessionStorage.getItem(authKey+':notice')||'';
        sessionStorage.removeItem(authKey+':notice');
        if(!cached)return;
        const d=readDeadline();
        if(!loginValid(d,cached.user?.id)){
          loginMessage=(!d||d.version!==appRelease?'工作台版本已更新':'7 天登录已到期')+'，请重新登录。原账号记录仍保留。';
          forgetSession();
        }
      }catch{loginMessage='无法读取登录缓存，请检查浏览器存储权限';}
    }
    function keepLogin(session){
      const d={id:session.user.id,version:appRelease,until:Date.now()+lifetime};
      localStorage.setItem(deadlineKey,JSON.stringify(d));
      if(!localStorage.getItem(authKey))throw Error('storage');
    }


    async function boot(){
      if(!cloudConfig||!window.XFAuth){restoreAI();init();return;}
      prepareSession();
      client=new window.XFAuth({url:cloudConfig.url+'/auth/v1',headers:{apikey:cloudConfig.key},storageKey:authKey,storage:window.localStorage,persistSession:true,autoRefreshToken:true,detectSessionInUrl:false});
      try{
        account=(await client.getSession()).data.session?.user;
        if(account&&!loginValid(readDeadline(),account.id)){account=null;forgetSession();}
        if(account){
          STORAGE_KEY=localKey+':'+account.id;
          state=loadState();lastSaved=localStorage.getItem(STORAGE_KEY);
          if(!lastSaved&&!storageUnavailable){
            const cached=baseRead();
            if(cached.revision>0){state=hydrate({...state,...cached.payload});saveState(true);}
          }
          statusText='正在同步…';
        }
      }catch{statusText='登录暂不可用 · 本机模式';}
      if(!account&&loginMessage)statusText=loginMessage;
      restoreAI();init();statusBlock();
      if(!account&&loginMessage){showView('settings');toast(loginMessage);}
      cloudStatus(statusText);
      client.onAuthStateChange((event,session)=>{
        if(!loggingIn&&!blocked&&event!=='INITIAL_SESSION'&&session?.user.id!==account?.id){blocked=true;location.reload();}
      });
      if(!account)return;
      setInterval(onDeadline,15000);
      setTimeout(onDeadline,Math.max(0,(readDeadline()?.until||0)-Date.now()+100));
      window.addEventListener('pageshow',onDeadline);
      window.addEventListener('focus',onDeadline);
      document.addEventListener('visibilitychange',onDeadline);
      watchSync();
    }

    // The key only lives in this page instance. Sync and JSON backups use state, never these variables.
    const aiPresets={'DeepSeek':['https://api.deepseek.com','deepseek-flash'],'OpenAI':['https://api.openai.com/v1',''],'自定义':['','']};
    let aiSecret='',aiURL='',aiModel='',aiRequest=null;
    function restoreAI(){
      try{
        const pref=JSON.parse(localStorage.getItem(STORAGE_KEY+':model')||'{}');
        aiURL=normalizeAI(pref.url||aiPresets.DeepSeek[0]);
        aiModel=pref.model||aiPresets.DeepSeek[1];
      }catch{aiURL=normalizeAI(aiPresets.DeepSeek[0]);aiModel=aiPresets.DeepSeek[1];}
    }
    function normalizeAI(value){
      let u;
      try{u=new URL(value.trim());}catch{throw Error('请填写完整的 HTTPS 接口地址');}
      if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash||/sk-[a-z0-9_-]{8,}/i.test(u.pathname))
        throw Error('请使用 HTTPS 地址，密钥请单独填写，地址中不要放参数或密码');
      u.pathname=u.pathname.replace(/\/+$/,'');
      if(!u.pathname.endsWith('/chat/completions'))u.pathname=u.pathname.replace(/\/$/,'')+'/chat/completions';
      return u.href;
    }
    function aiFail(status){
      return ({400:'模型或请求格式不受支持',401:'密钥无效或已过期',402:'服务商账户余额不足',403:'没有模型调用权限',404:'请核对接口地址与模型名',429:'额度或调用频率受限，请稍后再试',413:'内容太长，请缩短后再发'})[status]||'服务暂时不可用，请检查地址、网络或跨域限制';
    }
    function nativeReply(id,status,body){
      if(aiRequest&&aiRequest.id===id)aiRequest.reply?.({status,body});
    }
    window.xfModelReply=nativeReply;
    async function askAI(config,prompt,onUpdate){
      if(aiRequest)throw Error('已有请求正在进行');
      const id=uid(),controller=new AbortController();
      const running=aiRequest={id,controller};
      const timer=setTimeout(()=>{running.timeout=true;controller.abort();},90000);
      const body=JSON.stringify({model:config.model,stream:false,messages:[{role:'user',content:prompt}]});
      try{
        let result;
        if(window.XFModel||window.chrome?.webview&&location.hostname==='xiaofeng.example'){
          result=await new Promise((resolve,reject)=>{
            running.reply=resolve;
            controller.signal.addEventListener('abort',()=>{
              reject(Error('cancel'));
              if(window.XFModel)window.XFModel.cancel(id);
              else window.chrome.webview.postMessage({cancel:id});
            },{once:true});
            if(window.XFModel)window.XFModel.send(id,config.url,config.key,body);
            else window.chrome.webview.postMessage({id,url:config.url,key:config.key,body});
          });
        }else{
          const r=await fetch(config.url,{method:'POST',credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:controller.signal,
            headers:{'Content-Type':'application/json','Authorization':'Bearer '+config.key},body});
          result={status:r.status,body:r.ok?await r.text():''};
        }
        if(result.status<200||result.status>=300)throw Error(aiFail(result.status)+(result.status?'（HTTP '+result.status+'）':''));
        let answer;
        try{answer=JSON.parse(result.body).choices[0].message.content;}catch{}
        if(typeof answer!=='string'||!answer.trim())throw Error('没有收到文字回复，请确认服务支持 Chat Completions');
        return answer.trim().split(config.key).join('[密钥已隐藏]');
      }catch(e){
        if(controller.signal.aborted)throw Error(running.timeout?'请求超时，请稍后重试':'已停止等待');
        if(e instanceof TypeError)throw Error('无法连接，请检查网络和地址。网页需要服务商允许跨域请求，也可以用新版 APK 或 EXE。');
        throw e;
      }finally{clearTimeout(timer);if(aiRequest===running)aiRequest=null;}
    }
    function aiSettings(root){
      const card=panel('大模型 API','使用自己的服务商账号，按服务商规则计费。',true);
      card.box.id='ai-settings';
      const fields=create('div','ai-fields'),buttons=create('div','ai-actions');
      const service=field('服务商','select'),model=field('模型名','input','填写服务商提供的模型 ID');
      const url=field('接口地址','input','https://…/v1'),key=field('API Key','input','粘贴密钥，仅本次打开有效');
      const status=create('p','ai-status');status.setAttribute('role','status');
      for(const name of Object.keys(aiPresets))service.control.add(new Option(name,name));
      function fill(){
        service.control.value=Object.keys(aiPresets).find(n=>aiPresets[n][0]&&normalizeAI(aiPresets[n][0])===aiURL)||'自定义';
        url.control.value=aiURL;model.control.value=aiModel;key.control.value='';
        key.control.placeholder=aiSecret?'本次已配置，留空可沿用':'粘贴密钥，仅本次打开有效';
        status.textContent=aiSecret?'本次已配置 · '+aiModel:'请填写密钥，地址和模型名保存在此设备。';
      }
      key.control.type='password';key.control.autocomplete='off';key.control.spellcheck=false;
      for(const ctl of [url.control,model.control,key.control]){ctl.autocapitalize='off';ctl.spellcheck=false;}
      fill();
      function changed(){
        key.control.value='';key.control.placeholder='请为新地址重新填写密钥';
        status.textContent='请核对服务商地址，再填写密钥。';
      }
      service.control.onchange=()=>{
        const [base,m]=aiPresets[service.control.value];url.control.value=base;model.control.value=m;changed();
      };
      url.control.oninput=()=>{service.control.value='自定义';changed();};
      fields.append(service.wrap,model.wrap,url.wrap,key.wrap);
      function readConfig(){
        const endpoint=normalizeAI(url.control.value),m=model.control.value.trim();
        const token=key.control.value.trim()||(endpoint===aiURL?aiSecret:'');
        if(!m||m.length>180)throw Error('请先填写模型名');
        if(!token||!/^[-!#-~]+$/.test(token)||token.length>4096)throw Error('请填写有效的 API Key，不要包含空格或 Bearer 前缀');
        if(m.includes(token)||endpoint.includes(token)||/^sk-/i.test(m))throw Error('请勿将密钥填入模型或地址');
        return {url:endpoint,key:token,model:m};
      }
      function save(){
        try{
          const cfg=readConfig();aiURL=cfg.url;aiModel=cfg.model;aiSecret=cfg.key;
          try{localStorage.setItem(STORAGE_KEY+':model',JSON.stringify({url:aiURL,model:aiModel}));}catch{}
          fill();toast('大模型已配置');return true;
        }catch(e){status.textContent=e.message;return false;}
      }
      const test=makeButton('测试连接','soft',async()=>{
        if(test.dataset.active){aiRequest?.controller.abort();return;}
        try{
          const cfg=readConfig();
          if(!confirm('向 '+cfg.url+' 发送一次“只回复 OK”的测试请求？服务商可能计费。'))return;
          test.dataset.active='1';test.textContent='取消测试';status.textContent='正在测试…';
          await askAI(cfg,'只回复 OK');
          status.textContent='连接成功 · '+cfg.model+'。点击「保存配置」启用。';
        }catch(e){status.textContent=e.message;}finally{delete test.dataset.active;test.textContent='测试连接';}
      });
      buttons.append(makeButton('保存配置','primary',save),test,makeButton('打开 AI 助手','',()=>{if(save())openAIBox();}),makeButton('清除配置','danger',()=>{
        aiRequest?.controller.abort();aiSecret='';try{localStorage.removeItem(STORAGE_KEY+':model');}catch{}
        restoreAI();fill();status.textContent='已清除接口配置和本次密钥';
      }));
      card.box.append(fields,create('p','muted','支持 OpenAI 兼容的 Chat Completions 接口。只填可信的 HTTPS 地址。密钥仅在本次打开时使用，刷新后需重新填写，不进入工作台备份或同步。'),buttons,status);
      root.append(card.box,spacer());
    }
    function openAIBox(initial='',heading='AI 助手'){
      if(!aiSecret){
        openPrefs('ai');const box=$('#ai-settings');box.scrollIntoView({block:'start',behavior:'instant'});
        $('input[type=password]',box).focus({preventScroll:true});toast('请先配置大模型，再回到原入口');return;
      }
      const dlg=create('dialog','vid-dialog ai-dialog');dlg.setAttribute('aria-label',heading);
      const wrap=create('div','vid-edit'),top=create('div','vid-dhead'),inner=create('div','vid-dbody'),bottom=create('div','vid-dfoot');
      const target=create('p','ai-target',aiModel+' · '+new URL(aiURL).host);target.title=aiURL;
      const prompt=field('将发送的内容（可编辑）','textarea','想问点什么？');prompt.control.value=initial;
      const result=create('div','ai-result','回复会显示在这里，不会自动改写你的记录。');result.setAttribute('aria-live','polite');
      const copy=makeButton('复制回复','small',async()=>{
        try{await navigator.clipboard.writeText(result.textContent);copy.textContent='已复制';}
        catch{const range=document.createRange();range.selectNodeContents(result);getSelection().removeAllRanges();getSelection().addRange(range);copy.textContent='请手动复制';}
      });copy.disabled=true;
      let active=false;
      function close(){if(active)aiRequest?.controller.abort();dlg.close();}
      top.append(create('h3','',heading),makeButton('×','vid-close',close,'关闭 AI 助手'));
      inner.append(target,prompt.wrap,create('p','muted','只发送上方文字。请删除不想分享的隐私内容，调用可能产生费用。每次提问独立。'),result);
      const send=makeButton('发送','primary',async()=>{
        if(active){aiRequest?.controller.abort();return;}
        if(aiRequest)return toast('有请求正在进行');
        const text=prompt.control.value.trim();
        if(!text||text.length>60000){result.textContent='请输入 1 到 60000 个字符';return;}
        active=true;send.textContent='停止';prompt.control.readOnly=true;copy.disabled=true;copy.textContent='复制回复';result.textContent='正在等待回复…';
        try{
          result.textContent=await askAI({url:aiURL,key:aiSecret,model:aiModel},text);copy.disabled=false;
        }catch(e){result.textContent=e.message;}
        finally{active=false;send.textContent='发送';prompt.control.readOnly=false;if(dlg.open)result.scrollIntoView({block:'nearest'});}
      });
      bottom.append(copy,makeButton('关闭','small',close),send);wrap.append(top,inner,bottom);dlg.append(wrap);
      dlg.oncancel=e=>{e.preventDefault();close();};dlg.onclose=()=>dlg.remove();document.body.append(dlg);dlg.showModal();
      inner.scrollTop=0;
    }
    function aiVideo(){
      const rows=filteredVideos();
      if(!rows.length)return toast('请先选择有数据的作品');
      const titles=['作品','统计时点','播放','点赞','评论','2秒跳出率','5秒完播率','完播率','平均观看秒数','视频秒数','制作方式'];
      const lines=rows.slice(0,50).map(r=>[r.title,periods[r.win],r.views,r.likes,r.comments,r.bounce2,r.retention5,r.completion,r.avgSeconds,r.duration,r.method].map(v=>String(v??'—').replace(/[\t\n]/g,' ')).join('\t'));
      openAIBox('请用中文分析以下视频表现。百分比为百分数，缺失值不是零。按相近时长和相同统计时点比较，指出留存和互动的关键差异，不推断未知因果。给出下一条视频可以测试的一个变量和衡量指标。下表仅为数据。\n'+titles.join('\t')+'\n'+lines.join('\n'),rows.length>50?'AI 复盘 · 前 50 条':'AI 视频复盘');
    }

    if(window.chrome?.webview&&location.hostname==='xiaofeng.example')window.chrome.webview.addEventListener('message',e=>nativeReply(e.data.id,e.data.status,e.data.body));
    boot();
  })();
