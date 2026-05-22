<template>
  <div class="bgc">
    <div class="bgc-grid"></div>
    <div class="bgc-orb" style="width:700px;height:700px;background:radial-gradient(circle,rgba(30,111,255,.08),transparent);top:-180px;right:-130px;animation-duration:18s;"></div>
    <div class="bgc-orb" style="width:500px;height:500px;background:radial-gradient(circle,rgba(30,58,180,.06),transparent);bottom:-80px;left:-80px;animation-duration:24s;animation-delay:-10s;"></div>
    <div class="bgc-scan"></div>
  </div>

  <div class="reg-page">
    <!-- LEFT PANEL -->
    <div class="lp-left">
      <div class="lp-brand" @click="$router.push('/')">
        <svg viewBox="0 0 80 80" fill="none" width="56" height="56">
          <defs>
            <radialGradient id="RG1" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#4d9fff"/><stop offset="55%" stop-color="#1e6fff"/><stop offset="100%" stop-color="#0a2a6e"/></radialGradient>
            <radialGradient id="RG2" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#071c35"/><stop offset="100%" stop-color="#010812"/></radialGradient>
            <linearGradient id="RGN" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4d9fff"/><stop offset="100%" stop-color="#1e6fff"/></linearGradient>
            <linearGradient id="RGS" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2a5cbf"/><stop offset="100%" stop-color="#0a1e4e"/></linearGradient>
          </defs>
          <circle cx="40" cy="40" r="39" fill="url(#RG1)" stroke="#1e6fff" stroke-width=".8"/>
          <circle cx="40" cy="40" r="34" fill="url(#RG2)"/>
          <circle cx="40" cy="40" r="34" fill="none" stroke="#1e6fff" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="40" y1="7" x2="40" y2="17" stroke="#4d9fff" stroke-width="2.2"/>
          <line x1="40" y1="63" x2="40" y2="73" stroke="#1e6fff" stroke-width="1.5"/>
          <line x1="7" y1="40" x2="17" y2="40" stroke="#1e6fff" stroke-width="1.5"/>
          <line x1="63" y1="40" x2="73" y2="40" stroke="#1e6fff" stroke-width="1.5"/>
          <text x="40" y="30" text-anchor="middle" fill="#4d9fff" font-size="8" font-family="Algerian" font-weight="900">N</text>
          <text x="40" y="58.5" text-anchor="middle" fill="#1e6fff" font-size="6.5" font-family="Algerian" font-weight="700">S</text>
          <text x="15.5" y="43.5" text-anchor="middle" fill="#1e6fff" font-size="6.5" font-family="Algerian" font-weight="700">W</text>
          <text x="64.5" y="43.5" text-anchor="middle" fill="#1e6fff" font-size="6.5" font-family="Algerian" font-weight="700">E</text>
          <polygon points="40,17 43,36.5 40,39.5 37,36.5" fill="url(#RGN)"/>
          <polygon points="40,63 43,43.5 40,40.5 37,43.5" fill="url(#RGS)"/>
          <polygon points="17,40 36.5,37 39.5,40 36.5,43" fill="url(#RGS)"/>
          <polygon points="63,40 43.5,37 40.5,40 43.5,43" fill="url(#RGN)"/>
          <circle cx="40" cy="40" r="5" fill="url(#RG1)" stroke="#0a2a6e" stroke-width="1"/>
          <circle cx="40" cy="40" r="2.5" fill="white" opacity=".95"/>
        </svg>
        <div>
          <div class="lp-brand-name">Local Service Finder</div>
          <div class="lp-brand-sub">🇷🇼 Rwanda · 150K+ Services</div>
        </div>
      </div>

      <div class="lp-hero">
        <div class="lp-hero-tag">Join Us Today</div>
        <h1 class="lp-hero-tit">Create Your<br><em>Free Account</em></h1>
        <p class="lp-hero-sub">Join 50K+ Rwandans already using the best local service discovery platform.</p>
        <div class="lp-perks">
          <div class="perk" v-for="p in perks" :key="p.icon">
            <span class="perk-ico">{{ p.icon }}</span>
            <div>
              <div class="perk-title">{{ p.title }}</div>
              <div class="perk-sub">{{ p.desc }}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="lp-footer-left">
        <span>Already have an account?</span>
        <router-link to="/login" class="lp-link">Sign in →</router-link>
      </div>
    </div>

    <!-- RIGHT PANEL: REGISTER FORM -->
    <div class="lp-right">
      <!-- Progress bar -->
      <div class="reg-progress">
        <div class="rp-step" :class="{done: step > 1, active: step === 1}" @click="step > 1 && (step = 1)">
          <div class="rp-dot">{{ step > 1 ? '✓' : '1' }}</div>
          <div class="rp-lbl">Account</div>
        </div>
        <div class="rp-line" :class="{done: step > 1}"></div>
        <div class="rp-step" :class="{done: step > 2, active: step === 2}">
          <div class="rp-dot">{{ step > 2 ? '✓' : '2' }}</div>
          <div class="rp-lbl">Personal</div>
        </div>
        <div class="rp-line" :class="{done: step > 2}"></div>
        <div class="rp-step" :class="{active: step === 3}">
          <div class="rp-dot">3</div>
          <div class="rp-lbl">Confirm</div>
        </div>
      </div>

      <div class="lp-card">
        <div class="lp-card-top"></div>
        <div class="lp-card-body">

          <!-- STEP 1: Account Info -->
          <div v-if="step === 1" class="step-block">
            <div class="lp-form-tag">Step 1 of 3</div>
            <h2 class="lp-form-tit">Create Account</h2>
            <p class="lp-form-sub">Already registered? <router-link to="/login" class="lp-link">Sign in</router-link></p>

            <button class="g-btn" @click="doGoogle">
              <svg viewBox="0 0 24 24" style="width:18px;height:18px;">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Sign up with Google
            </button>
            <div class="gdiv">or create with email</div>

            <div class="fg">
              <label class="flbl">Email Address *</label>
              <div class="fi-wrap">
                <i class="fas fa-envelope fi-ico"></i>
                <input class="finp" v-model="form.email" type="email" placeholder="your@email.com">
              </div>
            </div>
            <div class="fg">
              <label class="flbl">Password *</label>
              <div class="fi-wrap">
                <i class="fas fa-lock fi-ico"></i>
                <input class="finp" v-model="form.pw" :type="showPw1 ? 'text' : 'password'" placeholder="At least 8 characters">
                <button class="pw-eye" @click="showPw1 = !showPw1"><i :class="showPw1 ? 'fas fa-eye-slash' : 'fas fa-eye'"></i></button>
              </div>
              <div class="pw-strength" v-if="form.pw">
                <div class="pws-bar">
                  <div class="pws-fill" :style="{width: pwStrengthPct+'%', background: pwStrengthColor}"></div>
                </div>
                <span :style="{color: pwStrengthColor}">{{ pwStrengthLabel }}</span>
              </div>
            </div>
            <div class="fg">
              <label class="flbl">Confirm Password *</label>
              <div class="fi-wrap">
                <i class="fas fa-lock fi-ico"></i>
                <input class="finp" v-model="form.pw2" :type="showPw2 ? 'text' : 'password'" placeholder="Repeat password">
                <button class="pw-eye" @click="showPw2 = !showPw2"><i :class="showPw2 ? 'fas fa-eye-slash' : 'fas fa-eye'"></i></button>
              </div>
            </div>

            <div v-if="errMsg" class="lp-err"><i class="fas fa-exclamation-circle"></i> {{ errMsg }}</div>
            <button class="lp-btn" @click="nextStep">Continue <i class="fas fa-arrow-right"></i></button>
          </div>

          <!-- STEP 2: Personal Info -->
          <div v-if="step === 2" class="step-block">
            <div class="lp-form-tag">Step 2 of 3</div>
            <h2 class="lp-form-tit">Personal Info</h2>
            <p class="lp-form-sub">Tell us a bit about yourself.</p>

            <div class="frow">
              <div class="fg">
                <label class="flbl">First Name *</label>
                <div class="fi-wrap">
                  <i class="fas fa-user fi-ico"></i>
                  <input class="finp" v-model="form.fn" placeholder="Jean">
                </div>
              </div>
              <div class="fg">
                <label class="flbl">Last Name *</label>
                <div class="fi-wrap">
                  <i class="fas fa-user fi-ico"></i>
                  <input class="finp" v-model="form.ln" placeholder="Niyonzima">
                </div>
              </div>
            </div>

            <div class="fg">
              <label class="flbl">Phone Number</label>
              <div class="fi-wrap">
                <i class="fas fa-phone fi-ico"></i>
                <input class="finp" v-model="form.ph" placeholder="+250 788 000 000">
              </div>
            </div>

            <div class="fg">
              <label class="flbl">District</label>
              <div class="fi-wrap">
                <i class="fas fa-map-marker-alt fi-ico"></i>
                <select class="finp" v-model="form.dist" style="padding-left:36px;">
                  <option value="">Select your district...</option>
                  <option v-for="d in districts" :key="d">{{ d }}</option>
                </select>
              </div>
            </div>

            <div class="fg">
              <label class="flbl">I am looking for</label>
              <div class="reg-cats">
                <div class="reg-cat" :class="{on: form.interests.includes(c)}" v-for="c in catOptions" :key="c" @click="toggleCat(c)">{{ c }}</div>
              </div>
            </div>

            <div v-if="errMsg" class="lp-err"><i class="fas fa-exclamation-circle"></i> {{ errMsg }}</div>
            <div class="step-btns">
              <button class="lp-btn-sec" @click="step=1"><i class="fas fa-arrow-left"></i> Back</button>
              <button class="lp-btn" @click="nextStep">Continue <i class="fas fa-arrow-right"></i></button>
            </div>
          </div>

          <!-- STEP 3: Confirm -->
          <div v-if="step === 3" class="step-block">
            <div class="lp-form-tag">Step 3 of 3</div>
            <h2 class="lp-form-tit">Almost Done!</h2>
            <p class="lp-form-sub">Review your information before creating your account.</p>

            <div class="confirm-card">
              <div class="cc-ava">{{ form.fn[0] || '?' }}{{ form.ln[0] || '' }}</div>
              <div class="cc-info">
                <div class="cc-name">{{ form.fn }} {{ form.ln }}</div>
                <div class="cc-email">{{ form.email }}</div>
                <div class="cc-meta" v-if="form.dist"><i class="fas fa-map-marker-alt"></i> {{ form.dist }}</div>
                <div class="cc-meta" v-if="form.ph"><i class="fas fa-phone"></i> {{ form.ph }}</div>
              </div>
            </div>

            <div v-if="form.interests.length" style="margin-bottom:14px;">
              <div class="flbl" style="margin-bottom:7px;">Your interests</div>
              <div class="reg-cats">
                <div class="reg-cat on" v-for="c in form.interests" :key="c">{{ c }}</div>
              </div>
            </div>

            <div class="terms-row">
              <input type="checkbox" v-model="form.terms" style="width:15px;height:15px;accent-color:var(--a2);margin-top:2px;flex-shrink:0;">
              <label style="font-family:var(--fm);font-size:11.5px;color:var(--tx2);line-height:1.5;">
                I agree to the <a style="color:var(--a2);">Terms of Service</a> and <a style="color:var(--a2);">Privacy Policy</a> of Local Service Finder Rwanda.
              </label>
            </div>

            <div v-if="errMsg" class="lp-err"><i class="fas fa-exclamation-circle"></i> {{ errMsg }}</div>
            <div class="step-btns">
              <button class="lp-btn-sec" @click="step=2"><i class="fas fa-arrow-left"></i> Back</button>
              <button class="lp-btn" :class="{loading: isLoading}" @click="doRegister">
                <span v-if="!isLoading"><i class="fas fa-user-plus"></i> Create Account</span>
                <span v-else><i class="fas fa-spinner fa-spin"></i> Creating...</span>
              </button>
            </div>
          </div>

          <!-- SUCCESS -->
          <div v-if="step === 4" class="success-block">
            <div class="suc-ico">🎉</div>
            <h3 class="suc-tit">Welcome, {{ form.fn }}!</h3>
            <p class="suc-sub">Your account has been created successfully. Redirecting you to your dashboard...</p>
            <div class="suc-progress">
              <div class="suc-bar"></div>
            </div>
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
      <div class="gm-title">Sign up with Google</div>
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

  <div class="toast" :class="[{on:toastVisible}, toastType]">
    <i :class="{'fas fa-check-circle':toastType==='success','fas fa-times-circle':toastType==='error','fas fa-info-circle':toastType==='info'}"></i>
    <span>{{ toastMsg }}</span>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const step = ref(1)
