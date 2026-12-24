/** The box, the envelope and the letter. Static markup only: the letter's text is set with textContent (controller.ts).
 *  `data-src` pictures load when a visitor reaches for the mailbox. Icons: Lucide (see LICENSE). */
export const markup = `<div id="surface" data-scene="profile" lang="en" dir="ltr">
<div class="veil"></div>
<div id="mailDock">
<button id="mailbox" aria-controls="desk" aria-expanded="false" aria-label="Open mailbox">
 <span class="mail-art" aria-hidden="true">
  <span class="post">
   <img class="box" width="900" height="600" alt="" draggable="false">
   <span class="cavity"></span>
   <svg class="parcel" viewBox="0 0 900 600">
    <defs>
     <clipPath id="inside"><path d="M-272 300H316V566H-272Z"/></clipPath>
     <linearGradient id="kraft" x1="0" y1="1" x2=".9" y2="0"><stop stop-color="#fff2db"/><stop offset=".48" stop-color="#e0c5a2"/><stop offset="1" stop-color="#c2a480"/></linearGradient>
     <radialGradient id="ruby"><stop stop-color="#cf3a26"/><stop offset=".65" stop-color="#841014"/><stop offset=".85" stop-color="#bb2925"/><stop offset="1" stop-color="#5e100c"/></radialGradient>
    </defs>
    <g clip-path="url(#inside)">
     <g class="resting">
      <path fill="#08060585" d="M49 451L298 462L502 405L252 397Z"/>
      <path fill="#baa087" d="M63 435L294 445L486 393V404L294 456L63 446Z"/>
      <path fill="#fff1d9" d="M63 435L294 445V452L63 442Z"/>
      <path fill="url(#kraft)" d="M63 435L294 445L486 393L255 383Z"/>
      <path d="M63 435L270 415L294 445" fill="#fbe9cc" stroke="#ac9269" stroke-width="1.7"/>
      <path d="M255 383L263 420L486 393Z" fill="#ffedd3" stroke="#97785d" stroke-width="2"/>
      <ellipse cx="265" cy="418" rx="28" ry="10" fill="url(#ruby)" transform="rotate(-5 265 418)"/>
     </g>
    </g>
   </svg>
   <span class="rail"></span>
   <span class="lid"><span class="liner"></span>
   <svg class="door" viewBox="0 0 288 414">
    <defs>
     <linearGradient id="edge" x2="1" y2=".22">
      <stop stop-color="#707782"/><stop offset=".10" stop-color="#fff"/><stop offset=".31" stop-color="#a9a9af"/><stop offset=".58" stop-color="#ecf1f7"/><stop offset=".92" stop-color="#828690"/><stop offset="1" stop-color="#e2e5e7"/>
     </linearGradient>
     <linearGradient id="lid" x1="0" y1=".1" x2=".46" y2="1">
      <stop stop-color="#eef0f2"/><stop offset=".24" stop-color="#c7ccd2"/><stop offset=".39" stop-color="#d6d8da"/><stop offset=".64" stop-color="#aaafb6"/><stop offset=".88" stop-color="#dededc"/><stop offset="1" stop-color="#b2b5b9"/>
     </linearGradient>
     <pattern id="brush" width="12" height="5" patternUnits="userSpaceOnUse"><path d="M0 1H12" stroke="#fff" stroke-width=".85" opacity=".4"/><path d="M0 4H12" stroke="#484747" opacity=".14"/></pattern>
     <path id="panel" d="M2 411V190C2 88 62 2 144 2S286 87 286 190V411Z"/>
    </defs>
    <use href="#panel" fill="url(#lid)" stroke="#595e63" stroke-width="8"/>
    <use href="#panel" fill="url(#brush)" stroke="url(#edge)" stroke-width="9"/>
    <path d="M14 397V187C14 94 70 16 144 16S274 94 274 187V397Z" stroke="#737783" stroke-width="4" fill="none"/>
    <path d="M16 401V191C16 98 70 20 144 20S272 98 272 191V401Z" stroke="white" opacity=".72" stroke-width="4" fill="none"/>
    <path d="M20 409H82M206 409H268" stroke="#363844" stroke-width="20"/>
    <path d="M20 408H82M206 408H268" stroke="url(#edge)" stroke-width="16"/>
   </svg>
   </span>
   <span class="latch">
    <svg class="socket" viewBox="0 0 900 600">
     <defs>
      <linearGradient id="chrome" x2="1" y2=".1">
       <stop stop-color="#40454f"/><stop offset=".12" stop-color="#e5eaef"/><stop offset=".26" stop-color="#fff"/><stop offset=".47" stop-color="#9ca3aa"/><stop offset=".68" stop-color="#626771"/><stop offset=".96" stop-color="#b3bbc3"/>
      </linearGradient>
     </defs>
     <path d="M153 53L202 29L245 30L203 54Z" fill="#25282d" opacity=".24"/>
     <path d="M148 40L207 21L235 22V30L184 53L148 50Z" fill="url(#chrome)" stroke="#686f76" stroke-width="2"/>
     <path d="M148 40L205 21L235 22L180 41Z" fill="#e8ebef" stroke="#fbfcfe" stroke-width="2"/>
     <ellipse cx="209" cy="26" rx="8" ry="3" fill="#5a5a5c"/>
     <ellipse cx="209" cy="24" rx="7" ry="2" fill="#b6bcc4"/>
     <rect x="149" y="22" width="37" height="31" rx="5" fill="url(#chrome)" stroke="#646a73" stroke-width="2"/>
     <ellipse cx="167" cy="23" rx="17" ry="4" fill="#424851" stroke="#fafafa" stroke-width="2"/>
    </svg>
    <span class="pin"></span>
    <img class="clasp" src="/assets/mailbox/roof-seal.webp" width="140" height="145" alt="" draggable="false">
   </span>
   <span class="season"><span class="garland"></span><img class="mound" alt="" draggable="false"></span>
  </span>
 </span>
</button>
<button id="minimize" class="round" aria-label="Hide the mailbox" aria-controls="mailbox"><span class="lg-plate" aria-hidden="true"></span><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
</div>
<button id="restore" class="round" aria-label="Show the mailbox" aria-controls="mailbox" hidden><span class="lg-plate" aria-hidden="true"></span><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5C2 7 4 5 6.5 5H18c2.2 0 4 1.8 4 4v8Z"/><polyline points="15,9 18,9 18,11"/><path d="M6.5 5C9 5 11 7 11 9.5V17a2 2 0 0 1-2 2"/><line x1="6" x2="7" y1="10" y2="10"/></svg></button>
<div id="desk" hidden role="dialog" aria-modal="true" aria-label="A holiday letter from Dana Putra">

 <button id="exit" class="round" aria-label="Put the letter back"><span class="lg-plate" aria-hidden="true"></span><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
 <div class="stage">
  <div class="object">
    <div class="perspective"><button id="envelope" aria-label="Open the letter">
     <span class="turn">
      <span class="ridge north"></span><span class="ridge south"></span>
      <span class="ridge east"></span><span class="ridge west"></span>
      <span class="face front stock">
        <span class="postage"><img class="stamp" data-src="/assets/mailbox/stamp-bali.webp" alt="Bali postage stamp with a lakeside temple"></span>
        <img class="mark" data-src="/assets/mailbox/postmark-dec-2026.webp" width="620" height="320" alt="">
      </span>
      <span class="face back">
        <span class="bed stock"></span>
        <span class="flap"><span class="outer stock"></span><span class="inner stock"></span></span>
        <span class="insert stock"></span><span class="pocket-shade"></span>
        <span class="side left stock"></span><span class="side right stock"></span>
        <span class="bottom"><span class="stock"></span></span>
        <span class="flap-shadow"></span>
        <span class="seal"><img id="wax" data-src="/assets/mailbox/wax-seal.webp" width="384" height="384" alt="" draggable="false"></span>
      </span>
     </span>
    </button></div>
  </div>
  <div class="actions">
   <button id="cue" class="pill"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z"/><path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10"/></svg><span class="label">Press the seal to open</span></button>
   <button id="flip" class="pill"><span class="lg-plate" aria-hidden="true"></span><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2"/><path d="m15.194 13.707 3.814 1.86-1.86 3.814"/><path d="M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4"/></svg><span class="label">Turn over</span></button>
  </div>
 </div>
</div>
<dialog aria-labelledby="greeting">
 <button id="close" class="round" aria-label="Close the letter" autofocus><span class="lg-plate" aria-hidden="true"></span><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
 <div class="scroll"><article tabindex="0">
 <section class="panel first"><div class="recto stock"><div class="dateline"></div><h2 id="greeting"></h2></div><div class="verso stock" aria-hidden="true"></div></section>
 <section class="panel middle"><div class="recto stock"></div><div class="verso stock" aria-hidden="true"></div></section>
 <section class="panel last"><div class="recto stock"></div><div class="verso stock" aria-hidden="true"></div></section>
 </article></div>
</dialog>
</div>`;
