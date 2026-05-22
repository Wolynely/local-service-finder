<template>
  <div class="bgc">
    <div class="bgc-grid"></div>
    <div class="bgc-orb" style="width:700px;height:700px;background:radial-gradient(circle,rgba(30,111,255,.08),transparent);top:-180px;right:-130px;animation-duration:18s;"></div>
    <div class="bgc-orb" style="width:400px;height:400px;background:radial-gradient(circle,rgba(30,58,180,.05),transparent);bottom:-80px;left:-80px;animation-duration:24s;animation-delay:-10s;"></div>
    <div class="bgc-scan"></div>
  </div>

  <div class="db-layout" :class="{'sb-collapsed': sbCollapsed}">

    <!-- SIDEBAR -->
    <aside class="db-sb" :class="{collapsed: sbCollapsed}">
      <div class="sb-top">
        <div class="sb-brand" @click="$router.push('/')">
          <svg viewBox="0 0 80 80" fill="none" :width="sbCollapsed ? 34 : 42" :height="sbCollapsed ? 34 : 42">
            <defs>
              <radialGradient id="DG1" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#4d9fff"/><stop offset="55%" stop-color="#1e6fff"/><stop offset="100%" stop-color="#0a2a6e"/></radialGradient>
              <radialGradient id="DG2" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#071c35"/><stop offset="100%" stop-color="#010812"/></radialGradient>
              <linearGradient id="DGN" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4d9fff"/><stop offset="100%" stop-color="#1e6fff"/></linearGradient>
              <linearGradient id="DGS" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2a5cbf"/><stop offset="100%" stop-color="#0a1e4e"/></linearGradient>
            </defs>
            <circle cx="40" cy="40" r="39" fill="url(#DG1)"/>
            <circle cx="40" cy="40" r="34" fill="url(#DG2)"/>
            <circle cx="40" cy="40" r="34" fill="none" stroke="#1e6fff" stroke-width="1.2" stroke-dasharray="4 3"/>
            <line x1="40" y1="7" x2="40" y2="17" stroke="#4d9fff" stroke-width="2.2"/>
            <polygon points="40,17 43,36.5 40,39.5 37,36.5" fill="url(#DGN)"/>
            <polygon points="40,63 43,43.5 40,40.5 37,43.5" fill="url(#DGS)"/>
            <circle cx="40" cy="40" r="5" fill="url(#DG1)"/>
            <circle cx="40" cy="40" r="2.5" fill="white" opacity=".95"/>
          </svg>
          <div v-if="!sbCollapsed" class="sb-brand-texts">
            <div class="sb-brand-name">LSF Rwanda</div>
            <div class="sb-brand-sub">🇷🇼 Dashboard</div>
          </div>
        </div>
        <button class="sb-tog" @click="sbCollapsed = !sbCollapsed">
          <i :class="sbCollapsed ? 'fas fa-chevron-right' : 'fas fa-chevron-left'"></i>
        </button>
      </div>

      <!-- User -->
      <div class="sb-user" v-if="cu">
        <div class="sb-ava" :style="{background: cu.color || '#1e6fff'}">
          {{ cu.fn[0] }}{{ cu.ln[0] }}
        </div>
        <div v-if="!sbCollapsed" class="sb-uinfo">
          <div class="sb-uname">{{ cu.fn }} {{ cu.ln }}</div>
          <div class="sb-uemail">{{ cu.email }}</div>
        </div>
      </div>

      <!-- Nav -->
      <nav class="sb-nav">
        <div class="sb-sec" v-if="!sbCollapsed">Overview</div>
        <button class="sbl" :class="{on: activeTab === 'home'}" @click="activeTab='home'" :title="sbCollapsed ? 'Home' : ''">
          <div class="sbl-ic"><i class="fas fa-home"></i></div>
          <span v-if="!sbCollapsed">Home</span>
        </button>
        <button class="sbl" :class="{on: activeTab === 'explore'}" @click="activeTab='explore'" :title="sbCollapsed ? 'Explore' : ''">
          <div class="sbl-ic"><i class="fas fa-compass"></i></div>
          <span v-if="!sbCollapsed">Explore</span>
        </button>
        <button class="sbl" :class="{on: activeTab === 'favorites'}" @click="activeTab='favorites'" :title="sbCollapsed ? 'Favorites' : ''">
          <div class="sbl-ic"><i class="fas fa-heart"></i></div>
          <span v-if="!sbCollapsed">Favorites</span>
          <span v-if="!sbCollapsed && favCount" class="sbl-badge">{{ favCount }}</span>
        </button>
        <button class="sbl" :class="{on: activeTab === 'reviews'}" @click="activeTab='reviews'" :title="sbCollapsed ? 'My Reviews' : ''">
          <div class="sbl-ic"><i class="fas fa-star"></i></div>
          <span v-if="!sbCollapsed">My Reviews</span>
        </button>
        <button class="sbl" :class="{on: activeTab === 'notifications'}" @click="activeTab='notifications'" :title="sbCollapsed ? 'Notifications' : ''">
          <div class="sbl-ic"><i class="fas fa-bell"></i></div>
          <span v-if="!sbCollapsed">Notifications</span>
          <span v-if="!sbCollapsed" class="sbl-dot"></span>
        </button>

        <div class="sb-divider"></div>
        <div class="sb-sec" v-if="!sbCollapsed">Account</div>
        <button class="sbl" :class="{on: activeTab === 'profile'}" @click="activeTab='profile'" :title="sbCollapsed ? 'Profile' : ''">
          <div class="sbl-ic"><i class="fas fa-user-circle"></i></div>
          <span v-if="!sbCollapsed">My Profile</span>
        </button>
        <button class="sbl" :class="{on: activeTab === 'settings'}" @click="activeTab='settings'" :title="sbCollapsed ? 'Settings' : ''">
          <div class="sbl-ic"><i class="fas fa-cog"></i></div>
          <span v-if="!sbCollapsed">Settings</span>
        </button>
        <a class="sbl" href="/" target="_blank" :title="sbCollapsed ? 'Back to Site' : ''">
          <div class="sbl-ic"><i class="fas fa-external-link-alt"></i></div>
          <span v-if="!sbCollapsed">Back to Site</span>
        </a>
        <button class="sbl logout" @click="doLogout" :title="sbCollapsed ? 'Logout' : ''">
          <div class="sbl-ic"><i class="fas fa-sign-out-alt"></i></div>
          <span v-if="!sbCollapsed">Logout</span>
        </button>
      </nav>
    </aside>

    <!-- MAIN -->
    <main class="db-main">
      <!-- Topbar -->
      <div class="db-topbar">
        <div class="db-tb-left">
          <div class="db-page-tit">{{ pageTitles[activeTab] }}</div>
          <div class="db-page-sub">{{ pageSubtitles[activeTab] }}</div>
        </div>
        <div class="db-tb-right">
          <div class="db-search">
            <i class="fas fa-search"></i>
            <input v-model="searchQ" placeholder="Search services..." @keydown.enter="goSearch">
          </div>
          <button class="db-tb-btn" @click="showToast('Notifications cleared','info')">
            <i class="fas fa-bell"></i>
            <span class="ndot"></span>
          </button>
          <div class="db-tb-ava" @click="activeTab='profile'" :style="{background: cu && cu.color ? cu.color : '#1e6fff'}">
            {{ cu ? cu.fn[0]+(cu.ln[0]||'') : '?' }}
          </div>
        </div>
      </div>

      <!-- ══ HOME TAB ══ -->
      <div v-if="activeTab === 'home'" class="db-content">
        <!-- Welcome banner -->
        <div class="welcome-banner">
          <div class="wb-bg"></div>
          <div class="wb-content">
            <div class="wb-pill">🇷🇼 Local Service Finder Rwanda</div>
            <h1 class="wb-tit">Welcome back, <em>{{ cu ? cu.fn : 'Explorer' }}!</em> 👋</h1>
            <p class="wb-sub">You've visited {{ stats.searches }} services. Keep exploring Rwanda's best local services.</p>
            <button class="wb-btn" @click="activeTab='explore'"><i class="fas fa-compass"></i> Explore Services</button>
          </div>
          <div class="wb-deco">🇷🇼</div>
        </div>

        <!-- Stats row -->
        <div class="db-stats-row">
          <div class="dbs" v-for="s in statCards" :key="s.label">
            <div class="dbs-ico" :style="{background: s.bg}">{{ s.icon }}</div>
            <div>
              <div class="dbs-val">{{ s.val }}</div>
              <div class="dbs-lbl">{{ s.label }}</div>
            </div>
            <div class="dbs-trend" :style="{color: s.up ? '#22c55e' : '#ff3b5c'}">
              <i :class="s.up ? 'fas fa-arrow-up' : 'fas fa-arrow-down'"></i> {{ s.change }}
            </div>
          </div>
        </div>

        <!-- Quick actions -->
        <div class="db-section">
          <div class="db-sh">Quick Actions</div>
          <div class="qa-grid">
            <div class="qa-card" v-for="q in quickActions" :key="q.label" @click="q.action">
              <div class="qa-ico" :style="{background: q.bg}">{{ q.icon }}</div>
              <div class="qa-label">{{ q.label }}</div>
              <div class="qa-sub">{{ q.sub }}</div>
              <i class="fas fa-arrow-right qa-arr"></i>
            </div>
          </div>
        </div>

        <!-- Recent Activity -->
        <div class="db-section">
          <div class="db-sh">Recent Activity</div>
          <div class="activity-list">
            <div class="act-item" v-for="a in recentActivity" :key="a.id">
              <div class="act-ico" :style="{background: a.bg}">{{ a.icon }}</div>
              <div class="act-info">
                <div class="act-title">{{ a.title }}</div>
                <div class="act-sub">{{ a.sub }}</div>
              </div>
              <div class="act-time">{{ a.time }}</div>
            </div>
          </div>
        </div>

        <!-- Top Categories Quick -->
        <div class="db-section">
          <div class="db-sh">Browse Categories</div>
          <div class="cat-quick-grid">
            <div class="cqc" v-for="c in topCats" :key="c.id" @click="goCategory(c.id)">
              <span class="cqc-ico">{{ c.icon }}</span>
              <span class="cqc-name">{{ c.name }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- ══ EXPLORE TAB ══ -->
      <div v-if="activeTab === 'explore'" class="db-content">
        <div class="explore-search">
          <i class="fas fa-search"></i>
          <input v-model="exploreQ" placeholder="Search any service in Rwanda..." @keydown.enter="goSearch" class="exp-inp">
          <select v-model="exploreDist" class="exp-sel">
            <option value="">All Rwanda</option>
            <option v-for="d in allDistricts" :key="d">{{ d }}</option>
          </select>
          <button class="exp-btn" @click="goSearch"><i class="fas fa-search"></i> Search</button>
        </div>

        <div class="db-section">
          <div class="db-sh">All Categories</div>
          <div class="exp-cats">
            <div class="exp-cat" v-for="c in allCats" :key="c.id" @click="goCategory(c.id)">
              <div class="exp-cat-ico">{{ c.icon }}</div>
              <div class="exp-cat-name">{{ c.name }}</div>
              <div class="exp-cat-cnt">{{ c.count }}</div>
            </div>
          </div>
        </div>

        <div class="db-section">
          <div class="db-sh">Explore by District</div>
          <div class="dist-grid">
            <div class="dist-card" v-for="d in topDistricts" :key="d.name" @click="goDist(d.name)">
              <img :src="d.img" loading="lazy">
              <div class="dc-ov"></div>
              <div class="dist-body">
                <div class="dist-name">{{ d.name }}</div>
                <div class="dist-info">{{ d.province }} · {{ d.services }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ══ FAVORITES TAB ══ -->
      <div v-if="activeTab === 'favorites'" class="db-content">
        <div v-if="favCount === 0" class="empty-state">
          <div class="es-ico">💔</div>
          <h3>No favorites yet</h3>
          <p>Start exploring services and tap the ❤️ to save your favorites here.</p>
          <button class="es-btn" @click="activeTab='explore'">Explore Services →</button>
        </div>
        <div v-else>
          <div class="db-sh">Saved Services ({{ favCount }})</div>
          <p style="font-family:var(--fm);font-size:12px;color:var(--tx2);margin-bottom:16px;">Your favorited services across Rwanda.</p>
          <div class="fav-grid">
            <div class="fav-card" v-for="id in favIds" :key="id">
              <div class="fav-ph">
                <span>❤️</span>
                <div class="fav-id">Service #{{ id }}</div>
              </div>
              <button class="fav-rm" @click="removeFav(id)"><i class="fas fa-times"></i> Remove</button>
            </div>
          </div>
        </div>
      </div>

      <!-- ══ REVIEWS TAB ══ -->
      <div v-if="activeTab === 'reviews'" class="db-content">
        <div class="empty-state">
          <div class="es-ico">⭐</div>
          <h3>No reviews yet</h3>
          <p>Visit services and share your experience to help other Rwandans.</p>
          <button class="es-btn" @click="activeTab='explore'">Find Services to Review →</button>
        </div>
      </div>

      <!-- ══ NOTIFICATIONS TAB ══ -->
      <div v-if="activeTab === 'notifications'" class="db-content">
        <div class="notif-list">
          <div class="notif-item" v-for="n in notifications" :key="n.id" :class="{unread: n.unread}" @click="n.unread=false">
            <div class="notif-ico" :style="{background: n.bg}">{{ n.icon }}</div>
            <div class="notif-body">
              <div class="notif-txt">{{ n.text }}</div>
              <div class="notif-time">{{ n.time }}</div>
            </div>
            <div class="notif-badge" v-if="n.unread"></div>
          </div>
        </div>
      </div>

      <!-- ══ PROFILE TAB ══ -->
      <div v-if="activeTab === 'profile'" class="db-content" >
        <div class="profile-grid" v-if="cu">
          <div class="pf-card">
            <div class="pf-banner"></div>
            <div class="pf-body">
              <div class="pf-ava" :style="{background: cu.color || '#1e6fff'}">{{ cu.fn[0] }}{{ cu.ln[0] }}</div>
              <div v-if="!editMode">
                <div class="pf-name">{{ cu.fn }} {{ cu.ln }}</div>
                <div class="pf-email">{{ cu.email }}</div>
                <div class="pf-info-grid">
                  <div class="pf-info"><span class="pf-lbl">Phone</span><span>{{ cu.ph || '—' }}</span></div>
                  <div class="pf-info"><span class="pf-lbl">District</span><span>{{ cu.dist || '—' }}</span></div>
                  <div class="pf-info"><span class="pf-lbl">Member Since</span><span>{{ cu.joined || '—' }}</span></div>
                  <div class="pf-info"><span class="pf-lbl">Auth Type</span><span>{{ cu.google ? '🔵 Google' : '📧 Email' }}</span></div>
                </div>
                <div class="pf-btns">
                  <button class="pf-btn pr" @click="startEdit"><i class="fas fa-edit"></i> Edit Profile</button>
                  <button class="pf-btn da" @click="doLogout"><i class="fas fa-sign-out-alt"></i> Logout</button>
                </div>
              </div>
              <div v-else class="pf-edit-form">
                <div class="frow">
                  <div class="fg"><label class="flbl">First Name</label><input class="finp" v-model="editData.fn"></div>
                  <div class="fg"><label class="flbl">Last Name</label><input class="finp" v-model="editData.ln"></div>
                </div>
                <div class="fg"><label class="flbl">Phone</label><input class="finp" v-model="editData.ph" placeholder="+250 788 000 000"></div>
                <div class="fg">
                  <label class="flbl">District</label>
                  <select class="finp" v-model="editData.dist">
                    <option value="">Select...</option>
                    <option v-for="d in allDistricts.slice(0,10)" :key="d">{{ d }}</option>
                  </select>
                </div>
                <div class="pf-btns">
                  <button class="pf-btn pr" @click="saveProfile"><i class="fas fa-save"></i> Save</button>
                  <button class="pf-btn se" @click="editMode=false">Cancel</button>
                </div>
              </div>
            </div>
          </div>

          <div class="pf-stats-col">
            <div class="pf-stat-card" v-for="s in profileStats" :key="s.label">
              <div class="psc-ico">{{ s.icon }}</div>
              <div class="psc-val">{{ s.val }}</div>
              <div class="psc-lbl">{{ s.label }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- ══ SETTINGS TAB ══ -->
      <div v-if="activeTab === 'settings'" class="db-content">
        <div class="settings-grid">
          <div class="sett-card" v-for="s in settingsSections" :key="s.title">
            <div class="sett-tit"><i :class="s.icon"></i> {{ s.title }}</div>
            <div class="sett-item" v-for="item in s.items" :key="item.label">
              <div>
                <div class="sett-label">{{ item.label }}</div>
                <div class="sett-sub">{{ item.sub }}</div>
              </div>
              <label class="toggle" v-if="item.type === 'toggle'">
                <input type="checkbox" v-model="item.value">
                <span class="toggle-sl"></span>
              </label>
              <select class="sett-sel" v-if="item.type === 'select'" v-model="item.value">
                <option v-for="o in item.options" :key="o">{{ o }}</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>

  <div class="toast" :class="[{on:toastVisible}, toastType]">
    <i :class="{'fas fa-check-circle':toastType==='success','fas fa-times-circle':toastType==='error','fas fa-info-circle':toastType==='info'}"></i>
    <span>{{ toastMsg }}</span>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const cu = ref(null)
const activeTab = ref('home')
const sbCollapsed = ref(false)
const searchQ = ref('')
const exploreQ = ref('')
const exploreDist = ref('')
const editMode = ref(false)
const editData = reactive({fn:'',ln:'',ph:'',dist:''})

const toastMsg = ref('')
const toastType = ref('info')
const toastVisible = ref(false)
let toastTimer = null
function showToast(msg, type='info') {
  toastMsg.value=msg; toastType.value=type; toastVisible.value=true
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>{toastVisible.value=false},3000)
}

onMounted(() => {
  const saved = localStorage.getItem('lsf_cu')
  if (!saved) { router.push('/login'); return }
  cu.value = JSON.parse(saved)
})

const favIds = computed(() => {
  if (!cu.value) return []
  return JSON.parse(localStorage.getItem('lsf_favs_' + cu.value.id) || '[]')
})
const favCount = computed(() => favIds.value.length)

const stats = reactive({ searches: 42, favs: favCount, reviews: 3 })

const pageTitles = {
  home: 'Dashboard', explore: 'Explore Services', favorites: 'My Favorites',
  reviews: 'My Reviews', notifications: 'Notifications', profile: 'My Profile', settings: 'Settings'
}
const pageSubtitles = {
  home: 'Your activity overview', explore: 'Discover services across Rwanda',
  favorites: 'Services you saved', reviews: 'Your shared experiences',
  notifications: 'Latest updates', profile: 'Manage your account', settings: 'App preferences'
}

const statCards = computed(() => [
  {icon:'🔍', label:'Services Viewed', val:42, change:'+8 this week', up:true, bg:'rgba(30,111,255,.15)'},
  {icon:'❤️', label:'Favorites', val:favCount.value, change:'+2 this week', up:true, bg:'rgba(255,59,92,.13)'},
  {icon:'⭐', label:'Reviews Posted', val:3, change:'Same as last week', up:true, bg:'rgba(240,192,64,.15)'},
  {icon:'📍', label:'Districts Explored', val:5, change:'+1 this week', up:true, bg:'rgba(34,197,94,.13)'},
])

const quickActions = computed(() => [
  {icon:'🔍', label:'Search Services', sub:'Find anything across Rwanda', bg:'rgba(30,111,255,.15)', action:()=>activeTab.value='explore'},
  {icon:'📍', label:'Nearby Services', sub:'See what\'s close to you', bg:'rgba(34,197,94,.13)', action:()=>router.push('/?nearby=1')},
  {icon:'❤️', label:'My Favorites', sub:favCount.value+' saved services', bg:'rgba(255,59,92,.13)', action:()=>activeTab.value='favorites'},
  {icon:'✍️', label:'Write a Review', sub:'Share your experience', bg:'rgba(240,192,64,.15)', action:()=>activeTab.value='reviews'},
  {icon:'🗺️', label:'Explore Districts', sub:'Browse all 30 districts', bg:'rgba(139,92,246,.15)', action:()=>activeTab.value='explore'},
  {icon:'👤', label:'Edit Profile', sub:'Update your info', bg:'rgba(6,182,212,.13)', action:()=>activeTab.value='profile'},
])

const recentActivity = [
  {id:1, icon:'🔍', title:'Searched for "clinics in Gasabo"', sub:'Found 48 results', time:'2 min ago', bg:'rgba(30,111,255,.15)'},
  {id:2, icon:'❤️', title:'Saved King Faisal Hospital', sub:'Added to favorites', time:'1 hr ago', bg:'rgba(255,59,92,.13)'},
  {id:3, icon:'⭐', title:'Posted a review for Repub Lounge', sub:'Rated 5 stars', time:'Yesterday', bg:'rgba(240,192,64,.15)'},
  {id:4, icon:'📍', title:'Explored Musanze District', sub:'Viewed 12 services', time:'2 days ago', bg:'rgba(34,197,94,.13)'},
  {id:5, icon:'🔍', title:'Searched for "hotels in Rubavu"', sub:'Found 23 results', time:'3 days ago', bg:'rgba(139,92,246,.15)'},
]

const topCats = [
  {id:'health',icon:'🏥',name:'Healthcare'},{id:'food',icon:'🍽️',name:'Food'},
  {id:'education',icon:'🎓',name:'Education'},{id:'finance',icon:'🏦',name:'Finance'},
  {id:'transport',icon:'🚗',name:'Transport'},{id:'beauty',icon:'💆',name:'Beauty'},
  {id:'sports',icon:'⚽',name:'Sports'},{id:'hospitality',icon:'🏨',name:'Hotels'},
]

const allCats = [
  {id:'health',name:'Healthcare',icon:'🏥',count:'12,450+'},{id:'education',name:'Education',icon:'🎓',count:'8,920+'},
  {id:'food',name:'Food & Dining',icon:'🍽️',count:'15,630+'},{id:'finance',name:'Finance',icon:'🏦',count:'6,780+'},
  {id:'transport',name:'Transport',icon:'🚗',count:'9,340+'},{id:'beauty',name:'Beauty & Spa',icon:'💆',count:'11,200+'},
  {id:'technology',name:'Technology',icon:'💻',count:'7,450+'},{id:'shopping',name:'Shopping',icon:'🛍️',count:'13,800+'},
  {id:'sports',name:'Sports & Fitness',icon:'⚽',count:'4,800+'},{id:'hospitality',name:'Hotels & Stay',icon:'🏨',count:'3,450+'},
  {id:'pharmacy',name:'Pharmacy',icon:'💊',count:'4,780+'},{id:'tour',name:'Tourism',icon:'🗺️',count:'3,120+'},
]

const allDistricts = ['Nyarugenge','Gasabo','Kicukiro','Musanze','Burera','Gakenke','Gicumbi','Rulindo','Huye','Gisagara','Kamonyi','Muhanga','Nyamagabe','Nyanza','Nyaruguru','Ruhango','Nyagatare','Bugesera','Gatsibo','Kayonza','Kirehe','Ngoma','Rwamagana','Rubavu','Karongi','Ngororero','Nyabihu','Nyamasheke','Rusizi','Rutsiro']

const topDistricts = [
  {name:'Nyarugenge',province:'Kigali City',services:'8,420+ services',img:'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400&q=70'},
  {name:'Gasabo',province:'Kigali City',services:'9,623+ services',img:'https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=400&q=70'},
  {name:'Kicukiro',province:'Kigali City',services:'7,890+ services',img:'https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=400&q=70'},
  {name:'Musanze',province:'Northern',services:'5,789+ services',img:'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=400&q=70'},
  {name:'Rubavu',province:'Western',services:'6,234+ services',img:'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=400&q=70'},
  {name:'Huye',province:'Southern',services:'5,478+ services',img:'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&q=70'},
]

const notifications = ref([
  {id:1, icon:'🎉', text:'Welcome to Local Service Finder Rwanda! Start exploring services near you.', time:'Just now', unread:true, bg:'rgba(30,111,255,.15)'},
  {id:2, icon:'🗺️', text:'New services have been added in Gasabo district this week.', time:'1 hour ago', unread:true, bg:'rgba(34,197,94,.13)'},
  {id:3, icon:'⭐', text:"This week's featured services are now available. Check them out!", time:'2 hours ago', unread:false, bg:'rgba(240,192,64,.15)'},
  {id:4, icon:'📍', text:'Services near your location in Kigali have been updated.', time:'Yesterday', unread:false, bg:'rgba(139,92,246,.15)'},
  {id:5, icon:'💬', text:'Someone replied to your review on King Faisal Hospital.', time:'2 days ago', unread:false, bg:'rgba(255,59,92,.13)'},
])

const profileStats = computed(() => [
  {icon:'❤️', val: favCount.value, label:'Favorites'},
  {icon:'⭐', val:3, label:'Reviews'},
  {icon:'📍', val:5, label:'Districts'},
  {icon:'🔍', val:42, label:'Searches'},
])

const settingsSections = reactive([
  {
    title:'Notifications', icon:'fas fa-bell',
    items:[
      {label:'Push Notifications', sub:'Get alerts for new services near you', type:'toggle', value:true},
      {label:'Email Updates', sub:'Weekly digest of new services', type:'toggle', value:false},
      {label:'Review Replies', sub:'Notify when someone replies to your review', type:'toggle', value:true},
    ]
  },
  {
    title:'Privacy', icon:'fas fa-shield-alt',
    items:[
      {label:'Profile Visibility', sub:'Control who sees your profile', type:'select', value:'Public', options:['Public','Friends Only','Private']},
      {label:'Share Location', sub:'Allow location-based service suggestions', type:'toggle', value:true},
    ]
  },
  {
    title:'Preferences', icon:'fas fa-sliders-h',
    items:[
      {label:'Language', sub:'Choose your preferred language', type:'select', value:'English', options:['English','Kinyarwanda','French']},
      {label:'Distance Unit', sub:'Preferred unit for distance', type:'select', value:'Kilometers', options:['Kilometers','Miles']},
    ]
  },
])

function startEdit() {
  editData.fn = cu.value.fn || ''
  editData.ln = cu.value.ln || ''
  editData.ph = cu.value.ph || ''
  editData.dist = cu.value.dist || ''
  editMode.value = true
}
function saveProfile() {
  cu.value.fn = editData.fn || cu.value.fn
  cu.value.ln = editData.ln || cu.value.ln
  cu.value.ph = editData.ph
  cu.value.dist = editData.dist
  localStorage.setItem('lsf_cu', JSON.stringify(cu.value))
  const users = JSON.parse(localStorage.getItem('lsf_users') || '[]')
  const i = users.findIndex(x => x.id === cu.value.id)
  if (i > -1) { users[i] = cu.value; localStorage.setItem('lsf_users', JSON.stringify(users)) }
  editMode.value = false
  showToast('Profile updated successfully!', 'success')
}
function removeFav(id) {
  const favs = JSON.parse(localStorage.getItem('lsf_favs_' + cu.value.id) || '[]')
  const updated = favs.filter(x => x !== id)
  localStorage.setItem('lsf_favs_' + cu.value.id, JSON.stringify(updated))
  showToast('Removed from favorites', 'info')
}
function doLogout() {
  localStorage.removeItem('lsf_cu')
  showToast('Logged out. See you soon!', 'info')
  setTimeout(() => router.push('/'), 900)
}
function goSearch() {
  const q = searchQ.value || exploreQ.value
  router.push('/?q=' + encodeURIComponent(q))
}
function goCategory(id) { router.push('/?cat=' + id) }
function goDist(name) { router.push('/?dist=' + name) }
</script>

<style scoped>
* { margin:0; padding:0; box-sizing:border-box; }
@keyframes gAnim{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes gMove{to{background-position:54px 54px}}
@keyframes orbF{0%,100%{transform:translate(0,0)scale(1)}40%{transform:translate(35px,-28px)scale(1.07)}70%{transform:translate(-22px,18px)scale(.94)}}
@keyframes scanL{0%{top:-2px;opacity:0}5%{opacity:.22}92%{opacity:.1}100%{top:100vh;opacity:0}}
@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
@keyframes rotateLogo{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}

:root{
  --bg:#010812;--bg2:#020d1c;--bg3:#041428;--bg4:#071c35;
  --g:rgba(255,255,255,.04);--g2:rgba(255,255,255,.07);
  --b:rgba(100,160,255,.10);--b2:rgba(100,160,255,.18);
  --tx:#e8f0ff;--tx2:#7a9acc;--tx3:#3a5a8a;
  --red:#ff3b5c;--grn:#22c55e;
  --a:#1e6fff;--a2:#4d9fff;--a3:#c7dfff;
  --agb:linear-gradient(135deg,#1e6fff,#4d9fff);
  --ag2:linear-gradient(90deg,#1e6fff,#4d9fff,#a0cfff,#1e6fff);
  --ag:linear-gradient(135deg,#0a2a6e,#1e6fff,#4d9fff,#a0cfff,#1e6fff);
  --ff:'Algerian','Palatino Linotype',serif;
  --fm:'Algerian','Palatino Linotype',serif;
  --sw:240px;--sw-c:64px;
}

.bgc{position:fixed;inset:0;z-index:0;pointer-events:none;}
.bgc-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(30,111,255,.028) 1px,transparent 1px),linear-gradient(90deg,rgba(30,111,255,.028) 1px,transparent 1px);background-size:54px 54px;animation:gMove 28s linear infinite;}
.bgc-orb{position:absolute;border-radius:50%;filter:blur(120px);animation:orbF ease-in-out infinite;}
.bgc-scan{position:absolute;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,#1e6fff,transparent);opacity:.14;animation:scanL 11s ease-in-out infinite;}

.db-layout{position:relative;z-index:1;display:flex;min-height:100vh;font-family:var(--ff);background:var(--bg);color:var(--tx);transition:all .3s;}

/* SIDEBAR */
.db-sb{width:var(--sw);background:rgba(1,8,18,.98);border-right:1px solid var(--b);position:fixed;top:0;bottom:0;left:0;z-index:900;display:flex;flex-direction:column;transition:width .3s;overflow:hidden;backdrop-filter:blur(24px);}
.db-sb.collapsed{width:var(--sw-c);}
.db-sb::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:var(--ag2);background-size:200%;animation:gAnim 4s ease infinite;}

.sb-top{padding:16px 14px 10px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--b);}
.sb-brand{display:flex;align-items:center;gap:10px;cursor:pointer;min-width:0;flex:1;}
.sb-brand svg{flex-shrink:0;filter:drop-shadow(0 0 12px rgba(30,111,255,.6));animation:rotateLogo 20s linear infinite;}
.sb-brand-texts{min-width:0;}
.sb-brand-name{font-size:11.5px;font-weight:900;letter-spacing:1.5px;text-transform:uppercase;background:var(--ag);background-size:300%;animation:gAnim 4s ease infinite;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;white-space:nowrap;}
.sb-brand-sub{font-size:8.5px;color:var(--tx2);letter-spacing:1px;margin-top:2px;}

.sb-tog{width:26px;height:26px;border-radius:7px;border:1px solid var(--b);background:var(--g);color:var(--tx2);font-size:9px;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;transition:all .2s;}
.sb-tog:hover{color:var(--a2);border-color:rgba(30,111,255,.3);}

.sb-user{padding:11px 14px;border-bottom:1px solid var(--b);display:flex;align-items:center;gap:9px;overflow:hidden;}
.sb-ava{width:32px;height:32px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;color:#fff;flex-shrink:0;border:1.5px solid rgba(255,255,255,.2);}
.sb-uinfo{min-width:0;}
.sb-uname{font-size:11.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.sb-uemail{font-size:9px;color:var(--tx3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}

.sb-nav{flex:1;overflow-y:auto;overflow-x:hidden;padding:8px 0;}
.sb-nav::-webkit-scrollbar{width:2px;}
.sb-sec{font-size:7.5px;font-weight:800;letter-spacing:3px;text-transform:uppercase;color:var(--tx3);padding:9px 14px 3px;}
.sbl{display:flex;align-items:center;gap:9px;padding:8px 14px;width:100%;border:none;background:transparent;color:var(--tx2);font-family:var(--fm);font-size:11.5px;font-weight:600;cursor:pointer;transition:all .18s;position:relative;text-align:left;white-space:nowrap;}
.sbl::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--agb);border-radius:0 3px 3px 0;transform:scaleY(0);transition:transform .2s;}
.sbl:hover{color:var(--tx);background:rgba(30,111,255,.04);}
.sbl.on{color:var(--a2);background:rgba(30,111,255,.07);}
.sbl.on::before{transform:scaleY(1);}
.sbl.logout:hover{color:var(--red);background:rgba(255,59,92,.06);}
.sbl-ic{width:26px;height:26px;border-radius:7px;background:var(--g);display:flex;align-items:center;justify-content:center;font-size:11.5px;flex-shrink:0;transition:background .18s;}
.sbl:hover .sbl-ic,.sbl.on .sbl-ic{background:rgba(30,111,255,.14);color:var(--a2);}
.sbl.logout:hover .sbl-ic{background:rgba(255,59,92,.12);color:var(--red);}
.sbl-badge{margin-left:auto;padding:2px 7px;border-radius:100px;background:rgba(30,111,255,.13);border:1px solid rgba(30,111,255,.25);font-size:8px;font-weight:800;color:var(--a2);}
.sbl-dot{width:7px;height:7px;border-radius:50%;background:var(--red);margin-left:auto;}
.sb-divider{height:1px;background:var(--b);margin:6px 14px;}

/* MAIN */
.db-main{margin-left:var(--sw);flex:1;min-width:0;transition:margin-left .3s;display:flex;flex-direction:column;}
.db-layout.sb-collapsed .db-main{margin-left:var(--sw-c);}

/* TOPBAR */
.db-topbar{background:rgba(1,8,18,.95);border-bottom:1px solid var(--b);padding:0 28px;height:60px;display:flex;align-items:center;justify-content:space-between;gap:14px;position:sticky;top:0;z-index:500;backdrop-filter:blur(20px);}
.db-topbar::after{content:'';position:absolute;bottom:0;left:0;right:0;height:1px;background:var(--ag2);background-size:200%;animation:gAnim 4s ease infinite;}
.db-tb-left{}
.db-page-tit{font-size:16px;font-weight:900;font-family:var(--ff);}
.db-page-sub{font-size:9px;color:var(--tx3);font-family:var(--fm);margin-top:1px;}
.db-tb-right{display:flex;align-items:center;gap:9px;margin-left:auto;}
.db-search{display:flex;align-items:center;gap:7px;background:var(--g2);border:1.5px solid var(--b2);border-radius:10px;padding:0 12px;height:36px;transition:border-color .2s;}
.db-search:focus-within{border-color:rgba(30,111,255,.4);}
.db-search i{color:var(--tx3);font-size:12px;}
.db-search input{background:transparent;border:none;outline:none;color:var(--tx);font-family:var(--fm);font-size:11.5px;width:200px;}
.db-search input::placeholder{color:var(--tx3);}
.db-tb-btn{width:36px;height:36px;border-radius:10px;border:1px solid var(--b);background:var(--g);color:var(--tx2);font-size:13px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .2s;position:relative;}
.db-tb-btn:hover{color:var(--a2);}
.ndot{position:absolute;top:7px;right:7px;width:6px;height:6px;border-radius:50%;background:var(--red);border:1.5px solid var(--bg);}
.db-tb-ava{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:#fff;cursor:pointer;border:1.5px solid rgba(255,255,255,.15);}

/* CONTENT */
.db-content{padding:24px 28px;flex:1;animation:fadeUp .4s ease both;}
.db-section{margin-bottom:28px;}
.db-sh{font-size:9px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:var(--tx3);margin-bottom:14px;display:flex;align-items:center;gap:8px;}
.db-sh::before{content:'';display:inline-block;width:16px;height:2px;background:var(--agb);border-radius:2px;}

/* Welcome banner */
.welcome-banner{border-radius:20px;overflow:hidden;position:relative;padding:28px 28px;margin-bottom:24px;border:1px solid rgba(30,111,255,.2);}
.wb-bg{position:absolute;inset:0;background:linear-gradient(135deg,rgba(30,111,255,.12) 0%,rgba(30,58,180,.08) 50%,rgba(1,8,18,0) 100%);z-index:0;}
.wb-content{position:relative;z-index:1;}
.wb-deco{position:absolute;right:28px;top:50%;transform:translateY(-50%);font-size:56px;opacity:.4;z-index:0;}
.wb-pill{display:inline-flex;padding:3px 11px;border-radius:100px;background:rgba(30,111,255,.12);border:1px solid rgba(30,111,255,.25);font-size:8.5px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:var(--a2);margin-bottom:10px;}
.wb-tit{font-size:clamp(18px,2vw,26px);font-weight:900;margin-bottom:8px;line-height:1.2;}
.wb-tit em{font-style:italic;background:var(--ag);background-size:300%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:gAnim 5s ease infinite;}
.wb-sub{font-size:12px;color:var(--tx2);margin-bottom:16px;}
.wb-btn{padding:9px 20px;border-radius:100px;border:none;background:var(--agb);background-size:200%;animation:gAnim 4s ease infinite;color:#fff;font-family:var(--fm);font-size:10px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:7px;transition:filter .2s;}
.wb-btn:hover{filter:brightness(1.1);}

/* Stats row */
.db-stats-row{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;margin-bottom:24px;}
.dbs{background:var(--bg2);border:1px solid var(--b);border-radius:16px;padding:16px;display:flex;align-items:center;gap:13px;transition:transform .25s,box-shadow .25s;}
.dbs:hover{transform:translateY(-3px);box-shadow:0 12px 36px rgba(0,0,0,.5);}
.dbs-ico{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;}
.dbs-val{font-size:20px;font-weight:900;font-family:var(--ff);}
.dbs-lbl{font-size:9px;color:var(--tx3);font-weight:700;letter-spacing:.5px;margin-top:2px;}
.dbs-trend{margin-left:auto;font-size:9px;font-weight:700;text-align:right;display:flex;flex-direction:column;gap:3px;}

/* Quick actions */
.qa-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:12px;}
.qa-card{background:var(--bg2);border:1px solid var(--b);border-radius:15px;padding:16px;cursor:pointer;transition:all .25s;position:relative;overflow:hidden;}
.qa-card:hover{transform:translateY(-4px);border-color:rgba(30,111,255,.25);box-shadow:0 14px 40px rgba(0,0,0,.5);}
.qa-ico{width:38px;height:38px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:17px;margin-bottom:10px;}
.qa-label{font-size:12.5px;font-weight:800;margin-bottom:3px;}
.qa-sub{font-size:10px;color:var(--tx3);}
.qa-arr{position:absolute;bottom:14px;right:14px;color:var(--tx3);font-size:11px;transition:all .25s;}
.qa-card:hover .qa-arr{color:var(--a2);transform:translateX(3px);}

/* Activity */
.activity-list{display:flex;flex-direction:column;gap:10px;}
.act-item{background:var(--bg2);border:1px solid var(--b);border-radius:13px;padding:13px;display:flex;align-items:center;gap:12px;transition:border-color .2s;}
.act-item:hover{border-color:rgba(30,111,255,.2);}
.act-ico{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0;}
.act-title{font-size:12px;font-weight:700;}
.act-sub{font-size:10px;color:var(--tx3);margin-top:2px;}
.act-time{margin-left:auto;font-size:9.5px;color:var(--tx3);white-space:nowrap;flex-shrink:0;}

/* Category quick */
.cat-quick-grid{display:flex;flex-wrap:wrap;gap:9px;}
.cqc{display:flex;align-items:center;gap:8px;padding:9px 14px;background:var(--bg2);border:1px solid var(--b);border-radius:100px;cursor:pointer;transition:all .2s;}
.cqc:hover{border-color:rgba(30,111,255,.3);background:rgba(30,111,255,.06);}
.cqc-ico{font-size:15px;}
.cqc-name{font-size:11px;font-weight:700;color:var(--tx);}

/* Explore */
.explore-search{display:flex;align-items:center;gap:8px;background:var(--bg2);border:2px solid var(--b2);border-radius:15px;padding:4px 4px 4px 14px;margin-bottom:24px;transition:border-color .2s;}
.explore-search:focus-within{border-color:rgba(30,111,255,.5);}
.explore-search i{color:var(--tx3);font-size:14px;}
.exp-inp{flex:1;background:transparent;border:none;outline:none;color:var(--tx);font-family:var(--fm);font-size:13px;padding:8px 0;}
.exp-inp::placeholder{color:var(--tx3);}
.exp-sel{background:transparent;border:none;color:var(--tx2);font-family:var(--fm);font-size:9px;font-weight:700;padding:0 10px;outline:none;min-width:120px;}
.exp-sel option{background:var(--bg3);}
.exp-btn{padding:10px 18px;border:none;border-radius:11px;background:var(--agb);background-size:200%;animation:gAnim 4s ease infinite;color:#fff;font-family:var(--fm);font-size:10px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:6px;transition:filter .2s;}
.exp-btn:hover{filter:brightness(1.1);}

.exp-cats{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:11px;}
.exp-cat{background:var(--bg2);border:1px solid var(--b);border-radius:14px;padding:15px 12px;text-align:center;cursor:pointer;transition:all .25s;}
.exp-cat:hover{transform:translateY(-4px);border-color:rgba(30,111,255,.25);}
.exp-cat-ico{font-size:24px;margin-bottom:7px;}
.exp-cat-name{font-size:11.5px;font-weight:700;margin-bottom:3px;}
.exp-cat-cnt{font-size:9px;color:var(--tx3);}

.dist-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;}
.dist-card{position:relative;border-radius:14px;overflow:hidden;cursor:pointer;aspect-ratio:4/3;transition:transform .3s;}
.dist-card:hover{transform:scale(1.04);}
.dist-card img{width:100%;height:100%;object-fit:cover;filter:brightness(.5) hue-rotate(200deg);}
.dc-ov{position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(1,8,18,.9));}
.dist-body{position:absolute;bottom:0;left:0;right:0;padding:12px;}
.dist-name{font-size:14px;font-weight:900;}
.dist-info{font-size:9px;color:rgba(255,255,255,.6);margin-top:2px;}

/* Favorites */
.fav-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;}
.fav-card{background:var(--bg2);border:1px solid rgba(255,59,92,.2);border-radius:14px;overflow:hidden;}
.fav-ph{height:100px;background:rgba(255,59,92,.06);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-size:28px;}
.fav-id{font-size:9px;color:var(--tx3);}
.fav-rm{width:100%;padding:9px;border:none;background:rgba(255,59,92,.08);color:var(--red);font-family:var(--fm);font-size:10px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;transition:background .2s;}
.fav-rm:hover{background:rgba(255,59,92,.15);}

/* Empty state */
.empty-state{text-align:center;padding:60px 20px;animation:fadeUp .4s ease both;}
.es-ico{font-size:54px;margin-bottom:16px;}
.empty-state h3{font-size:20px;font-weight:900;margin-bottom:8px;}
.empty-state p{font-size:12px;color:var(--tx2);margin-bottom:20px;line-height:1.6;}
.es-btn{padding:11px 24px;border-radius:100px;border:none;background:var(--agb);background-size:200%;animation:gAnim 4s ease infinite;color:#fff;font-family:var(--fm);font-size:11px;font-weight:800;cursor:pointer;transition:filter .2s;}
.es-btn:hover{filter:brightness(1.1);}

/* Notifications */
.notif-list{display:flex;flex-direction:column;gap:10px;}
.notif-item{background:var(--bg2);border:1px solid var(--b);border-radius:14px;padding:14px;display:flex;align-items:flex-start;gap:12px;cursor:pointer;transition:all .2s;position:relative;}
.notif-item.unread{border-color:rgba(30,111,255,.2);background:rgba(30,111,255,.04);}
.notif-item:hover{border-color:rgba(30,111,255,.25);}
.notif-ico{width:38px;height:38px;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;}
.notif-body{flex:1;}
.notif-txt{font-size:12px;font-weight:600;line-height:1.55;}
.notif-time{font-size:9.5px;color:var(--tx3);margin-top:3px;}
.notif-badge{position:absolute;top:14px;right:14px;width:8px;height:8px;border-radius:50%;background:var(--a);}

/* Profile */
.profile-grid{display:grid;grid-template-columns:1fr 240px;gap:18px;align-items:start;}
.pf-card{background:var(--bg2);border:1px solid var(--b);border-radius:20px;overflow:hidden;}
.pf-banner{height:88px;background:var(--agb);background-size:200%;animation:gAnim 4s ease infinite;}
.pf-body{padding:20px 20px 22px;}
.pf-ava{width:58px;height:58px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800;color:#fff;border:3px solid var(--bg2);margin-top:-38px;margin-bottom:10px;}
.pf-name{font-size:19px;font-weight:900;margin-bottom:3px;}
.pf-email{font-size:11px;color:var(--tx2);margin-bottom:16px;}
.pf-info-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-bottom:16px;}
.pf-info{background:var(--bg3);border-radius:10px;padding:10px 12px;}
.pf-lbl{font-size:8.5px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:var(--tx3);display:block;margin-bottom:3px;}
.pf-info span:last-child{font-size:12px;font-weight:700;}
.pf-btns{display:flex;gap:8px;flex-wrap:wrap;}
.pf-btn{padding:9px 16px;border-radius:10px;border:none;font-family:var(--fm);font-size:10px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:6px;transition:filter .2s;}
.pf-btn.pr{background:var(--agb);background-size:200%;animation:gAnim 4s ease infinite;color:#fff;}
.pf-btn.se{background:var(--g);border:1.5px solid var(--b2);color:var(--tx2);}
.pf-btn.da{background:rgba(255,59,92,.1);border:1.5px solid rgba(255,59,92,.25);color:var(--red);}
.pf-edit-form{}

.pf-stats-col{display:flex;flex-direction:column;gap:11px;}
.pf-stat-card{background:var(--bg2);border:1px solid var(--b);border-radius:14px;padding:18px;text-align:center;transition:all .25s;}
.pf-stat-card:hover{transform:translateY(-3px);border-color:rgba(30,111,255,.2);}
.psc-ico{font-size:24px;margin-bottom:6px;}
.psc-val{font-size:26px;font-weight:900;background:var(--ag);background-size:300%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:gAnim 5s ease infinite;}
.psc-lbl{font-size:9px;color:var(--tx3);text-transform:uppercase;letter-spacing:1.5px;margin-top:3px;}

/* Settings */
.settings-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;}
.sett-card{background:var(--bg2);border:1px solid var(--b);border-radius:16px;padding:18px;}
.sett-tit{font-size:13px;font-weight:800;margin-bottom:14px;display:flex;align-items:center;gap:8px;color:var(--a2);}
.sett-item{display:flex;align-items:center;justify-content:space-between;padding:11px 0;border-bottom:1px solid var(--b);}
.sett-item:last-child{border-bottom:none;}
.sett-label{font-size:12px;font-weight:700;margin-bottom:2px;}
.sett-sub{font-size:10px;color:var(--tx3);}
.sett-sel{background:var(--bg3);border:1.5px solid var(--b2);color:var(--tx);font-family:var(--fm);font-size:10px;padding:6px 10px;border-radius:8px;outline:none;cursor:pointer;}
.sett-sel option{background:var(--bg3);}
.toggle{position:relative;display:inline-block;width:40px;height:22px;flex-shrink:0;}
.toggle input{opacity:0;width:0;height:0;}
.toggle-sl{position:absolute;cursor:pointer;inset:0;background:rgba(255,255,255,.1);border-radius:100px;transition:.3s;}
.toggle-sl::before{content:'';position:absolute;height:16px;width:16px;left:3px;bottom:3px;background:#fff;border-radius:50%;transition:.3s;}
.toggle input:checked + .toggle-sl{background:var(--a);}
.toggle input:checked + .toggle-sl::before{transform:translateX(18px);}

/* Forms (for edit profile) */
.frow{display:grid;grid-template-columns:1fr 1fr;gap:11px;}
.fg{margin-bottom:10px;}
.flbl{font-size:9px;font-weight:800;color:var(--tx3);letter-spacing:1px;text-transform:uppercase;display:block;margin-bottom:5px;}
.finp{width:100%;padding:9px 12px;border-radius:10px;border:1.5px solid var(--b2);background:var(--g2);color:var(--tx);font-family:var(--fm);font-size:12px;outline:none;transition:border-color .2s;}
.finp:focus{border-color:rgba(30,111,255,.45);}
.finp option{background:var(--bg3);}

/* Toast */
.toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(20px);background:var(--bg4);border:1px solid var(--b2);border-radius:100px;padding:10px 20px;font-family:var(--fm);font-size:12px;font-weight:700;box-shadow:0 8px 36px rgba(0,0,0,.6);z-index:9999;display:flex;align-items:center;gap:8px;opacity:0;transition:all .3s;pointer-events:none;backdrop-filter:blur(16px);}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0);}
.toast.success{border-color:rgba(34,197,94,.35);color:#22c55e;}
.toast.error{border-color:rgba(255,59,92,.35);color:#ff3b5c;}
.toast.info{border-color:rgba(30,111,255,.35);color:var(--a2);}

@media(max-width:900px){
  .db-sb{display:none;}
  .db-main{margin-left:0;}
  .profile-grid{grid-template-columns:1fr;}
  .db-search{display:none;}
}
@media(max-width:600px){
  .db-content{padding:16px;}
  .db-topbar{padding:0 16px;}
}
</style>