const showPw1 = ref(false)
const showPw2 = ref(false)
const isLoading = ref(false)
const errMsg = ref('')
const googleModalOpen = ref(false)
const toastMsg = ref('')
const toastType = ref('info')
const toastVisible = ref(false)

const form = reactive({
  email: '', pw: '', pw2: '', fn: '', ln: '', ph: '', dist: '',
  interests: [], terms: false
})

const districts = [
  'Nyarugenge','Gasabo','Kicukiro','Musanze','Burera','Gakenke','Gicumbi','Rulindo',
  'Huye','Gisagara','Kamonyi','Muhanga','Nyamagabe','Nyanza','Nyaruguru','Ruhango',
  'Nyagatare','Bugesera','Gatsibo','Kayonza','Kirehe','Ngoma','Rwamagana',
  'Rubavu','Karongi','Ngororero','Nyabihu','Nyamasheke','Rusizi','Rutsiro'
]

const catOptions = ['🏥 Healthcare','🍽️ Food','🎓 Education','🏨 Hotels','💊 Pharmacy','🚗 Transport','💆 Beauty','💻 Tech','⚽ Sports','🏦 Finance']

const perks = [
  {icon:'🔍', title:'Smart Search', desc:'Find any service across 30 districts instantly'},
  {icon:'❤️', title:'Save Favorites', desc:'Bookmark services you love for quick access'},
  {icon:'⭐', title:'Write Reviews', desc:'Share your experience and help the community'},
  {icon:'📍', title:'GPS Nearby', desc:'Discover services closest to your location'},
]

