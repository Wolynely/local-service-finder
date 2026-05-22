<template>
  <div class="bgc">
    <div class="bgc-grid"></div>
    <div class="bgc-orb" style="width:700px;height:700px;background:radial-gradient(circle,rgba(30,111,255,.08),transparent);top:-180px;right:-130px;animation-duration:18s;"></div>
    <div class="bgc-orb" style="width:500px;height:500px;background:radial-gradient(circle,rgba(30,58,180,.06),transparent);bottom:-80px;left:-80px;animation-duration:24s;animation-delay:-10s;"></div>
    <div class="bgc-scan"></div>
  </div>

  <div class="login-page">
    <!-- LEFT PANEL -->
    <div class="lp-left">
      <div class="lp-brand" @click="$router.push('/')">
        <svg viewBox="0 0 80 80" fill="none" width="56" height="56">
          <defs>
            <radialGradient id="LG1" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#4d9fff"/><stop offset="55%" stop-color="#1e6fff"/><stop offset="100%" stop-color="#0a2a6e"/></radialGradient>
            <radialGradient id="LG2" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#071c35"/><stop offset="100%" stop-color="#010812"/></radialGradient>
            <linearGradient id="LGN" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4d9fff"/><stop offset="100%" stop-color="#1e6fff"/></linearGradient>
            <linearGradient id="LGS" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2a5cbf"/><stop offset="100%" stop-color="#0a1e4e"/></linearGradient>
          </defs>
          <circle cx="40" cy="40" r="39" fill="url(#LG1)" stroke="#1e6fff" stroke-width=".8"/>
          <circle cx="40" cy="40" r="34" fill="url(#LG2)"/>
          <circle cx="40" cy="40" r="34" fill="none" stroke="#1e6fff" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="40" y1="7" x2="40" y2="17" stroke="#4d9fff" stroke-width="2.2"/>
          <line x1="40" y1="63" x2="40" y2="73" stroke="#1e6fff" stroke-width="1.5"/>
          <line x1="7" y1="40" x2="17" y2="40" stroke="#1e6fff" stroke-width="1.5"/>
          <line x1="63" y1="40" x2="73" y2="40" stroke="#1e6fff" stroke-width="1.5"/>
          <text x="40" y="30" text-anchor="middle" fill="#4d9fff" font-size="8" font-family="Algerian" font-weight="900">N</text>
          <text x="40" y="58.5" text-anchor="middle" fill="#1e6fff" font-size="6.5" font-family="Algerian" font-weight="700">S</text>
          <text x="15.5" y="43.5" text-anchor="middle" fill="#1e6fff" font-size="6.5" font-family="Algerian" font-weight="700">W</text>
          <text x="64.5" y="43.5" text-anchor="middle" fill="#1e6fff" font-size="6.5" font-family="Algerian" font-weight="700">E</text>
          <polygon points="40,17 43,36.5 40,39.5 37,36.5" fill="url(#LGN)"/>
          <polygon points="40,63 43,43.5 40,40.5 37,43.5" fill="url(#LGS)"/>
          <polygon points="17,40 36.5,37 39.5,40 36.5,43" fill="url(#LGS)"/>
          <polygon points="63,40 43.5,37 40.5,40 43.5,43" fill="url(#LGN)"/>
          <circle cx="40" cy="40" r="5" fill="url(#LG1)" stroke="#0a2a6e" stroke-width="1"/>
          <circle cx="40" cy="40" r="2.5" fill="white" opacity=".95"/>
        </svg>
        <div>
          <div class="lp-brand-name">Local Service Finder</div>
          <div class="lp-brand-sub">🇷🇼 Rwanda · 150K+ Services</div>
        </div>
      </div>

      <div class="lp-hero">
        <div class="lp-hero-tag">Welcome Back</div>
        <h1 class="lp-hero-tit">Sign In to<br><em>Your Account</em></h1>
        <p class="lp-hero-sub">Access thousands of verified local services across all 30 districts of Rwanda.</p>
        <div class="lp-stats">
          <div class="lpst"><div class="lpst-n">150K+</div><div class="lpst-l">Services</div></div>
          <div class="lpst"><div class="lpst-n">30</div><div class="lpst-l">Districts</div></div>
          <div class="lpst"><div class="lpst-n">50K+</div><div class="lpst-l">Users</div></div>
          <div class="lpst"><div class="lpst-n">4.8★</div><div class="lpst-l">Rating</div></div>
        </div>
      </div>

      <div class="lp-cats">
        <span class="lp-cat">🏥 Healthcare</span>
        <span class="lp-cat">🍽️ Food</span>
        <span class="lp-cat">🎓 Education</span>
        <span class="lp-cat">🏨 Hotels</span>
        <span class="lp-cat">💊 Pharmacy</span>
        <span class="lp-cat">🚗 Transport</span>
      </div>
    </div>

    <!-- RIGHT PANEL: LOGIN FORM -->
    <div class="lp-right">
      <div class="lp-card">
        <!-- Top accent -->
        <div class="lp-card-top"></div>

        <div class="lp-card-body">
          <div class="lp-form-tag">Sign In</div>
          <h2 class="lp-form-tit">Welcome back 👋</h2>
          <p class="lp-form-sub">Don't have an account? <router-link to="/register" class="lp-link">Create one free</router-link></p>

          <!-- Google -->
          <button class="g-btn" @click="doGoogle">
            <svg viewBox="0 0 24 24" style="width:18px;height:18px;">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          <div class="gdiv">or sign in with email</div>

          <!-- Form -->
          <div class="fg">
            <label class="flbl">Email Address</label>
            <div class="fi-wrap">
              <i class="fas fa-envelope fi-ico"></i>
              <input class="finp" v-model="email" type="email" placeholder="your@email.com" @keydown.enter="doLogin">
            </div>
          </div>

          <div class="fg">
            <label class="flbl">Password</label>
            <div class="fi-wrap">
              <i class="fas fa-lock fi-ico"></i>
              <input class="finp" v-model="password" :type="showPw ? 'text' : 'password'" placeholder="Enter your password" @keydown.enter="doLogin">
              <button class="pw-eye" @click="showPw = !showPw">
                <i :class="showPw ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
              </button>
            </div>
          </div>

          <div class="lp-row">
            <label class="lp-check">
              <input type="checkbox" v-model="remember">
              <span>Remember me</span>
            </label>
            <a class="lp-link" href="#" @click.prevent="showForgot">Forgot password?</a>
          </div>

          <button class="lp-btn" :class="{loading: isLoading}" @click="doLogin">
            <span v-if="!isLoading"><i class="fas fa-sign-in-alt"></i> Sign In</span>
            <span v-else><i class="fas fa-spinner fa-spin"></i> Signing in...</span>
          </button>

          <div v-if="errMsg" class="lp-err"><i class="fas fa-exclamation-circle"></i> {{ errMsg }}</div>

          <div class="lp-divider"></div>

          <div class="lp-register-hint">
            New to Rwanda's #1 service finder?
            <router-link to="/register" class="lp-link lp-link-bold">Create a free account →</router-link>
          </div>
        </div>
      </div>

      <div class="lp-footer-note">
        <span>🔒 Secure &amp; Private</span>
        <span>🇷🇼 Made in Rwanda</span>
        <span>⚡ Fast Access</span>
      </div>
    </div>
  </div>

  <!-- Google mock modal -->
  <div class="google-modal-bg" :class="{on: googleModalOpen}">
    <div class="google-modal">
      <svg class="gm-logo" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
      </svg>
      <div class="gm-title">Sign in with Google</div>
      <div class="gm-sub">Choose an account to continue to <strong>Local Service Finder</strong></div>
      <hr class="gm-divider">
      <div class="gm-account" @click="selectGoogle('Grace','Mukamana','grace.mukamana@gmail.com','#4285F4')">
        <div class="gm-ava" style="background:#4285F4">G</div>
        <div><div class="gm-aname">Grace Mukamana</div><div class="gm-aemail">grace.mukamana@gmail.com</div></div>
        <i class="fas fa-chevron-right" style="margin-left:auto;color:#5f6368;font-size:10px;"></i>
      </div>
      <div class="gm-account" @click="selectGoogle('Jean','Niyonzima','jean.niyonzima@gmail.com','#34A853')">
        <div class="gm-ava" style="background:#34A853">J</div>
        <div><div class="gm-aname">Jean Niyonzima</div><div class="gm-aemail">jean.niyonzima@gmail.com</div></div>
        <i class="fas fa-chevron-right" style="margin-left:auto;color:#5f6368;font-size:10px;"></i>
      </div>
      <div class="gm-add" @click="googleModalOpen=false">
        <div class="gm-add-ico"><i class="fas fa-plus"></i></div>
        <div class="gm-add-txt">Use another account</div>
      </div>
      <hr class="gm-divider">
      <div class="gm-privacy">Google will share your name, email and profile with Local Service Finder.</div>
      <div class="gm-close-row"><button class="gm-close-btn" @click="googleModalOpen=false">Cancel</button></div>
    </div>
  </div>

  <!-- Toast -->
  <div class="toast" :class="[{on:toastVisible}, toastType]">
    <i :class="{'fas fa-check-circle':toastType==='success','fas fa-times-circle':toastType==='error','fas fa-info-circle':toastType==='info'}"></i>
    <span>{{ toastMsg }}</span>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const email = ref('')