const pwStrengthPct = computed(() => {
  const pw = form.pw
  if (!pw) return 0
  let score = 0
  if (pw.length >= 8) score += 25
  if (pw.length >= 12) score += 25
  if (/[A-Z]/.test(pw)) score += 25
  if (/[0-9!@#$%]/.test(pw)) score += 25
  return score
})
const pwStrengthColor = computed(() => {
  const p = pwStrengthPct.value
  if (p <= 25) return '#ff3b5c'
  if (p <= 50) return '#f59e0b'
  if (p <= 75) return '#22c55e'
  return '#4d9fff'
})
const pwStrengthLabel = computed(() => {
  const p = pwStrengthPct.value
  if (p <= 25) return 'Weak'
  if (p <= 50) return 'Fair'
  if (p <= 75) return 'Good'
  return 'Strong'
})

function toggleCat(c) {
  const i = form.interests.indexOf(c)
  if (i > -1) form.interests.splice(i, 1)
  else form.interests.push(c)
}

let toastTimer = null
function showToast(msg, type = 'info') {
  toastMsg.value = msg; toastType.value = type; toastVisible.value = true
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { toastVisible.value = false }, 3000)
}

function nextStep() {
  errMsg.value = ''
  if (step.value === 1) {
    if (!form.email) { errMsg.value = 'Please enter your email address.'; return }
    if (form.pw.length < 8) { errMsg.value = 'Password must be at least 8 characters.'; return }
    if (form.pw !== form.pw2) { errMsg.value = 'Passwords do not match.'; return }
    const users = JSON.parse(localStorage.getItem('lsf_users') || '[]')
    if (users.find(x => x.email === form.email)) { errMsg.value = 'This email is already registered.'; return }
    step.value = 2
  } else if (step.value === 2) {
    if (!form.fn || !form.ln) { errMsg.value = 'Please enter your first and last name.'; return }
    step.value = 3
  }
}

async function doRegister() {
  errMsg.value = ''
  if (!form.terms) { errMsg.value = 'Please accept the terms of service.'; return }
  isLoading.value = true
  await new Promise(r => setTimeout(r, 1200))
  const u = {
    id: Date.now(), fn: form.fn, ln: form.ln, email: form.email,
    pw: form.pw, ph: form.ph, dist: form.dist, interests: form.interests,
    joined: new Date().toLocaleDateString()
  }
  const users = JSON.parse(localStorage.getItem('lsf_users') || '[]')
  users.push(u); localStorage.setItem('lsf_users', JSON.stringify(users))
  localStorage.setItem('lsf_cu', JSON.stringify(u))
  isLoading.value = false
  step.value = 4
  showToast('Account created! Welcome to LSF Rwanda 🎉', 'success')
  setTimeout(() => router.push('/dashboard'), 2400)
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
</script>

<style scoped>
* { margin:0; padding:0; box-sizing:border-box; }
@keyframes gAnim{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes gMove{to{background-position:54px 54px}}
@keyframes orbF{0%,100%{transform:translate(0,0)scale(1)}40%{transform:translate(35px,-28px)scale(1.07)}70%{transform:translate(-22px,18px)scale(.94)}}
@keyframes scanL{0%{top:-2px;opacity:0}5%{opacity:.22}92%{opacity:.1}100%{top:100vh;opacity:0}}
@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
@keyframes zoomIn{from{opacity:0;transform:scale(.88)}to{opacity:1;transform:scale(1)}}
@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
@keyframes rotateLogo{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
@keyframes sucBar{from{width:0}to{width:100%}}

.bgc{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden;}
.bgc-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(30,111,255,.028) 1px,transparent 1px),linear-gradient(90deg,rgba(30,111,255,.028) 1px,transparent 1px);background-size:54px 54px;animation:gMove 28s linear infinite;}
.bgc-orb{position:absolute;border-radius:50%;filter:blur(120px);animation:orbF ease-in-out infinite;}
.bgc-scan{position:absolute;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,#1e6fff,transparent);opacity:.14;animation:scanL 11s ease-in-out infinite;}

.reg-page{
  position:relative;z-index:1;min-height:100vh;
  display:grid;grid-template-columns:1fr 1fr;
  font-family:'Algerian','Palatino Linotype',serif;
  background:#010812;color:#e8f0ff;
}

.lp-left{
  background:linear-gradient(160deg,rgba(30,111,255,.06) 0%,rgba(1,8,18,0) 100%);
  border-right:1px solid rgba(100,160,255,.10);
  padding:36px 44px;
  display:flex;flex-direction:column;justify-content:space-between;
  position:relative;overflow:hidden;
}
.lp-left::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#1e6fff,#4d9fff,#a0cfff,#1e6fff);background-size:200%;animation:gAnim 4s ease infinite;}

.lp-brand{display:flex;align-items:center;gap:14px;cursor:pointer;}
.lp-brand svg{filter:drop-shadow(0 0 18px rgba(30,111,255,.7));animation:rotateLogo 20s linear infinite;}
.lp-brand-name{font-size:14px;font-weight:900;letter-spacing:2px;text-transform:uppercase;background:linear-gradient(135deg,#0a2a6e,#1e6fff,#4d9fff,#a0cfff,#1e6fff);background-size:300%;animation:gAnim 4s ease infinite;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.lp-brand-sub{font-size:9px;color:#7a9acc;letter-spacing:1.5px;margin-top:3px;}

.lp-hero{flex:1;display:flex;flex-direction:column;justify-content:center;padding:36px 0;}
.lp-hero-tag{font-size:8px;font-weight:800;letter-spacing:3px;text-transform:uppercase;color:#4d9fff;margin-bottom:12px;display:flex;align-items:center;gap:8px;}
.lp-hero-tag::before{content:'';display:inline-block;width:20px;height:2px;background:linear-gradient(135deg,#1e6fff,#4d9fff);border-radius:2px;}
.lp-hero-tit{font-size:clamp(26px,3vw,44px);font-weight:900;line-height:1.1;margin-bottom:14px;}
.lp-hero-tit em{font-style:italic;background:linear-gradient(135deg,#0a2a6e,#1e6fff,#4d9fff,#a0cfff,#1e6fff);background-size:300%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:gAnim 5s ease infinite;}
.lp-hero-sub{font-size:13px;color:#7a9acc;line-height:1.8;max-width:360px;margin-bottom:28px;}

.lp-perks{display:flex;flex-direction:column;gap:14px;}
.perk{display:flex;align-items:flex-start;gap:12px;}
.perk-ico{font-size:20px;width:36px;height:36px;background:rgba(30,111,255,.1);border:1px solid rgba(30,111,255,.2);border-radius:9px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.perk-title{font-size:12px;font-weight:700;color:#e8f0ff;margin-bottom:2px;}
.perk-sub{font-size:10px;color:#7a9acc;line-height:1.5;}

.lp-footer-left{display:flex;align-items:center;gap:9px;font-size:11.5px;color:#7a9acc;}
.lp-link{color:#4d9fff;text-decoration:none;font-weight:700;transition:color .2s;}
.lp-link:hover{color:#c7dfff;}

/* RIGHT */
.lp-right{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px 36px;gap:16px;overflow-y:auto;}

/* Progress */
.reg-progress{display:flex;align-items:center;max-width:440px;width:100%;}
.rp-step{display:flex;flex-direction:column;align-items:center;gap:5px;cursor:pointer;}
.rp-dot{width:30px;height:30px;border-radius:50%;border:2px solid rgba(100,160,255,.3);background:#020d1c;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;color:#7a9acc;transition:all .3s;}
.rp-step.active .rp-dot{border-color:#4d9fff;background:rgba(30,111,255,.15);color:#4d9fff;}
.rp-step.done .rp-dot{border-color:#22c55e;background:rgba(34,197,94,.15);color:#22c55e;}
.rp-lbl{font-size:9px;font-weight:800;letter-spacing:1px;color:#3a5a8a;text-transform:uppercase;}
.rp-step.active .rp-lbl{color:#4d9fff;}
.rp-step.done .rp-lbl{color:#22c55e;}
.rp-line{flex:1;height:2px;background:rgba(100,160,255,.15);border-radius:2px;margin:0 8px;transition:background .3s;}
.rp-line.done{background:rgba(34,197,94,.35);}

.lp-card{background:rgba(2,13,28,.95);border:1.5px solid rgba(100,160,255,.18);border-radius:22px;width:100%;max-width:440px;overflow:hidden;box-shadow:0 32px 80px rgba(0,0,0,.7);animation:fadeUp .5s ease both;}
.lp-card-top{height:4px;background:linear-gradient(90deg,#1e6fff,#4d9fff,#a0cfff,#1e6fff);background-size:200%;animation:gAnim 4s ease infinite;}
.lp-card-body{padding:26px 24px 28px;}

.lp-form-tag{font-size:8px;font-weight:800;letter-spacing:3px;text-transform:uppercase;color:#4d9fff;margin-bottom:8px;}
.lp-form-tit{font-size:22px;font-weight:900;margin-bottom:6px;}
.lp-form-sub{font-size:11.5px;color:#7a9acc;margin-bottom:18px;}

.step-block{animation:fadeUp .3s ease both;}

.g-btn{width:100%;padding:11px;border-radius:12px;border:1.5px solid #dadce0;background:#fff;font-family:sans-serif;font-size:12px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:9px;color:#202124;margin-bottom:14px;transition:background .15s;}
.g-btn:hover{background:#f8f9fa;}
.gdiv{text-align:center;font-size:10px;color:#3a5a8a;margin-bottom:14px;position:relative;}
.gdiv::before,.gdiv::after{content:'';position:absolute;top:50%;width:35%;height:1px;background:rgba(100,160,255,.10);}
.gdiv::before{left:0;}.gdiv::after{right:0;}

.frow{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.fg{margin-bottom:11px;}
.flbl{font-size:9px;font-weight:800;color:#3a5a8a;letter-spacing:1px;text-transform:uppercase;display:block;margin-bottom:5px;}
.fi-wrap{position:relative;display:flex;align-items:center;}
.fi-ico{position:absolute;left:12px;color:#3a5a8a;font-size:12px;}
.finp{width:100%;padding:10px 38px 10px 36px;border-radius:11px;border:1.5px solid rgba(100,160,255,.18);background:rgba(255,255,255,.07);color:#e8f0ff;font-family:'Algerian','Palatino Linotype',serif;font-size:12px;outline:none;transition:border-color .2s,box-shadow .2s;}
.finp:focus{border-color:rgba(30,111,255,.5);box-shadow:0 0 0 4px rgba(30,111,255,.06);}
.finp::placeholder{color:#3a5a8a;font-weight:400;}
.finp option{background:#041428;}
.pw-eye{position:absolute;right:10px;border:none;background:transparent;color:#3a5a8a;cursor:pointer;font-size:12px;}

.pw-strength{display:flex;align-items:center;gap:8px;margin-top:5px;}
.pws-bar{flex:1;height:5px;background:rgba(100,160,255,.1);border-radius:100px;overflow:hidden;}
.pws-fill{height:100%;border-radius:100px;transition:width .3s,background .3s;}
.pw-strength span{font-size:9px;font-weight:800;flex-shrink:0;}

.reg-cats{display:flex;gap:6px;flex-wrap:wrap;}
.reg-cat{padding:5px 11px;border-radius:100px;border:1.5px solid rgba(100,160,255,.18);background:rgba(255,255,255,.04);cursor:pointer;transition:all .18s;font-size:10px;color:#7a9acc;font-weight:600;}
.reg-cat.on{border-color:rgba(30,111,255,.4);background:rgba(30,111,255,.1);color:#4d9fff;}

.terms-row{display:flex;gap:9px;align-items:flex-start;margin-bottom:14px;}

.step-btns{display:flex;gap:9px;}
.lp-btn{flex:1;padding:12px;border-radius:12px;border:none;background:linear-gradient(135deg,#1e6fff,#4d9fff);background-size:200%;animation:gAnim 4s ease infinite;color:#fff;font-family:'Algerian','Palatino Linotype',serif;font-size:11px;font-weight:800;cursor:pointer;transition:filter .2s,opacity .2s;display:flex;align-items:center;justify-content:center;gap:7px;letter-spacing:.5px;}
.lp-btn:hover{filter:brightness(1.1);}
.lp-btn.loading{opacity:.75;cursor:not-allowed;}
.lp-btn-sec{padding:12px 16px;border-radius:12px;border:1.5px solid rgba(100,160,255,.2);background:rgba(255,255,255,.04);color:#7a9acc;font-family:'Algerian','Palatino Linotype',serif;font-size:11px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:7px;transition:all .2s;white-space:nowrap;}
.lp-btn-sec:hover{background:rgba(30,111,255,.06);border-color:rgba(30,111,255,.3);}

.lp-err{margin-top:10px;padding:9px 13px;border-radius:10px;background:rgba(255,59,92,.1);border:1px solid rgba(255,59,92,.25);color:#ff3b5c;font-size:11px;display:flex;align-items:center;gap:7px;animation:shake .3s ease;margin-bottom:10px;}

.confirm-card{display:flex;align-items:center;gap:14px;background:rgba(255,255,255,.04);border:1px solid rgba(100,160,255,.15);border-radius:14px;padding:14px;margin-bottom:14px;}
.cc-ava{width:48px;height:48px;border-radius:12px;background:linear-gradient(135deg,#1e6fff,#4d9fff);display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:800;color:#fff;flex-shrink:0;}
.cc-name{font-size:15px;font-weight:800;margin-bottom:3px;}
.cc-email{font-size:10.5px;color:#7a9acc;margin-bottom:4px;}
.cc-meta{font-size:10px;color:#3a5a8a;display:flex;align-items:center;gap:5px;margin-top:2px;}
.cc-meta i{color:#4d9fff;}

/* Success */
.success-block{text-align:center;padding:28px 0;animation:zoomIn .4s ease both;}
.suc-ico{font-size:52px;margin-bottom:14px;}
.suc-tit{font-size:22px;font-weight:900;margin-bottom:8px;}
.suc-sub{font-size:12px;color:#7a9acc;line-height:1.65;margin-bottom:20px;}
.suc-progress{height:5px;background:rgba(30,111,255,.15);border-radius:100px;overflow:hidden;}
.suc-bar{height:100%;background:linear-gradient(90deg,#1e6fff,#4d9fff);border-radius:100px;animation:sucBar 2.2s ease both;}

.lp-footer-note{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;font-size:10px;color:#3a5a8a;}

/* Google modal */
.google-modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.82);z-index:9000;display:none;align-items:center;justify-content:center;backdrop-filter:blur(8px);}
.google-modal-bg.on{display:flex;animation:zoomIn .2s ease;}
.google-modal{background:#fff;border-radius:18px;padding:32px 28px 24px;width:360px;max-width:90vw;box-shadow:0 40px 100px rgba(0,0,0,.5);color:#202124;font-family:'Algerian',serif;}
.gm-logo{width:48px;height:48px;margin:0 auto 12px;display:block;}
.gm-title{text-align:center;font-size:22px;font-weight:700;color:#202124;margin-bottom:4px;}
.gm-sub{text-align:center;font-size:13px;color:#5f6368;margin-bottom:20px;font-family:sans-serif;}
.gm-divider{border:none;border-top:1px solid #e0e0e0;margin:14px 0;}
.gm-account{display:flex;align-items:center;gap:12px;padding:12px 14px;border:1.5px solid #e0e0e0;border-radius:10px;cursor:pointer;transition:all .15s;margin-bottom:8px;font-family:sans-serif;}
.gm-account:hover{background:#f8f9fa;border-color:#4285F4;}
.gm-ava{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:700;color:#fff;flex-shrink:0;}
.gm-aname{font-size:13px;font-weight:600;color:#202124;}
.gm-aemail{font-size:11px;color:#5f6368;}
.gm-add{padding:10px 14px;display:flex;align-items:center;gap:10px;cursor:pointer;border-radius:10px;transition:background .15s;font-family:sans-serif;}
.gm-add:hover{background:#f8f9fa;}
.gm-add-ico{width:36px;height:36px;border:2px solid #e0e0e0;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#5f6368;font-size:14px;}
.gm-add-txt{font-size:13px;color:#202124;font-weight:500;}
.gm-close-row{display:flex;justify-content:flex-end;margin-top:16px;}
.gm-close-btn{padding:8px 20px;border:none;background:transparent;color:#1a73e8;font-size:12px;font-weight:700;cursor:pointer;border-radius:8px;transition:background .15s;font-family:sans-serif;}
.gm-close-btn:hover{background:#e8f0fe;}
.gm-privacy{text-align:center;font-size:10px;color:#5f6368;margin-top:12px;font-family:sans-serif;}

.toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(20px);background:#071c35;border:1px solid rgba(100,160,255,.18);border-radius:100px;padding:10px 20px;font-family:'Algerian','Palatino Linotype',serif;font-size:12px;font-weight:700;box-shadow:0 8px 36px rgba(0,0,0,.6);z-index:9999;display:flex;align-items:center;gap:8px;opacity:0;transition:all .3s;pointer-events:none;backdrop-filter:blur(16px);}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0);}
.toast.success{border-color:rgba(34,197,94,.35);color:#22c55e;}
.toast.error{border-color:rgba(255,59,92,.35);color:#ff3b5c;}
.toast.info{border-color:rgba(30,111,255,.35);color:#4d9fff;}

@media(max-width:768px){
  .reg-page{grid-template-columns:1fr;}
  .lp-left{display:none;}
  .lp-right{padding:20px 16px;}
}
</style>