const password = ref('')
const showPw = ref(false)
const remember = ref(false)
const isLoading = ref(false)
const errMsg = ref('')
const googleModalOpen = ref(false)
const toastMsg = ref('')
const toastType = ref('info')
const toastVisible = ref(false)

let toastTimer = null
function showToast(msg, type = 'info') {
  toastMsg.value = msg; toastType.value = type; toastVisible.value = true
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { toastVisible.value = false }, 3000)
}

function doGoogle() { googleModalOpen.value = true }

function selectGoogle(fn, ln, eml, color) {
  googleModalOpen.value = false
  const u = { id: Date.now(), fn, ln, email: eml, color, joined: new Date().toLocaleDateString(), google: true }
  const users = JSON.parse(localStorage.getItem('lsf_users') || '[]')
  const ex = users.find(x => x.email === eml)
  if (!ex) { users.push(u); localStorage.setItem('lsf_users', JSON.stringify(users)) }
  localStorage.setItem('lsf_cu', JSON.stringify(ex || u))
  showToast('Welcome, ' + fn + '! 🎉', 'success')
  setTimeout(() => router.push('/dashboard'), 900)
}

async function doLogin() {
  errMsg.value = ''
  if (!email.value || !password.value) { errMsg.value = 'Please fill in email and password.'; return }
  isLoading.value = true
  await new Promise(r => setTimeout(r, 900))
  const users = JSON.parse(localStorage.getItem('lsf_users') || '[]')
  const u = users.find(x => x.email === email.value && x.pw === password.value)
  isLoading.value = false
  if (!u) { errMsg.value = 'Invalid email or password. Please try again.'; return }
  localStorage.setItem('lsf_cu', JSON.stringify(u))
  showToast('Welcome back, ' + u.fn + '! 🎉', 'success')
  setTimeout(() => router.push('/dashboard'), 900)
}

function showForgot() {
  showToast('Password reset email sent! Check your inbox.', 'success')
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&display=swap');

:root {
  --bg:#010812;--bg2:#020d1c;--bg3:#041428;--bg4:#071c35;
  --g:rgba(255,255,255,.04);--g2:rgba(255,255,255,.07);--g3:rgba(255,255,255,.11);
  --b:rgba(100,160,255,.10);--b2:rgba(100,160,255,.18);--b3:rgba(100,160,255,.28);
  --tx:#e8f0ff;--tx2:#7a9acc;--tx3:#3a5a8a;
  --red:#ff3b5c;--grn:#22c55e;
  --a:#1e6fff;--a2:#4d9fff;--a3:#c7dfff;
  --ag:linear-gradient(135deg,#0a2a6e,#1e6fff,#4d9fff,#a0cfff,#1e6fff);
  --ag2:linear-gradient(90deg,#1e6fff,#4d9fff,#a0cfff,#1e6fff);
  --agb:linear-gradient(135deg,#1e6fff,#4d9fff);
  --ff:'Algerian','Palatino Linotype',serif;
  --fm:'Algerian','Palatino Linotype',serif;
}

* { margin:0; padding:0; box-sizing:border-box; }

.bgc { position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden; }
.bgc-grid { position:absolute;inset:0;background-image:linear-gradient(rgba(30,111,255,.028) 1px,transparent 1px),linear-gradient(90deg,rgba(30,111,255,.028) 1px,transparent 1px);background-size:54px 54px;animation:gMove 28s linear infinite; }
@keyframes gMove{to{background-position:54px 54px}}
.bgc-orb { position:absolute;border-radius:50%;filter:blur(120px);animation:orbF ease-in-out infinite; }
@keyframes orbF{0%,100%{transform:translate(0,0)scale(1)}40%{transform:translate(35px,-28px)scale(1.07)}70%{transform:translate(-22px,18px)scale(.94)}}
.bgc-scan { position:absolute;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--a),transparent);opacity:.14;animation:scanL 11s ease-in-out infinite; }
@keyframes scanL{0%{top:-2px;opacity:0}5%{opacity:.22}92%{opacity:.1}100%{top:100vh;opacity:0}}
@keyframes gAnim{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}

.login-page {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  font-family: var(--ff);
  background: var(--bg);
  color: var(--tx);
}

/* LEFT PANEL */
.lp-left {
  background: linear-gradient(160deg, rgba(30,111,255,.06) 0%, rgba(1,8,18,0) 100%);
  border-right: 1px solid var(--b);
  padding: 36px 44px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
}
.lp-left::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: var(--ag2);
  background-size: 200%;
  animation: gAnim 4s ease infinite;
}

.lp-brand {
  display: flex;
  align-items: center;
  gap: 14px;
  cursor: pointer;
}
.lp-brand svg {
  filter: drop-shadow(0 0 18px rgba(30,111,255,.7));
  animation: rotateLogo 20s linear infinite;
}
@keyframes rotateLogo{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
.lp-brand-name {
  font-family: 'Algerian','Palatino Linotype',serif;
  font-size: 14px;
  font-weight: 900;
  letter-spacing: 2px;
  text-transform: uppercase;
  background: var(--ag);
  background-size: 300%;
  animation: gAnim 4s ease infinite;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.lp-brand-sub { font-family: var(--fm); font-size: 9px; color: var(--tx2); letter-spacing: 1.5px; margin-top: 3px; }

.lp-hero { flex: 1; display: flex; flex-direction: column; justify-content: center; padding: 40px 0; }
.lp-hero-tag {
  font-family: var(--fm);
  font-size: 8px;
  font-weight: 800;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--a2);
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.lp-hero-tag::before { content:''; display:inline-block; width:20px; height:2px; background:var(--agb); border-radius:2px; }

.lp-hero-tit {
  font-family: 'Algerian','Palatino Linotype',serif;
  font-size: clamp(28px, 3vw, 48px);
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: 16px;
}
.lp-hero-tit em {
  font-style: italic;
  background: var(--ag);
  background-size: 300%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gAnim 5s ease infinite;
}
.lp-hero-sub { font-family: var(--fm); font-size: 13px; color: var(--tx2); line-height: 1.8; max-width: 380px; margin-bottom: 28px; }

.lp-stats { display: flex; gap: 20px; flex-wrap: wrap; }
.lpst { text-align: center; }
.lpst-n {
  font-family: 'Algerian','Palatino Linotype',serif;
  font-size: 22px;
  font-weight: 900;
  background: var(--ag);
  background-size: 300%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gAnim 5s ease infinite;
}
.lpst-l { font-family: var(--fm); font-size: 8px; letter-spacing: 2px; text-transform: uppercase; color: var(--tx3); margin-top: 2px; }

.lp-cats { display: flex; flex-wrap: wrap; gap: 7px; }
.lp-cat {
  padding: 5px 12px;
  border-radius: 100px;
  background: rgba(30,111,255,.08);
  border: 1px solid rgba(30,111,255,.2);
  color: var(--tx2);
  font-family: var(--fm);
  font-size: 10px;
  animation: fadeUp .6s ease both;
}

/* RIGHT PANEL */
.lp-right {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 36px 44px;
  gap: 18px;
}

.lp-card {
  background: rgba(2,13,28,.95);
  border: 1.5px solid var(--b2);
  border-radius: 22px;
  width: 100%;
  max-width: 440px;
  overflow: hidden;
  box-shadow: 0 32px 80px rgba(0,0,0,.7), 0 0 40px rgba(30,111,255,.08);
  animation: fadeUp .5s ease both;
}
.lp-card-top {
  height: 4px;
  background: var(--ag2);
  background-size: 200%;
  animation: gAnim 4s ease infinite;
}
.lp-card-body { padding: 28px 26px 30px; }

.lp-form-tag {
  font-family: var(--fm);
  font-size: 8px;
  font-weight: 800;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--a2);
  margin-bottom: 8px;
}
.lp-form-tit {
  font-family: 'Algerian','Palatino Linotype',serif;
  font-size: 22px;
  font-weight: 900;
  margin-bottom: 6px;
}
.lp-form-sub { font-family: var(--fm); font-size: 11.5px; color: var(--tx2); margin-bottom: 20px; }

.lp-link { color: var(--a2); text-decoration: none; font-weight: 700; transition: color .2s; }
.lp-link:hover { color: var(--a3); }
.lp-link-bold { font-size: 12px; display: inline-block; margin-top: 6px; }

.g-btn {
  width: 100%; padding: 11px;
  border-radius: 12px;
  border: 1.5px solid #dadce0;
  background: #fff;
  font-family: sans-serif;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  color: #202124;
  margin-bottom: 14px;
  transition: background .15s;
}
.g-btn:hover { background: #f8f9fa; }

.gdiv {
  text-align: center;
  font-family: var(--fm);
  font-size: 10px;
  color: var(--tx3);
  margin-bottom: 14px;
  position: relative;
}
.gdiv::before, .gdiv::after { content:''; position:absolute; top:50%; width:35%; height:1px; background:var(--b); }
.gdiv::before { left:0; } .gdiv::after { right:0; }

.fg { margin-bottom: 12px; }
.flbl {
  font-family: var(--fm);
  font-size: 9px;
  font-weight: 800;
  color: var(--tx3);
  letter-spacing: 1px;
  text-transform: uppercase;
  display: block;
  margin-bottom: 5px;
}
.fi-wrap {
  position: relative;
  display: flex;
  align-items: center;
}
.fi-ico {
  position: absolute;
  left: 12px;
  color: var(--tx3);
  font-size: 12px;
}
.finp {
  width: 100%;
  padding: 10px 40px 10px 36px;
  border-radius: 11px;
  border: 1.5px solid var(--b2);
  background: var(--g2);
  color: var(--tx);
  font-family: var(--fm);
  font-size: 12px;
  outline: none;
  transition: border-color .2s, box-shadow .2s;
}
.finp:focus { border-color: rgba(30,111,255,.5); box-shadow: 0 0 0 4px rgba(30,111,255,.06); }
.finp::placeholder { color: var(--tx3); font-weight: 400; }
.pw-eye {
  position: absolute;
  right: 10px;
  border: none;
  background: transparent;
  color: var(--tx3);
  cursor: pointer;
  font-size: 12px;
}

.lp-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}
.lp-check {
  display: flex;
  align-items: center;
  gap: 7px;
  font-family: var(--fm);
  font-size: 11px;
  color: var(--tx2);
  cursor: pointer;
}
.lp-check input { accent-color: var(--a2); width: 14px; height: 14px; }

.lp-btn {
  width: 100%;
  padding: 13px;
  border-radius: 12px;
  border: none;
  background: var(--agb);
  background-size: 200%;
  animation: gAnim 4s ease infinite;
  color: #fff;
  font-family: var(--fm);
  font-size: 12px;
  font-weight: 800;
  cursor: pointer;
  transition: filter .2s, opacity .2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  letter-spacing: .5px;
}
.lp-btn:hover { filter: brightness(1.1); }
.lp-btn.loading { opacity: .75; cursor: not-allowed; }

.lp-err {
  margin-top: 10px;
  padding: 9px 13px;
  border-radius: 10px;
  background: rgba(255,59,92,.1);
  border: 1px solid rgba(255,59,92,.25);
  color: var(--red);
  font-family: var(--fm);
  font-size: 11px;
  display: flex;
  align-items: center;
  gap: 7px;
  animation: shake .3s ease;
}
@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}

.lp-divider { height: 1px; background: var(--b); margin: 18px 0; }
.lp-register-hint { text-align: center; font-family: var(--fm); font-size: 11.5px; color: var(--tx2); }

.lp-footer-note {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  justify-content: center;
  font-family: var(--fm);
  font-size: 10px;
  color: var(--tx3);
}

/* Google modal */
.google-modal-bg { position:fixed;inset:0;background:rgba(0,0,0,.82);z-index:9000;display:none;align-items:center;justify-content:center;backdrop-filter:blur(8px); }
.google-modal-bg.on { display:flex;animation:zoomIn .2s ease; }
.google-modal { background:#fff;border-radius:18px;padding:32px 28px 24px;width:360px;max-width:90vw;box-shadow:0 40px 100px rgba(0,0,0,.5);color:#202124;font-family:'Algerian',serif; }
.gm-logo { width:48px;height:48px;margin:0 auto 12px;display:block; }
.gm-title { text-align:center;font-size:22px;font-weight:700;color:#202124;margin-bottom:4px; }
.gm-sub { text-align:center;font-size:13px;color:#5f6368;margin-bottom:20px;font-family:sans-serif; }
.gm-divider { border:none;border-top:1px solid #e0e0e0;margin:14px 0; }
.gm-account { display:flex;align-items:center;gap:12px;padding:12px 14px;border:1.5px solid #e0e0e0;border-radius:10px;cursor:pointer;transition:all .15s;margin-bottom:8px;font-family:sans-serif; }
.gm-account:hover { background:#f8f9fa;border-color:#4285F4; }
.gm-ava { width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:700;color:#fff;flex-shrink:0; }
.gm-aname { font-size:13px;font-weight:600;color:#202124; }
.gm-aemail { font-size:11px;color:#5f6368; }
.gm-add { padding:10px 14px;display:flex;align-items:center;gap:10px;cursor:pointer;border-radius:10px;transition:background .15s;font-family:sans-serif; }
.gm-add:hover { background:#f8f9fa; }
.gm-add-ico { width:36px;height:36px;border:2px solid #e0e0e0;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#5f6368;font-size:14px; }
.gm-add-txt { font-size:13px;color:#202124;font-weight:500; }
.gm-close-row { display:flex;justify-content:flex-end;margin-top:16px; }
.gm-close-btn { padding:8px 20px;border:none;background:transparent;color:#1a73e8;font-size:12px;font-weight:700;cursor:pointer;border-radius:8px;transition:background .15s;font-family:sans-serif; }
.gm-close-btn:hover { background:#e8f0fe; }
.gm-privacy { text-align:center;font-size:10px;color:#5f6368;margin-top:12px;font-family:sans-serif; }

/* Toast */
.toast { position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(20px);background:var(--bg4);border:1px solid var(--b2);border-radius:100px;padding:10px 20px;font-family:var(--fm);font-size:12px;font-weight:700;box-shadow:0 8px 36px rgba(0,0,0,.6);z-index:9999;display:flex;align-items:center;gap:8px;opacity:0;transition:all .3s;pointer-events:none;backdrop-filter:blur(16px); }
.toast.on { opacity:1;transform:translateX(-50%) translateY(0); }
.toast.success { border-color:rgba(34,197,94,.35);color:#22c55e; }
.toast.error { border-color:rgba(255,59,92,.35);color:#ff3b5c; }
.toast.info { border-color:rgba(30,111,255,.35);color:var(--a2); }

@keyframes zoomIn{from{opacity:0;transform:scale(.88)}to{opacity:1;transform:scale(1)}}
@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}

@media(max-width:768px) {
  .login-page { grid-template-columns:1fr; }
  .lp-left { display:none; }
  .lp-right { padding:24px 18px; }
}
</style>