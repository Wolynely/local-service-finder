<template>
  <!-- ════ ANIMATED BG ════ -->
  <div class="bgc">
    <div class="bgc-grid"></div>
    <div class="bgc-orb" style="width:700px;height:700px;background:radial-gradient(circle,rgba(30,111,255,.08),transparent);top:-180px;right:-130px;animation-duration:18s;"></div>
    <div class="bgc-orb" style="width:500px;height:500px;background:radial-gradient(circle,rgba(30,58,180,.06),transparent);bottom:-80px;left:-80px;animation-duration:24s;animation-delay:-10s;"></div>
    <div class="bgc-orb" style="width:360px;height:360px;background:radial-gradient(circle,rgba(99,102,241,.05),transparent);top:40%;left:42%;animation-duration:20s;animation-delay:-6s;"></div>
    <div class="bgc-scan"></div>
  </div>

  <div class="sb-ov" :class="{on:sbOpen}" @click="closeSB"></div>

  <div class="layout">
    <!-- ════ SIDEBAR ════ -->
    <aside class="sb" id="sidebar" :class="{open:sbOpen}">
      <div class="sb-in">
        <div class="sb-brand" @click="goSec('home')">
          <svg class="sb-logo-svg" viewBox="0 0 80 80" fill="none" width="44" height="44">
            <defs>
              <radialGradient id="SG1" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#4d9fff"/><stop offset="55%" stop-color="#1e6fff"/><stop offset="100%" stop-color="#0a2a6e"/></radialGradient>
              <radialGradient id="SG2" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#071c35"/><stop offset="100%" stop-color="#010812"/></radialGradient>
              <linearGradient id="SGN" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4d9fff"/><stop offset="100%" stop-color="#1e6fff"/></linearGradient>
              <linearGradient id="SGS" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2a5cbf"/><stop offset="100%" stop-color="#0a1e4e"/></linearGradient>
            </defs>
            <circle cx="40" cy="40" r="39" fill="url(#SG1)" stroke="#1e6fff" stroke-width=".8"/>
            <circle cx="40" cy="40" r="34" fill="url(#SG2)"/>
            <circle cx="40" cy="40" r="34" fill="none" stroke="#1e6fff" stroke-width="1.2" stroke-dasharray="4 3"/>
            <line x1="40" y1="7" x2="40" y2="17" stroke="#4d9fff" stroke-width="2.2"/>
            <line x1="40" y1="63" x2="40" y2="73" stroke="#1e6fff" stroke-width="1.5"/>
            <line x1="7" y1="40" x2="17" y2="40" stroke="#1e6fff" stroke-width="1.5"/>
            <line x1="63" y1="40" x2="73" y2="40" stroke="#1e6fff" stroke-width="1.5"/>
            <text x="40" y="30" text-anchor="middle" fill="#4d9fff" font-size="8" font-family="Algerian" font-weight="900">N</text>
            <text x="40" y="58.5" text-anchor="middle" fill="#1e6fff" font-size="6.5" font-family="Algerian" font-weight="700">S</text>
            <text x="15.5" y="43.5" text-anchor="middle" fill="#1e6fff" font-size="6.5" font-family="Algerian" font-weight="700">W</text>
            <text x="64.5" y="43.5" text-anchor="middle" fill="#1e6fff" font-size="6.5" font-family="Algerian" font-weight="700">E</text>
            <polygon points="40,17 43,36.5 40,39.5 37,36.5" fill="url(#SGN)"/>
            <polygon points="40,63 43,43.5 40,40.5 37,43.5" fill="url(#SGS)"/>
            <polygon points="17,40 36.5,37 39.5,40 36.5,43" fill="url(#SGS)"/>
            <polygon points="63,40 43.5,37 40.5,40 43.5,43" fill="url(#SGN)"/>
            <polygon points="58,22 46.5,35.5 44,37.5 46,34" fill="#1e6fff" opacity=".72"/>
            <polygon points="22,22 33.5,35.5 36,37.5 34,34" fill="#1e6fff" opacity=".72"/>
            <circle cx="40" cy="40" r="5" fill="url(#SG1)" stroke="#0a2a6e" stroke-width="1"/>
            <circle cx="40" cy="40" r="2.5" fill="white" opacity=".95"/>
          </svg>
          <div class="sb-brand-texts">
            <div class="sb-brand-name">Local Service Finder</div>
            <div class="sb-brand-sub">🇷🇼 Rwanda · 150K+ Services</div>
          </div>
        </div>

        <div class="sb-user" @click="onUserClick">
          <div class="sb-ava" :style="db.cu ? {background: db.cu.color||'var(--agb)'} : {}">
            <img v-if="db.cu && db.cu.photoURL" :src="db.cu.photoURL" style="width:100%;height:100%;object-fit:cover;border-radius:9px;">
            <template v-else>{{ db.cu ? (db.cu.fn[0]||'')+(db.cu.ln[0]||'') : '?' }}</template>
          </div>
          <div>
            <div class="sb-uname">{{ db.cu ? db.cu.fn+' '+db.cu.ln : 'Sign In / Register' }}</div>
            <div class="sb-urole">{{ db.cu ? db.cu.email : 'Click to login' }}</div>
          </div>
          <i class="fas fa-chevron-right" style="margin-left:auto;color:var(--tx3);font-size:9px;"></i>
        </div>

        <div class="sb-sec">Discover</div>
        <button class="sbl" :class="{on:activeLink==='home'}" id="lnk-home" @click="goSec('home')"><div class="sbl-ic"><i class="fas fa-home"></i></div>Home</button>
        <button class="sbl" :class="{on:activeLink==='categories'}" id="lnk-categories" @click="goSec('categories')"><div class="sbl-ic"><i class="fas fa-th-large"></i></div>Categories</button>
        <button class="sbl" :class="{on:activeLink==='services'}" id="lnk-services" @click="goSec('services')"><div class="sbl-ic"><i class="fas fa-store"></i></div>Services<span class="sbl-badge">150K+</span></button>
        <button class="sbl" :class="{on:activeLink==='nearby'}" id="lnk-nearby" @click="goSec('nearby')"><div class="sbl-ic"><i class="fas fa-map-marker-alt"></i></div>Nearby</button>
        <button class="sbl" :class="{on:activeLink==='districts'}" id="lnk-districts" @click="goSec('districts')"><div class="sbl-ic"><i class="fas fa-map"></i></div>Districts</button>
        <div class="sb-div"></div>
        <div class="sb-sec">Quick Browse</div>
        <button class="sbl" @click="sCat('health')"><div class="sbl-ic"><i class="fas fa-heartbeat"></i></div>Healthcare</button>
        <button class="sbl" @click="sCat('education')"><div class="sbl-ic"><i class="fas fa-graduation-cap"></i></div>Education</button>
        <button class="sbl" @click="sCat('food')"><div class="sbl-ic"><i class="fas fa-utensils"></i></div>Food &amp; Dining</button>
        <button class="sbl" @click="sCat('sports')"><div class="sbl-ic"><i class="fas fa-futbol"></i></div>Sports</button>
        <button class="sbl" @click="sCat('entertainment')"><div class="sbl-ic"><i class="fas fa-film"></i></div>Entertainment</button>
        <div class="sb-div"></div>
        <div class="sb-sec">Account</div>
        <button class="sbl" @click="goFavs"><div class="sbl-ic"><i class="fas fa-heart"></i></div>Favorites</button>
        <button class="sbl" :class="{on:activeLink==='feedback'}" id="lnk-feedback" @click="goSec('feedback')">
          <div class="sbl-ic"><i class="fas fa-comment-dots"></i></div>Feedback
          <span class="sbl-notif" v-if="fbBadgeCount>0">{{ fbBadgeCount>99?'99+':fbBadgeCount }}</span>
        </button>
        <button class="sbl" :class="{on:activeLink==='contact'}" id="lnk-contact" @click="goSec('contact')"><div class="sbl-ic"><i class="fas fa-envelope"></i></div>Contact Us</button>
        <a class="sbl" href="admin.html" target="_blank"><div class="sbl-ic"><i class="fas fa-shield-alt"></i></div>Admin Panel</a>
        <button class="sbl" v-if="db.cu" @click="openProfile"><div class="sbl-ic"><i class="fas fa-user-circle"></i></div>My Profile</button>
        <button class="sbl" v-if="db.cu" @click="doLogout"><div class="sbl-ic"><i class="fas fa-sign-out-alt"></i></div>Logout</button>

        <div class="sb-loc" style="display:flex;align-items:center;gap:7px;margin-top:auto;">
          <div class="loc-dot"></div>
          <div style="font-size:11px;color:var(--tx2);font-family:var(--fm);">{{ sbLocText }}</div>
        </div>
      </div>
    </aside>

    <!-- ════ MAIN ════ -->
    <main class="main" id="mainW">

      <!-- TOPBAR -->
      <div class="topbar" style="position:relative;">
        <button class="tb-b ham" id="hamBtn" @click="toggleSB"><i class="fas fa-bars"></i></button>
        <div class="tsw">
          <div class="tsb">
            <span class="ts-ic"><i class="fas fa-search"></i></span>
            <input class="ts-in" v-model="topQuery" placeholder="Search any service across Rwanda..."
              @input="showACTop" @keydown.enter="doSearchTop" @keydown.escape="topACOpen=false">
            <span class="ts-sep"></span>
            <select class="ts-sel" v-model="topDist">
              <option value="">All Rwanda</option>
              <option v-for="d in allDistricts" :key="d" :value="d">{{ d }}</option>
            </select>
            <button class="ts-btn" @click="doSearchTop"><i class="fas fa-search"></i>Search</button>
          </div>
          <div class="acd" :class="{on:topACOpen}">
            <div class="ac-i" v-for="it in topACItems" :key="it.name"
              @click="handleACClick(it); topACOpen=false; topQuery=''">
              <img v-if="it.img" class="ac-th" :src="it.img">
              <div v-else class="ac-ic">{{ it.icon||'🔍' }}</div>
              <div style="flex:1;min-width:0;"><div class="ac-nm">{{ it.name }}</div><div class="ac-sb">{{ it.sub }}</div></div>
              <div class="ac-tg">{{ it.type }}</div>
            </div>
          </div>
        </div>
        <div class="tbr" style="position:relative;">
          <div style="position:relative;">
            <button class="tb-b" @click="notifOpen=!notifOpen"><i class="fas fa-bell"></i><span class="ndot" v-if="hasUnread" id="notifDot"></span></button>
            <div class="notif-drop" :class="{on:notifOpen}">
              <div class="notif-hd">Notifications <span class="notif-clear" @click="clearNotifs">Clear all</span></div>
              <div>
                <div class="notif-item" :class="{unread:n.unread}" v-for="(n,i) in notifs.slice(0,6)" :key="i" @click="n.unread=false">
                  <div class="notif-ico" :style="{background:n.bg||'rgba(30,111,255,.14)'}">{{ n.ico||'🔔' }}</div>
                  <div><div class="notif-txt">{{ n.txt }}</div><div class="notif-time">{{ n.time }}</div></div>
                </div>
              </div>
            </div>
          </div>
          <button class="tb-b" @click="onUserClick"><i class="fas fa-user"></i></button>
          <a class="tb-b" href="admin.html" target="_blank" title="Admin Panel"><i class="fas fa-shield-alt" style="color:var(--a2)"></i></a>
        </div>
      </div>

      <!-- HOME HERO -->
      <div id="sec-home">
        <div class="hero">
          <div class="hero-bg">
            <div class="hbg-img">
              <img class="hbg-tree-photo"
                src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=1920&q=85"
                alt="tree background">
            </div>
            <div class="hbg-o"></div>
            <div style="position:absolute;width:560px;height:560px;background:radial-gradient(circle,rgba(30,111,255,.08),transparent);top:-120px;right:-80px;border-radius:50%;filter:blur(120px);animation:orbF 17s ease-in-out infinite;pointer-events:none;"></div>
          </div>
          <div class="hero-c">
            <div class="h-pill">
              <span class="pill-dot">🇷🇼</span>
              Rwanda · 150K+ Services · 30 Districts
            </div>
            <h1 class="h-tit">
              <span class="t1">Find Every</span>
              <span class="t2">Local Service</span>
            </h1>
            <p class="h-sub">From Kigali to Musanze, Rubavu to Huye — discover verified services across all Rwanda. Healthcare, food, transport, sports &amp; more.</p>
            <div class="h-sw">
              <div class="h-sb">
                <div class="hs-ic"><i class="fas fa-search"></i></div>
                <input class="hs-in" v-model="heroQuery" placeholder="Clinics, restaurants, hotels, gyms..."
                  @input="showACHero" @keydown.enter="doHeroSearch" @keydown.escape="heroACOpen=false">
                <span class="hs-sep"></span>
                <select class="hs-sel" v-model="heroDist">
                  <option value="">All Rwanda</option>
                  <option v-for="d in allDistricts" :key="d" :value="d">{{ d }}</option>
                </select>
                <button class="hs-btn" @click="doHeroSearch"><i class="fas fa-search"></i>SEARCH</button>
              </div>
              <div class="h-ac acd" :class="{on:heroACOpen}">
                <div class="ac-i" v-for="it in heroACItems" :key="it.name"
                  @click="handleACClick(it); heroACOpen=false; heroQuery=''">
                  <img v-if="it.img" class="ac-th" :src="it.img">
                  <div v-else class="ac-ic">{{ it.icon||'🔍' }}</div>
                  <div style="flex:1;min-width:0;"><div class="ac-nm">{{ it.name }}</div><div class="ac-sb">{{ it.sub }}</div></div>
                  <div class="ac-tg">{{ it.type }}</div>
                </div>
              </div>
            </div>
            <div class="h-tags">
              <span class="h-tag" @click="qs('clinic')">🏥 Clinics</span>
              <span class="h-tag" @click="qs('restaurant')">🍽️ Restaurants</span>
              <span class="h-tag" @click="qs('school')">🎓 Schools</span>
              <span class="h-tag" @click="qs('hotel')">🏨 Hotels</span>
              <span class="h-tag" @click="qs('bank')">🏦 Banks</span>
              <span class="h-tag" @click="qs('gym')">💪 Gyms</span>
              <span class="h-tag" @click="qs('pharmacy')">💊 Pharmacy</span>
              <span class="h-tag" @click="qs('transport')">🚗 Transport</span>
            </div>
            <div class="h-stats">
              <div class="hst"><div class="hst-n">{{ heroStat1 }}</div><div class="hst-l">Services</div></div>
              <div class="hst"><div class="hst-n">{{ heroStat2 }}</div><div class="hst-l">Districts</div></div>
              <div class="hst"><div class="hst-n">{{ heroStat3 }}</div><div class="hst-l">Users</div></div>
              <div class="hst"><div class="hst-n">{{ heroStat4 }}</div><div class="hst-l">Avg Rating</div></div>
            </div>
          </div>
          <div class="scroll-ind" @click="goSec('categories')">
            <span></span>
            <p>Scroll</p>
          </div>
        </div>
      </div>

      <!-- STATS BANNER -->
      <div class="stats-banner rv" :class="{vis:true}">
        <div class="stat-item"><span class="stat-icon">🏢</span><span class="stat-num" style="color:#4d9fff;">{{ statServices }}</span><span class="stat-label">Total Services</span></div>
        <div class="stat-item"><span class="stat-icon">🗺️</span><span class="stat-num" style="color:#22c55e;">30</span><span class="stat-label">Districts Covered</span></div>
        <div class="stat-item"><span class="stat-icon">👥</span><span class="stat-num" style="color:#818cf8;">{{ statUsers }}</span><span class="stat-label">Active Users</span></div>
        <div class="stat-item"><span class="stat-icon">⭐</span><span class="stat-num" style="color:#f472b6;">4.8★</span><span class="stat-label">Average Rating</span></div>
        <div class="stat-item"><span class="stat-icon">🔍</span><span class="stat-num" style="color:#06b6d4;">{{ statSearches }}</span><span class="stat-label">Searches / Month</span></div>
      </div>

      <!-- FEATURES ROW -->
      <div class="features-row">
        <div class="feat-card rv vis"><span class="feat-ico">🔍</span><div class="feat-title">Instant Search</div><div class="feat-desc">Full-text search across 150K+ services with smart autocomplete and filters.</div></div>
        <div class="feat-card rv vis"><span class="feat-ico">📍</span><div class="feat-title">GPS Location</div><div class="feat-desc">Find services near you with real-time GPS detection and interactive maps.</div></div>
        <div class="feat-card rv vis"><span class="feat-ico">✅</span><div class="feat-title">Verified Listings</div><div class="feat-desc">Every service is reviewed and verified by our local team across Rwanda.</div></div>
        <div class="feat-card rv vis"><span class="feat-ico">💬</span><div class="feat-title">Community Reviews</div><div class="feat-desc">Read genuine reviews from locals. Share your experience and help others.</div></div>
        <div class="feat-card rv vis"><span class="feat-ico">📱</span><div class="feat-title">QR Code Sharing</div><div class="feat-desc">Share service locations via QR codes, WhatsApp, or direct links instantly.</div></div>
      </div>

      <!-- CATEGORIES -->
      <div class="sec" id="sec-categories">
        <div class="sec-row">
          <div><div class="sec-tag">Browse by Category</div><h2 class="sec-tit rv vis">All <em>Service Categories</em></h2></div>
          <input class="cat-fil rv vis" v-model="catFilter" placeholder="🔍 Filter...">
        </div>
        <div class="cg">
          <div class="cc rv vis" v-for="c in filteredCats" :key="c.id" @click="sCat(c.id)">
            <span class="cc-icon">{{ c.icon }}</span>
            <div class="cc-name">{{ c.name }}</div>
            <div class="cc-cnt">{{ c.count }}</div>
          </div>
        </div>
      </div>

      <!-- SERVICES -->
      <div class="sec alt" id="sec-services">
        <div class="sec-row">
          <div><div class="sec-tag">Browse Services</div><h2 class="sec-tit rv vis"><em>Featured</em> Services</h2></div>
          <button class="sa rv vis" @click="runSrch('All Services','')"><i class="fas fa-arrow-right"></i>See All</button>
        </div>
        <div class="stabs">
          <button class="stab" :class="{on:scat===tid}" v-for="tid in srvTabIds" :key="tid" @click="swTabS(tid)">
            {{ tid==='all' ? '⭐ All' : (getCat(tid) ? getCat(tid).icon+' '+getCat(tid).name : tid) }}
          </button>
        </div>
        <div class="sc-ctrl">
          <span class="sc-lbl">{{ srvLabel }}</span>
          <button class="vb" :class="{on:viewMode==='g'}" @click="viewMode='g'"><i class="fas fa-th-large"></i></button>
          <button class="vb" :class="{on:viewMode==='l'}" @click="viewMode='l'"><i class="fas fa-list"></i></button>
        </div>
        <div class="sgr" :class="{lv:viewMode==='l'}">
          <div class="sc rv vis" v-for="(s,i) in pagedServices" :key="s.id" :style="{animationDelay:(i%12)*.04+'s'}" @click="openSvc(s.id)">
            <div class="sc-iw">
              <img class="sc-img" :src="s.img" loading="lazy">
              <div class="sc-bdg" :class="statusClass(s.status)">{{ statusLabel(s.status) }}</div>
              <div class="sc-fav" :class="{on:db.favs.includes(s.id)}" @click.stop="togFavCard(s.id, $event)"><i class="fas fa-heart"></i></div>
            </div>
            <div class="sc-body">
              <div class="sc-cat">{{ s.catI }} {{ s.catN }}</div>
              <div class="sc-name">{{ s.name }}</div>
              <div class="sc-loc"><i class="fas fa-map-marker-alt"></i>{{ s.addr||s.dist }}</div>
              <div class="sc-desc">{{ s.desc }}</div>
              <div class="sc-meta">
                <span><span class="sc-stars">{{ '★'.repeat(Math.round(s.rating))+'☆'.repeat(5-Math.round(s.rating)) }}</span><span class="sc-rev"> {{ s.rating }} ({{ s.reviews.toLocaleString() }})</span></span>
                <span class="sc-price">{{ s.price }}</span>
              </div>
            </div>
            <div class="sc-act">VIEW DETAILS &amp; LOCATION →</div>
          </div>
        </div>
        <button class="lmbtn" @click="loadMore">LOAD MORE ↓</button>
      </div>

      <!-- NEARBY -->
      <div class="sec" id="sec-nearby">
        <div class="sec-row">
          <div><div class="sec-tag">Around You</div><h2 class="sec-tit rv vis">Services <em>Nearby</em></h2></div>
          <button class="sa rv vis" @click="reqLoc"><i class="fas fa-crosshairs"></i>Use My Location</button>
        </div>
        <div class="nlay">
          <div class="nm" id="nmBox">
            <div class="nm-ph" v-if="!nearbyMapHTML">
              <i class="fas fa-compass" style="animation:spin 4s linear infinite;"></i>
              <p>Enable location to see<br>services near you</p>
              <button @click="reqLoc">📍 Enable Location</button>
            </div>
            <div v-else v-html="nearbyMapHTML" style="width:100%;height:100%;"></div>
          </div>
          <div class="nl">
            <div class="nli" v-for="s in nearbyList" :key="s.id" @click="openSvc(s.id)">
              <img class="nli-img" :src="s.img">
              <div style="flex:1;min-width:0;"><div class="nli-name">{{ s.name }}</div><div class="nli-info">{{ s.catI }} {{ s.catN }}</div></div>
              <div class="nli-dist">{{ Math.round(s._d*1000) }}m</div>
            </div>
          </div>
        </div>
      </div>

      <!-- DISTRICTS -->
      <div class="sec alt2" id="sec-districts">
        <div class="sec-row"><div><div class="sec-tag">Explore Rwanda</div><h2 class="sec-tit rv vis">Browse by <em>District</em></h2></div></div>
        <div class="dgr">
          <div class="dc rv vis" v-for="d in DISTS" :key="d.name" @click="openDist(d.name)">
            <img :src="d.img" loading="lazy">
            <div class="dc-ov"></div>
            <div class="dc-bdg">{{ d.icon }} {{ d.province }}</div>
            <div class="dc-body"><div class="dc-name">{{ d.name }}</div><div class="dc-info">{{ d.services }} services · ⭐ {{ d.rating }}</div></div>
          </div>
        </div>
      </div>

      <!-- FEEDBACK -->
      <div class="sec" id="sec-feedback">
        <div class="sec-row"><div><div class="sec-tag">User Feedback</div><h2 class="sec-tit rv vis">Share Your <em>Experience</em></h2></div></div>
        <div class="fb-grid">
          <div class="fb-card rv vis">
            <div class="fb-card-tit"><i class="fas fa-star" style="color:var(--a2)"></i> Rate &amp; Give Feedback</div>
            <div style="font-family:var(--fm);font-size:8px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:var(--tx3);margin-bottom:7px;">OVERALL RATING</div>
            <div class="fb-strs">
              <span class="fb-star" :class="{on:fbStar>=n}" v-for="n in [1,2,3,4,5]" :key="n" @click="fbStar=n">⭐</span>
            </div>
            <div class="fb-star-lbl">{{ ['','😞 Poor','😐 Fair','🙂 Good','😊 Very Good','😍 Excellent!'][fbStar]||'Tap a star to rate' }}</div>
            <div style="font-family:var(--fm);font-size:8px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:var(--tx3);margin-bottom:7px;">REACTION</div>
            <div class="fb-emos">
              <div class="fb-emo" :class="{on:fbEmo===e}" v-for="e in ['😍','😊','😐','😞','💡']" :key="e" :data-e="e" @click="fbEmo=e">
                {{ e }}<span>{{ {'\uD83D\uDE0D':'Love','\uD83D\uDE0A':'Good','\uD83D\uDE10':'OK','\uD83D\uDE1E':'Bad','\uD83D\uDCA1':'Idea'}[e] }}</span>
              </div>
            </div>
            <div style="font-family:var(--fm);font-size:8px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:var(--tx3);margin-bottom:7px;">TOPICS</div>
            <div class="fb-tags">
              <div class="fb-tag-b" :class="{on:fbTags.includes(t)}" v-for="t in fbTagOptions" :key="t" @click="togFbTag(t)">{{ t }}</div>
            </div>
            <textarea class="fb-ta" v-model="fbMsg" rows="3" placeholder="Tell us what you think... your feedback helps! 💬" maxlength="500"></textarea>
            <textarea class="fb-ta" v-model="fbProblem" rows="2" placeholder="Describe any problem you experienced (optional)" maxlength="300"></textarea>
            <div class="fb-upload" @click="$refs.fbFileInput.click()">
              <i class="fas fa-camera"></i>
              <div><div class="fb-upload-txt">Attach Screenshot</div><div class="fb-upload-sub">PNG, JPG, WEBP — up to 5MB</div></div>
            </div>
            <input type="file" ref="fbFileInput" accept="image/*" multiple style="display:none" @change="previewFbImg">
            <div class="fb-img-prev">
              <img class="fb-pimg" v-for="(p,i) in fbImgPreviews" :key="i" :src="p">
            </div>
            <button class="fb-sbtn" @click="submitFb">Submit Feedback 🚀</button>
          </div>
          <div>
            <div class="fb-list-hd">
              <div>
                <div style="font-family:var(--fm);font-size:8px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:var(--tx3);margin-bottom:4px;">COMMUNITY REVIEWS</div>
                <div class="fb-avg">{{ fbAvgScore || '—' }}</div>
                <div style="font-family:var(--fm);font-size:10px;color:var(--tx3);margin-top:2px;">{{ feedbacks.length }} reviews</div>
              </div>
            </div>
            <div class="fb-list">
              <div class="fb-item" v-for="f in feedbacks.slice(0,8)" :key="f.id">
                <div class="fbi-top"><div class="fbi-av">{{ f.name.slice(0,2).toUpperCase() }}</div><div class="fbi-nm">{{ f.name }}</div><div class="fbi-stars">{{ f.emo||'' }} {{ '★'.repeat(f.stars||0) }}</div></div>
                <div class="fbi-txt">{{ f.msg||'(No message)' }}</div>
                <div class="fbi-tags" v-if="f.tags&&f.tags.length"><span class="fbi-tg" v-for="t in f.tags" :key="t">{{ t }}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- CONTACT -->
      <div class="sec alt2" id="sec-contact">
        <div class="sec-row"><div><div class="sec-tag">Get in Touch</div><h2 class="sec-tit rv vis">Contact <em>Us</em></h2></div></div>
        <div class="cgr">
          <div class="cfrm">
            <h3 class="cfrm-tit">Send a Message</h3>
            <div class="frow">
              <div class="fg"><label class="flbl">First Name</label><input class="finp" v-model="cf.fn" placeholder="Jean"></div>
              <div class="fg"><label class="flbl">Last Name</label><input class="finp" v-model="cf.ln" placeholder="Niyonzima"></div>
            </div>
            <div class="fg"><label class="flbl">Email</label><input class="finp" v-model="cf.em" type="email" placeholder="your@email.com"></div>
            <div class="fg"><label class="flbl">Phone</label><input class="finp" v-model="cf.ph" placeholder="+250 788 000 000"></div>
            <div class="fg"><label class="flbl">Subject</label>
              <select class="finp" v-model="cf.sub">
                <option value="">Select subject...</option>
                <option>General Inquiry</option><option>Report a Problem</option><option>Add My Service</option><option>Partnership</option><option>Feedback</option><option>Other</option>
              </select>
            </div>
            <div class="fg"><label class="flbl">Message</label><textarea class="finp" v-model="cf.msg" rows="4" style="resize:none" placeholder="How can we help you?"></textarea></div>
            <button class="fbtn" @click="sendContact"><i class="fas fa-paper-plane"></i> SEND MESSAGE</button>
            <div v-if="cfStatus" style="margin-top:10px;text-align:center;font-family:var(--fm);font-size:11px;font-weight:700;" :style="{color:cfStatusOk?'var(--grn)':'var(--red)'}">{{ cfStatus }}</div>
          </div>
          <div class="cinf">
            <div class="ci"><div class="ci-ico"><i class="fas fa-map-marker-alt"></i></div><div><div class="ci-lbl">Address</div><div class="ci-val">Kigali Heights, KG 7 Ave, Kigali</div></div></div>
            <div class="ci"><div class="ci-ico"><i class="fab fa-whatsapp"></i></div><div><div class="ci-lbl">WhatsApp</div><div class="ci-val">+250 739 573 063</div></div></div>
            <div class="ci"><div class="ci-ico"><i class="fas fa-envelope"></i></div><div><div class="ci-lbl">Email</div><div class="ci-val">wolyb760@gmail.com</div></div></div>
            <div class="ci"><div class="ci-ico"><i class="fab fa-instagram"></i></div><div><div class="ci-lbl">Instagram</div><div class="ci-val">@wolyn_ely</div></div></div>
            <div class="ci"><div class="ci-ico"><i class="fas fa-clock"></i></div><div><div class="ci-lbl">Hours</div><div class="ci-val">Mon–Fri: 8AM–6PM EAT</div></div></div>
            <iframe src="https://www.openstreetmap.org/export/embed.html?bbox=30.0388,-1.9691,30.0788,-1.9291&layer=mapnik&marker=-1.9491,30.0588" style="width:100%;height:140px;border:none;border-radius:12px;border:1px solid var(--b);display:block;" loading="lazy"></iframe>
          </div>
        </div>
      </div>

      <!-- FOOTER -->
      <footer>
        <div class="ft-newsletter">
          <div>
            <div class="ft-nl-tit">📧 Stay Updated</div>
            <div class="ft-nl-sub">Get notified about new services near you &amp; platform updates</div>
            <div class="ft-apps">
              <div class="ft-app-b" @click="showToast('App coming soon! 🚀','info')"><i class="fab fa-google-play"></i><div><div class="ft-app-txt">Get it on</div><div class="ft-app-name">Google Play</div></div></div>
              <div class="ft-app-b" @click="showToast('iOS App coming soon! 🚀','info')"><i class="fab fa-apple"></i><div><div class="ft-app-txt">Download on the</div><div class="ft-app-name">App Store</div></div></div>
            </div>
          </div>
          <div class="ft-nl-form">
            <input class="ft-nl-inp" v-model="nlEmail" type="email" placeholder="your@email.com">
            <button class="ft-nl-btn" @click="subscribeNL"><i class="fas fa-paper-plane"></i> Subscribe</button>
          </div>
        </div>
        <div class="ft-gr">
          <div class="ft-brand">
            <div class="ft-logo-row">
              <svg viewBox="0 0 80 80" fill="none" width="40" height="40"><defs><radialGradient id="FG1" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#4d9fff"/><stop offset="100%" stop-color="#0a2a6e"/></radialGradient><radialGradient id="FG2" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#071c35"/><stop offset="100%" stop-color="#010812"/></radialGradient></defs><circle cx="40" cy="40" r="39" fill="url(#FG1)"/><circle cx="40" cy="40" r="34" fill="url(#FG2)"/><circle cx="40" cy="40" r="34" fill="none" stroke="#1e6fff" stroke-width="1" stroke-dasharray="4 3"/><line x1="40" y1="7" x2="40" y2="17" stroke="#4d9fff" stroke-width="2"/><polygon points="40,17 43,36.5 40,39.5 37,36.5" fill="#4d9fff"/><polygon points="40,63 43,43.5 40,40.5 37,43.5" fill="#1e5cbf"/><circle cx="40" cy="40" r="5" fill="url(#FG1)"/><circle cx="40" cy="40" r="2.5" fill="white" opacity=".95"/></svg>
              <div><div class="ft-brand-name">Local Service Finder</div><div class="ft-brand-sub">🇷🇼 Rwanda</div></div>
            </div>
            <p class="ft-desc">Your trusted platform for discovering local services across all 30 districts of Rwanda — healthcare, food, transport, education &amp; more.</p>
            <div class="ft-soc">
              <div class="soc-b" @click="showToast('WhatsApp: +250 739 573 063','info')"><i class="fab fa-whatsapp"></i></div>
              <div class="soc-b" @click="showToast('Instagram: @wolyn_ely','info')"><i class="fab fa-instagram"></i></div>
              <div class="soc-b" @click="showToast('Email: wolyb760@gmail.com','info')"><i class="fas fa-envelope"></i></div>
              <div class="soc-b" @click="showToast('Threads: @wolyn_ely','info')"><i class="fas fa-at"></i></div>
            </div>
          </div>
          <div><div class="ft-col-tit">Services</div><div class="ft-links">
            <div class="ft-lnk" @click="sCat('health')"><i class="fas fa-chevron-right"></i>Healthcare</div>
            <div class="ft-lnk" @click="sCat('education')"><i class="fas fa-chevron-right"></i>Education</div>
            <div class="ft-lnk" @click="sCat('food')"><i class="fas fa-chevron-right"></i>Food &amp; Dining</div>
            <div class="ft-lnk" @click="sCat('finance')"><i class="fas fa-chevron-right"></i>Finance</div>
            <div class="ft-lnk" @click="sCat('transport')"><i class="fas fa-chevron-right"></i>Transport</div>
            <div class="ft-lnk" @click="sCat('sports')"><i class="fas fa-chevron-right"></i>Sports &amp; Fitness</div>
          </div></div>
          <div><div class="ft-col-tit">Districts</div><div class="ft-links">
            <div class="ft-lnk" @click="openDist('Nyarugenge')"><i class="fas fa-map-pin"></i>Nyarugenge</div>
            <div class="ft-lnk" @click="openDist('Gasabo')"><i class="fas fa-map-pin"></i>Gasabo</div>
            <div class="ft-lnk" @click="openDist('Kicukiro')"><i class="fas fa-map-pin"></i>Kicukiro</div>
            <div class="ft-lnk" @click="openDist('Musanze')"><i class="fas fa-map-pin"></i>Musanze</div>
            <div class="ft-lnk" @click="openDist('Rubavu')"><i class="fas fa-map-pin"></i>Rubavu</div>
            <div class="ft-lnk" @click="goSec('districts')"><i class="fas fa-plus"></i>All 30 Districts →</div>
          </div></div>
          <div><div class="ft-col-tit">Company</div><div class="ft-links">
            <div class="ft-lnk" @click="goSec('home')"><i class="fas fa-chevron-right"></i>Home</div>
            <div class="ft-lnk" @click="goSec('feedback')"><i class="fas fa-chevron-right"></i>Feedback</div>
            <div class="ft-lnk" @click="goSec('contact')"><i class="fas fa-chevron-right"></i>Contact Us</div>
            <div class="ft-lnk" @click="showModal('authM')"><i class="fas fa-chevron-right"></i>Sign In / Register</div>
            <a class="ft-lnk" href="admin.html" target="_blank"><i class="fas fa-shield-alt"></i>Admin Panel</a>
          </div></div>
        </div>
        <div class="ft-stats">
          <div class="fts"><div class="fts-v">150K+</div><div class="fts-l">Services</div></div>
          <div class="fts"><div class="fts-v">30</div><div class="fts-l">Districts</div></div>
          <div class="fts"><div class="fts-v">50K+</div><div class="fts-l">Users</div></div>
          <div class="fts"><div class="fts-v">4.8★</div><div class="fts-l">Rating</div></div>
          <div class="fts"><div class="fts-v">2M+</div><div class="fts-l">Searches/mo</div></div>
        </div>
        <div class="ft-bot">
          <div class="ft-copy">© 2025 Local Service Finder Rwanda. All rights reserved. Made with ❤️ for Rwanda.</div>
          <div class="ft-bdgs"><div class="ft-bdg">🇷🇼 Made in Rwanda</div><div class="ft-bdg">🔒 Secure</div><div class="ft-bdg">⚡ Fast</div></div>
        </div>
      </footer>
    </main>
  </div>

  <!-- ════ MODALS ════ -->

  <!-- SERVICE DETAIL -->
  <div class="modal-bg" :class="{on:modal==='svcM'}" @click.self="closeModal">
    <div class="mbox" style="max-width:620px;padding:0;">
      <div class="mbox-tp"><img :src="svc.img" class="svc-hero" alt=""></div>
      <div class="mbody">
        <div class="svc-top">
          <div class="svc-cbdg">{{ svc.catI }} {{ svc.catN }}</div>
          <div style="display:flex;gap:6px;">
            <button class="mx" :class="{on:db.favs.includes(svc.id)}" @click="togFav"><i class="fas fa-heart" :style="{color:db.favs.includes(svc.id)?'var(--red)':'var(--tx2)'}"></i></button>
            <button class="mx" @click="closeModal"><i class="fas fa-times"></i></button>
          </div>
        </div>
        <div class="svc-tit">{{ svc.name }}</div>
        <div class="svc-meta-row" v-if="svc.id">
          <div class="svc-mi"><span class="svc-strs">{{ '★'.repeat(Math.round(svc.rating))+'☆'.repeat(5-Math.round(svc.rating)) }}</span> {{ svc.rating }}/5</div>
          <div class="svc-mi"><i class="fas fa-comment"></i>{{ ((svc.reviews||0)+(svc.cmts||[]).length).toLocaleString() }} reviews</div>
          <div class="svc-mi"><i class="fas fa-map-marker-alt"></i>{{ svc.addr||svc.dist }}</div>
          <div class="svc-mi"><i class="fas fa-clock"></i>{{ (svc.hours||'').split(' ')[0] }}</div>
          <div class="svc-mi"><i class="fas fa-tag"></i>{{ svc.price }}</div>
        </div>
        <p class="svc-desc">{{ svc.desc }}</p>
        <div class="svc-ig" v-if="svc.id">
          <div class="svc-it"><label>District</label><span>{{ svc.dist }}</span></div>
          <div class="svc-it"><label>Province</label><span>{{ svc.prov }}</span></div>
          <div class="svc-it"><label>Hours</label><span>{{ svc.hours }}</span></div>
          <div class="svc-it"><label>Price Range</label><span>{{ svc.price }}</span></div>
          <div class="svc-it"><label>Phone</label><span>{{ svc.phone }}</span></div>
          <div class="svc-it"><label>Address</label><span>{{ svc.addr||svc.dist }}</span></div>
          <div class="svc-it"><label>Category</label><span>{{ svc.catI }} {{ svc.catN }}</span></div>
          <div class="svc-it"><label>Status</label><span :style="{color:svc.status==='open'?'var(--grn)':svc.status==='closed'?'var(--red)':'var(--a2)'}">{{ (svc.status||'open').toUpperCase() }}</span></div>
        </div>
        <div class="svc-map" v-if="svc.lat">
          <iframe :src="`https://www.openstreetmap.org/export/embed.html?bbox=${svc.lng-.015},${svc.lat-.013},${svc.lng+.015},${svc.lat+.013}&layer=mapnik&marker=${svc.lat},${svc.lng}`" style="width:100%;height:195px;border:none;" loading="lazy"></iframe>
        </div>
        <div class="svc-acts">
          <button class="svc-ab pr" @click="openDir"><i class="fas fa-directions"></i>Directions</button>
          <button class="svc-ab se" @click="shareVia"><i class="fas fa-share-alt"></i>Share</button>
          <button class="svc-ab gr" @click="showToast('📞 Calling '+svc.phone,'info')"><i class="fas fa-phone"></i>Call</button>
        </div>
        <div class="svc-qr">
          <div class="svc-qr-box" style="width:82px;height:82px;background:#fff;border-radius:8px;padding:4px;font-size:9px;color:#aaa;display:flex;align-items:center;justify-content:center;">QR</div>
          <div>
            <div class="svc-qr-tit">📱 Share via QR Code</div>
            <div class="svc-qr-sub">Scan to open location &amp; contact. Share with friends or download.</div>
            <div class="svc-qr-btns">
              <button class="svc-qr-btn" @click="copyLink"><i class="fas fa-link"></i>Copy Link</button>
              <button class="svc-qr-btn" @click="shareVia"><i class="fas fa-share"></i>Share</button>
              <button class="svc-qr-btn" @click="shareWhatsApp"><i class="fab fa-whatsapp" style="color:#25d366"></i>WhatsApp</button>
            </div>
          </div>
        </div>
        <div class="svc-sec-tit">Ratings &amp; Reviews</div>
        <div class="svc-rb" v-if="svc.id">
          <div class="svc-rb-score">
            <div class="svc-rb-big">{{ svc.rating }}</div>
            <div class="svc-rb-strs">{{ '★'.repeat(Math.round(svc.rating||0)) }}</div>
            <div class="svc-rb-cnt">{{ ((svc.reviews||0)+(svc.cmts||[]).length).toLocaleString() }} reviews</div>
          </div>
          <div class="svc-rb-bars">
            <div class="svc-rbar" v-for="n in [5,4,3,2,1]" :key="n">
              <div class="svc-rbar-l">{{ n }}★</div>
              <div class="svc-rbar-tr"><div class="svc-rbar-f" :style="{width:ratingPct(n)+'%'}"></div></div>
              <div class="svc-rbar-c">{{ ratingCnt(n) }}</div>
            </div>
          </div>
        </div>
        <div>
          <div class="cmt" v-for="c in (svc.cmts||[]).slice(0,6)" :key="c.name+c.date">
            <div class="cmt-av">{{ c.name.slice(0,2).toUpperCase() }}</div>
            <div>
              <div><span class="cmt-name">{{ c.name }}</span><span class="cmt-verif" v-if="c.verified">✓ Verified</span><span class="cmt-strs">{{ '★'.repeat(c.stars) }}</span><span class="cmt-date">{{ c.date }}</span></div>
              <div class="cmt-txt">{{ c.text }}</div>
            </div>
          </div>
        </div>
        <textarea class="rev-ta" v-model="revTxt" rows="3" placeholder="Share your experience..."></textarea>
        <div class="rev-foot">
          <div class="stp">
            <i class="fas fa-star" v-for="n in [1,2,3,4,5]" :key="n" :class="{on:revStars>=n}" :style="{color:revStars>=n?'var(--a)':'var(--tx3)'}" @click="revStars=n"></i>
          </div>
          <button class="rev-sub" @click="postRev">Post Review</button>
        </div>
      </div>
    </div>
  </div>

  <!-- AUTH MODAL -->
  <div class="modal-bg" :class="{on:modal==='authM'}" @click.self="closeModal">
    <div class="mbox auth-wrap" style="max-width:420px;">
      <div class="mbox-tp">
        <div class="mhd">
          <div>
            <div class="auth-logo-row">
              <svg width="22" height="22" viewBox="0 0 80 80" fill="none"><defs><radialGradient id="ALG" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#4d9fff"/><stop offset="100%" stop-color="#0a2a6e"/></radialGradient></defs><circle cx="40" cy="40" r="39" fill="url(#ALG)"/><circle cx="40" cy="40" r="34" fill="#010812"/><polygon points="40,17 43,36.5 40,39.5 37,36.5" fill="#4d9fff"/><polygon points="40,63 43,43.5 40,40.5 37,43.5" fill="#1e5cbf"/><circle cx="40" cy="40" r="5" fill="url(#ALG)"/><circle cx="40" cy="40" r="2.5" fill="white" opacity=".95"/></svg>
              <span class="auth-brand-nm">Local Service Finder</span>
            </div>
            <div class="mtit">{{ authTab==='si' ? 'Welcome back' : 'Create Account' }}</div>
            <div class="msub">{{ authTab==='si' ? 'Sign in to your account' : 'Join thousands of Rwandans' }}</div>
          </div>
          <button class="mx" @click="closeModal"><i class="fas fa-times"></i></button>
        </div>
      </div>
      <div class="auth-tabrow">
        <button class="atab" :class="{on:authTab==='si'}" @click="authTab='si'">Sign In</button>
        <button class="atab" :class="{on:authTab==='reg'}" @click="authTab='reg'">Create Account</button>
      </div>
      <div class="mbody">
        <!-- Sign In -->
        <div v-if="authTab==='si' && !authSuccess">
          <button class="g-btn" @click="doGoogle">
            <svg viewBox="0 0 24 24" style="width:18px;height:18px;"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Continue with Google
          </button>
          <div class="gdiv">or sign in with email</div>
          <div class="fg"><label class="flbl">Email Address</label><input class="finp" v-model="siEmail" type="email" placeholder="your@email.com"></div>
          <div class="fg"><label class="flbl">Password</label>
            <div class="pw-wrap"><input class="finp" v-model="siPw" :type="siPwShow?'text':'password'" placeholder="Enter your password" style="padding-right:36px;"><button class="pw-eye" @click="siPwShow=!siPwShow"><i :class="siPwShow?'fas fa-eye-slash':'fas fa-eye'"></i></button></div>
          </div>
          <button class="fbtn" style="margin-bottom:8px;" @click="doSI">Sign In</button>
          <div class="auth-fgt"><a @click="showToast('Password reset email sent!','success')" style="cursor:pointer;">Forgot your password?</a></div>
        </div>
        <!-- Register -->
        <div v-if="authTab==='reg' && !authSuccess">
          <button class="g-btn" @click="doGoogle">
            <svg viewBox="0 0 24 24" style="width:18px;height:18px;"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Sign up with Google
          </button>
          <div class="gdiv">or create account</div>
          <div class="frow">
            <div class="fg"><label class="flbl">First Name *</label><input class="finp" v-model="rFN" placeholder="Jean"></div>
            <div class="fg"><label class="flbl">Last Name *</label><input class="finp" v-model="rLN" placeholder="Niyonzima"></div>
          </div>
          <div class="fg"><label class="flbl">Email Address *</label><input class="finp" v-model="rEm" type="email" placeholder="your@email.com"></div>
          <div class="fg"><label class="flbl">Phone Number</label><input class="finp" v-model="rPh" placeholder="+250 788 000 000"></div>
          <div class="fg"><label class="flbl">District</label>
            <select class="finp" v-model="rDist">
              <option value="">Select district...</option>
              <option v-for="d in ['Nyarugenge','Gasabo','Kicukiro','Musanze','Rubavu','Huye','Nyagatare','Rwamagana','Rusizi','Muhanga']" :key="d">{{ d }}</option>
            </select>
          </div>
          <div class="fg"><label class="flbl">Password *</label>
            <div class="pw-wrap"><input class="finp" v-model="rPw" :type="rPwShow?'text':'password'" placeholder="At least 8 characters" style="padding-right:36px;"><button class="pw-eye" @click="rPwShow=!rPwShow"><i :class="rPwShow?'fas fa-eye-slash':'fas fa-eye'"></i></button></div>
          </div>
          <div class="fg"><label class="flbl">Confirm Password *</label>
            <div class="pw-wrap"><input class="finp" v-model="rPw2" :type="rPw2Show?'text':'password'" placeholder="Repeat password" style="padding-right:36px;"><button class="pw-eye" @click="rPw2Show=!rPw2Show"><i :class="rPw2Show?'fas fa-eye-slash':'fas fa-eye'"></i></button></div>
          </div>
          <div style="display:flex;gap:8px;align-items:flex-start;margin-bottom:13px;">
            <input type="checkbox" v-model="rTerms" style="width:14px;height:14px;accent-color:var(--a);margin-top:2px;flex-shrink:0;">
            <label style="font-size:11.5px;color:var(--tx2);line-height:1.5;">I agree to the <a style="color:var(--a2);">Terms of Service</a> and <a style="color:var(--a2);">Privacy Policy</a></label>
          </div>
          <button class="fbtn" @click="doReg">Create Account</button>
        </div>
        <!-- Success -->
        <div v-if="authSuccess" class="auth-suc">
          <div class="big">🎉</div>
          <h3>Welcome, {{ db.cu ? db.cu.fn : '' }}!</h3>
          <p>You are now signed in.</p>
          <button class="auth-suc-btn" @click="closeModal">Start Exploring →</button>
        </div>
      </div>
      <div class="auth-ftr" v-if="authTab==='si' && !authSuccess"><span>New here? <a @click="authTab='reg'" style="cursor:pointer;color:var(--a2);font-weight:700;">Create a free account</a></span></div>
    </div>
  </div>

  <!-- PROFILE MODAL -->
  <div class="modal-bg" :class="{on:modal==='profileM'}" @click.self="closeModal">
    <div class="mbox profile-wrap" style="max-width:460px;">
      <div class="mbox-tp" style="position:relative;">
        <div class="profile-banner"></div>
        <div class="profile-ava-big" :style="{background:db.cu&&db.cu.color?db.cu.color:'var(--agb)'}">{{ db.cu ? (db.cu.fn[0]||'')+(db.cu.ln[0]||'') : '?' }}</div>
        <button class="mx" @click="closeModal" style="position:absolute;top:12px;right:13px;"><i class="fas fa-times"></i></button>
      </div>
      <div class="profile-body" v-if="db.cu">
        <div class="profile-name">{{ db.cu.fn }} {{ db.cu.ln }}</div>
        <div class="profile-email">{{ db.cu.email }}</div>
        <div class="profile-stats">
          <div class="pst"><div class="pst-v">{{ db.favs.length }}</div><div class="pst-l">Favorites</div></div>
          <div class="pst"><div class="pst-v">{{ db.myRevs }}</div><div class="pst-l">Reviews</div></div>
          <div class="pst"><div class="pst-v">{{ db.myFbs }}</div><div class="pst-l">Feedbacks</div></div>
        </div>
        <div class="profile-info">
          <div class="pi-item"><span class="pi-lbl">Phone</span><span class="pi-val">{{ db.cu.ph||'—' }}</span></div>
          <div class="pi-item"><span class="pi-lbl">District</span><span class="pi-val">{{ db.cu.dist||'—' }}</span></div>
          <div class="pi-item"><span class="pi-lbl">Member Since</span><span class="pi-val">{{ db.cu.joined||'—' }}</span></div>
          <div class="pi-item"><span class="pi-lbl">Account Type</span><span class="pi-val">{{ db.cu.google?'Google':'Email' }}</span></div>
        </div>
        <div v-if="editingProfile" style="margin-bottom:14px;">
          <div class="frow"><div class="fg"><label class="flbl">First Name</label><input class="finp" v-model="epFN"></div><div class="fg"><label class="flbl">Last Name</label><input class="finp" v-model="epLN"></div></div>
          <div class="fg"><label class="flbl">Phone</label><input class="finp" v-model="epPh"></div>
          <div class="fg"><label class="flbl">District</label>
            <select class="finp" v-model="epDist">
              <option value="">Select...</option>
              <option v-for="d in ['Nyarugenge','Gasabo','Kicukiro','Musanze','Rubavu','Huye','Nyagatare','Rwamagana','Rusizi','Muhanga']" :key="d">{{ d }}</option>
            </select>
          </div>
          <div style="display:flex;gap:7px;">
            <button class="pb pr" @click="saveProfile">Save Changes</button>
            <button class="pb se" @click="editingProfile=false">Cancel</button>
          </div>
        </div>
        <div class="profile-btns" v-else>
          <button class="pb pr" @click="startEditProfile"><i class="fas fa-edit"></i> Edit Profile</button>
          <button class="pb se" @click="closeModal">Close</button>
          <button class="pb da" @click="doLogout"><i class="fas fa-sign-out-alt"></i> Logout</button>
        </div>
      </div>
    </div>
  </div>

  <!-- DISTRICT MODAL -->
  <div class="modal-bg" :class="{on:modal==='distM'}" @click.self="closeModal">
    <div class="mbox" style="max-width:700px;padding:0;">
      <div class="dm-hero" v-if="distDetail">
        <img :src="distDetail.img" alt=""><div class="dm-ov"></div>
        <button class="dm-close mx" @click="closeModal"><i class="fas fa-times"></i></button>
        <div class="dm-bh"><div><div class="dm-tit">{{ distDetail.name }}</div><div class="dm-info">{{ distDetail.province }} · {{ distDetail.services }} services · ⭐ {{ distDetail.rating }}</div></div></div>
      </div>
      <div class="dm-body" v-if="distDetail">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-bottom:14px;">
          <div class="dm-stat"><div class="dms-l">Services</div><div class="dms-v">{{ distDetail.services }}</div></div>
          <div class="dm-stat"><div class="dms-l">Rating</div><div class="dms-v">⭐ {{ distDetail.rating }}</div></div>
          <div class="dm-stat"><div class="dms-l">Province</div><div class="dms-v">{{ distDetail.province }}</div></div>
          <div class="dm-stat"><div class="dms-l">Coordinates</div><div class="dms-v">{{ distDetail.lat.toFixed(3) }}, {{ distDetail.lng.toFixed(3) }}</div></div>
        </div>
        <div style="border-radius:12px;overflow:hidden;height:185px;border:1px solid var(--b);margin-bottom:13px;">
          <iframe :src="`https://www.openstreetmap.org/export/embed.html?bbox=${distDetail.lng-.08},${distDetail.lat-.07},${distDetail.lng+.08},${distDetail.lat+.07}&layer=mapnik&marker=${distDetail.lat},${distDetail.lng}`" style="width:100%;height:185px;border:none;" loading="lazy"></iframe>
        </div>
        <div style="font-family:var(--fm);font-size:8.5px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:var(--tx3);margin-bottom:11px;">TOP SERVICES</div>
        <div class="sgr" style="grid-template-columns:repeat(auto-fill,minmax(188px,1fr));">
          <div class="sc rv vis" v-for="(s,i) in distTopSvcs" :key="s.id" @click="openSvc(s.id)">
            <div class="sc-iw"><img class="sc-img" :src="s.img" loading="lazy"><div class="sc-bdg" :class="statusClass(s.status)">{{ statusLabel(s.status) }}</div></div>
            <div class="sc-body"><div class="sc-cat">{{ s.catI }} {{ s.catN }}</div><div class="sc-name">{{ s.name }}</div><div class="sc-loc"><i class="fas fa-map-marker-alt"></i>{{ s.addr||s.dist }}</div></div>
            <div class="sc-act">VIEW →</div>
          </div>
        </div>
        <button style="width:100%;margin-top:11px;padding:10px;border-radius:15px;border:1.5px solid rgba(30,111,255,.27);background:rgba(30,111,255,.06);color:var(--a2);font-family:var(--fm);font-size:9.5px;font-weight:800;cursor:pointer;"
          @click="closeModal(); runSrch('','', SVCS.filter(s=>s.dist===distDetail.name))">SEE ALL SERVICES IN THIS DISTRICT →</button>
      </div>
    </div>
  </div>

  <!-- SEARCH OVERLAY -->
  <div class="so" :class="{on:soOpen}">
    <div class="so-top">
      <div class="so-si"><i class="fas fa-search"></i><input v-model="soQuery" :placeholder="'Refine your search...'" @input="refS" @keydown.escape="closeS"></div>
      <button class="so-cl" @click="closeS"><i class="fas fa-times"></i>Close</button>
    </div>
    <div class="so-body">
      <div class="so-tit">Results for <em>{{ soDisplayQ }}</em></div>
      <div class="so-cnt">{{ soFilteredList.length.toLocaleString() }} results found</div>
      <div class="so-fs">
        <span class="sof" :class="{on:soFilter==='all'}" @click="soFilter='all'">⭐ All ({{ soResults.length.toLocaleString() }})</span>
        <span class="sof" v-for="[id,n] in soTopCats" :key="id" :class="{on:soFilter===id}" @click="soFilter=id">{{ getCat(id)? getCat(id).icon+' '+getCat(id).name+' ('+n+')' : id }}</span>
      </div>
      <div class="sgr" v-if="soFilteredList.length">
        <div class="sc rv vis" v-for="(s,i) in soFilteredList.slice(0,36)" :key="s.id" @click="openSvc(s.id)">
          <div class="sc-iw"><img class="sc-img" :src="s.img" loading="lazy"><div class="sc-bdg" :class="statusClass(s.status)">{{ statusLabel(s.status) }}</div><div class="sc-fav" :class="{on:db.favs.includes(s.id)}" @click.stop="togFavCard(s.id,$event)"><i class="fas fa-heart"></i></div></div>
          <div class="sc-body"><div class="sc-cat">{{ s.catI }} {{ s.catN }}</div><div class="sc-name">{{ s.name }}</div><div class="sc-loc"><i class="fas fa-map-marker-alt"></i>{{ s.addr||s.dist }}</div><div class="sc-desc">{{ s.desc }}</div><div class="sc-meta"><span><span class="sc-stars">{{ '★'.repeat(Math.round(s.rating)) }}</span><span class="sc-rev"> {{ s.rating }} ({{ s.reviews.toLocaleString() }})</span></span><span class="sc-price">{{ s.price }}</span></div></div>
          <div class="sc-act">VIEW DETAILS &amp; LOCATION →</div>
        </div>
      </div>
      <div v-else class="so-none"><div class="ico">🔍</div><h3>No results found</h3><p>Try different keywords or browse categories.</p></div>
    </div>
  </div>

  <!-- VERIFY MODAL -->
  <div class="modal-bg" :class="{on:modal==='verifyM'}" @click.self="closeModal">
    <div class="mbox" style="max-width:400px;">
      <div class="mbody" style="text-align:center;padding:18px 0;">
        <div style="font-size:48px;margin-bottom:12px;">📧</div>
        <div class="verify-title">Verify Your Email</div>
        <div class="verify-sub">We sent a 6-digit verification code to<br><strong>{{ verifyEmail }}</strong></div>
        <div class="code-inputs">
          <input class="code-in" v-for="i in 6" :key="i" :ref="el => { if(el) codeInputs[i-1]=el }" maxlength="1" v-model="codeDigits[i-1]" @input="onCodeIn(i-1)" @keydown="e=>onCodeKey(e,i-1)" type="text" inputmode="numeric">
        </div>
        <button class="verify-check-btn" @click="checkVerifyCode"><i class="fas fa-check-circle"></i> Verify Email</button>
        <div class="verify-resend">
          Didn't receive it?
          <span class="verify-timer" v-if="verifyTimerActive">{{ verifyTimerText }}</span>
          <a v-else @click="resendCode" style="color:var(--a2);cursor:pointer;">Resend</a>
        </div>
        <div style="margin-top:10px;"><a style="font-size:11px;color:var(--tx3);cursor:pointer;" @click="closeModal">← Back</a></div>
      </div>
    </div>
  </div>

  <!-- GOOGLE AUTH MODAL -->
  <div class="google-modal-bg" :class="{on:googleModalOpen}">
    <div class="google-modal">
      <svg class="gm-logo" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
      <div class="gm-title">Sign in with Google</div>
      <div class="gm-sub">Choose an account to continue to <strong>Local Service Finder</strong></div>
      <hr class="gm-divider">
      <div>
        <div class="gm-account" @click="selectGoogleAccount('Grace','Mukamana','grace.mukamana@gmail.com','#4285F4')">
          <div class="gm-ava" style="background:#4285F4">G</div>
          <div><div class="gm-aname">Grace Mukamana</div><div class="gm-aemail">grace.mukamana@gmail.com</div></div>
          <i class="fas fa-chevron-right" style="margin-left:auto;color:#5f6368;font-size:10px;"></i>
        </div>
        <div class="gm-account" @click="selectGoogleAccount('Jean','Niyonzima','jean.niyonzima@gmail.com','#34A853')">
          <div class="gm-ava" style="background:#34A853">J</div>
          <div><div class="gm-aname">Jean Niyonzima</div><div class="gm-aemail">jean.niyonzima@gmail.com</div></div>
          <i class="fas fa-chevron-right" style="margin-left:auto;color:#5f6368;font-size:10px;"></i>
        </div>
      </div>
      <div class="gm-add" @click="googleModalOpen=false"><div class="gm-add-ico"><i class="fas fa-plus"></i></div><div class="gm-add-txt">Use another account</div></div>
      <hr class="gm-divider">
      <div class="gm-privacy">Google will share your name, email and profile with Local Service Finder.</div>
      <div class="gm-close-row"><button class="gm-close-btn" @click="googleModalOpen=false">Cancel</button></div>
    </div>
  </div>

  <!-- TOAST -->
  <div class="toast" :class="[{on:toastVisible}, toastType]">
    <i :class="{'fas fa-check-circle':toastType==='success','fas fa-times-circle':toastType==='error','fas fa-info-circle':toastType==='info'}"></i>
    <span>{{ toastMsg }}</span>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'

// ═══ STORAGE HELPERS ═══
const K = {u:'lsf_users',m:'lsf_msgs',f:'lsf_feedbacks',n:'lsf_notifs',svcs:'lsf_admin_svcs'}
const ls = {
  get(k){try{return JSON.parse(localStorage.getItem(k)||'[]')}catch{return[]}},
  set(k,v){localStorage.setItem(k,JSON.stringify(v))},
  getObj(k,def={}){try{return JSON.parse(localStorage.getItem(k)||JSON.stringify(def))}catch{return def}},
}

// ═══ GPS DATA ═══
const GPS = {
  'King Faisal Hospital':{lat:-1.9431,lng:30.0630,addr:'KG 544 St, Kigali'},
  'Kigali Medical Center':{lat:-1.9488,lng:30.0610,addr:'KN 4 Ave, Kigali'},
  'Repub Lounge':{lat:-1.9493,lng:30.0617,addr:'KG 9 Ave, Kimihurura'},
  'Heaven Restaurant':{lat:-1.9472,lng:30.0626,addr:'KG 7 Ave, Kigali'},
  'Bank of Kigali':{lat:-1.9486,lng:30.0619,addr:'KN 6 Ave, CBD Kigali'},
  'Kigali Serena Hotel':{lat:-1.9497,lng:30.0617,addr:'KN 3 Ave, Kigali'},
  'Amahoro Stadium':{lat:-1.9340,lng:30.0930,addr:'Remera, Gasabo'},
  'Gold Gym Kigali':{lat:-1.9455,lng:30.0688,addr:'Kacyiru, Gasabo'},
  'Gorilla Trek Rwanda':{lat:-1.4800,lng:29.6250,addr:'Musanze, Northern'},
}
function gpsFor(n,dist){
  if(GPS[n])return GPS[n]
  const d=DISTS.find(x=>x.name===dist)
  return d?{lat:d.lat+(Math.random()-.5)*.025,lng:d.lng+(Math.random()-.5)*.025,addr:dist+', Rwanda'}
          :{lat:-1.9441,lng:30.0619,addr:'Rwanda'}
}

// ═══ CATEGORIES ═══
const CATS = [
  {id:'health',name:'Healthcare',icon:'🏥',color:'#ef4444',count:'12,450+'},
  {id:'education',name:'Education',icon:'🎓',color:'#3b82f6',count:'8,920+'},
  {id:'food',name:'Food & Dining',icon:'🍽️',color:'#f59e0b',count:'15,630+'},
  {id:'finance',name:'Finance',icon:'🏦',color:'#10b981',count:'6,780+'},
  {id:'transport',name:'Transport',icon:'🚗',color:'#8b5cf6',count:'9,340+'},
  {id:'beauty',name:'Beauty & Spa',icon:'💆',color:'#ec4899',count:'11,200+'},
  {id:'technology',name:'Technology',icon:'💻',color:'#06b6d4',count:'7,450+'},
  {id:'shopping',name:'Shopping',icon:'🛍️',color:'#f97316',count:'13,800+'},
  {id:'government',name:'Government',icon:'🏛️',color:'#64748b',count:'3,200+'},
  {id:'legal',name:'Legal',icon:'⚖️',color:'#a855f7',count:'2,900+'},
  {id:'construction',name:'Construction',icon:'🔨',color:'#84cc16',count:'8,100+'},
  {id:'entertainment',name:'Entertainment',icon:'🎭',color:'#e879f9',count:'5,600+'},
  {id:'sports',name:'Sports & Fitness',icon:'⚽',color:'#22c55e',count:'4,800+'},
  {id:'agriculture',name:'Agriculture',icon:'🌾',color:'#16a34a',count:'9,800+'},
  {id:'hospitality',name:'Hotels & Stay',icon:'🏨',color:'#0ea5e9',count:'3,450+'},
  {id:'religious',name:'Churches',icon:'⛪',color:'#f472b6',count:'2,100+'},
  {id:'ngo',name:'NGO & Aid',icon:'🤝',color:'#34d399',count:'2,340+'},
  {id:'automotive',name:'Automotive',icon:'🔧',color:'#94a3b8',count:'5,670+'},
  {id:'realEstate',name:'Real Estate',icon:'🏠',color:'#fbbf24',count:'4,120+'},
  {id:'events',name:'Events',icon:'🎪',color:'#c084fc',count:'3,780+'},
  {id:'pharmacy',name:'Pharmacy',icon:'💊',color:'#fb7185',count:'4,780+'},
  {id:'tour',name:'Tourism',icon:'🗺️',color:'#fde68a',count:'3,120+'},
  {id:'mosque',name:'Mosques',icon:'🕌',color:'#6ee7b7',count:'890+'},
  {id:'cleaning',name:'Cleaning',icon:'🧹',color:'#a3e635',count:'3,450+'},
  {id:'veterinary',name:'Veterinary',icon:'🐾',color:'#4ade80',count:'1,340+'},
  {id:'printing',name:'Printing',icon:'🖨️',color:'#c4b5fd',count:'2,890+'},
  {id:'media',name:'Media',icon:'📺',color:'#fb923c',count:'1,890+'},
  {id:'telecom',name:'Telecom',icon:'📱',color:'#38bdf8',count:'1,230+'},
  {id:'security',name:'Security',icon:'🔒',color:'#f87171',count:'2,100+'},
  {id:'energy',name:'Energy',icon:'⚡',color:'#facc15',count:'760+'},
]

const DISTS = [
  {name:'Nyarugenge',province:'Kigali City',icon:'🏙️',services:'8,420+',img:'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=700&q=75',rating:4.8,lat:-1.9491,lng:30.0588},
  {name:'Gasabo',province:'Kigali City',icon:'🌿',services:'9,623+',img:'https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=700&q=75',rating:4.9,lat:-1.9102,lng:30.1218},
  {name:'Kicukiro',province:'Kigali City',icon:'🌆',services:'7,890+',img:'https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=700&q=75',rating:4.7,lat:-1.9977,lng:30.1044},
  {name:'Musanze',province:'Northern',icon:'🏔️',services:'5,789+',img:'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=700&q=75',rating:4.8,lat:-1.4994,lng:29.6340},
  {name:'Rubavu',province:'Western',icon:'🌊',services:'6,234+',img:'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=700&q=75',rating:4.8,lat:-1.6878,lng:29.2571},
  {name:'Huye',province:'Southern',icon:'🎓',services:'5,478+',img:'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=700&q=75',rating:4.7,lat:-2.5944,lng:29.7388},
  {name:'Nyagatare',province:'Eastern',icon:'🌅',services:'5,260+',img:'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=700&q=75',rating:4.6,lat:-1.2948,lng:30.3281},
  {name:'Rwamagana',province:'Eastern',icon:'🏙️',services:'4,560+',img:'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=700&q=75',rating:4.6,lat:-1.9441,lng:30.4340},
  {name:'Rusizi',province:'Western',icon:'🦍',services:'4,780+',img:'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=700&q=75',rating:4.7,lat:-2.5946,lng:28.9019},
  {name:'Muhanga',province:'Southern',icon:'🏘️',services:'3,890+',img:'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=700&q=75',rating:4.6,lat:-2.0826,lng:29.7523},
  {name:'Bugesera',province:'Eastern',icon:'🦅',services:'4,120+',img:'https://images.unsplash.com/photo-1466276801515-8786adadd02f?w=700&q=75',rating:4.5,lat:-2.1590,lng:30.2195},
  {name:'Kayonza',province:'Eastern',icon:'🏞️',services:'3,680+',img:'https://images.unsplash.com/photo-1440342359743-84fcb8c21f21?w=700&q=75',rating:4.5,lat:-1.8802,lng:30.6501},
]

const IMGS = {
  health:['https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=70','https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=600&q=70','https://images.unsplash.com/photo-1585435557343-3b092031a831?w=600&q=70','https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&q=70','https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=70'],
  education:['https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=70','https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&q=70','https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=70'],
  food:['https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=70','https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=70','https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=70','https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=70'],
  finance:['https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=600&q=70','https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=70','https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&q=70'],
  transport:['https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&q=70','https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&q=70','https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&q=70'],
  beauty:['https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=70','https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=70','https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=70'],
  technology:['https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=70','https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=70','https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=70'],
  shopping:['https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&q=70','https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600&q=70','https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=70'],
  entertainment:['https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=70','https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&q=70','https://images.unsplash.com/photo-1501386761578-eaa54b8a9f0e?w=600&q=70'],
  sports:['https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&q=70','https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&q=70','https://images.unsplash.com/photo-1540479859555-17af45c78602?w=600&q=70'],
  hospitality:['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=70','https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=70','https://images.unsplash.com/photo-1455587734955-081b22074882?w=600&q=70'],
  agriculture:['https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=600&q=70','https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=600&q=70','https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=70'],
  pharmacy:['https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&q=70','https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=70','https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&q=70'],
  tour:['https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=70','https://images.unsplash.com/photo-1502791451862-7bd8c1df43a7?w=600&q=70','https://images.unsplash.com/photo-1533105079780-92b9be482077?w=600&q=70'],
  construction:['https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=70','https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?w=600&q=70','https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=70'],
  government:['https://images.unsplash.com/photo-1575505586569-646b2ca898fc?w=600&q=70','https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=600&q=70'],
  legal:['https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&q=70','https://images.unsplash.com/photo-1453945619913-79ec89a82c51?w=600&q=70'],
  religious:['https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=600&q=70','https://images.unsplash.com/photo-1438032005730-c779502df39b?w=600&q=70'],
  ngo:['https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=70','https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&q=70'],
  automotive:['https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=600&q=70','https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=70','https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=70'],
  realEstate:['https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=70','https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=70','https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=70'],
  events:['https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=70','https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=70'],
  cleaning:['https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=70','https://images.unsplash.com/photo-1527515637462-cff94aca55f3?w=600&q=70'],
  veterinary:['https://images.unsplash.com/photo-1548767797-d8c844163c4a?w=600&q=70','https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=70'],
  printing:['https://images.unsplash.com/photo-1562184552-997c461abbe6?w=600&q=70','https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?w=600&q=70'],
  media:['https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&q=70','https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=70'],
  telecom:['https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=600&q=70','https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&q=70'],
  security:['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=70','https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=600&q=70'],
  energy:['https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=70','https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&q=70'],
  mosque:['https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=600&q=70','https://images.unsplash.com/photo-1519817650390-64a93db51149?w=600&q=70'],
}
const FBI=['https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=70','https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?w=600&q=70','https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=70']
function sImg(cat,i,id){const a=IMGS[cat]||FBI;const key=id!=null?id:i;return a[key%a.length]}

const SVC_NAMES={
  health:['King Faisal Hospital','Kigali Medical Center','Kibagabaga Hospital','Muhima Hospital','City Blue Clinic','Rwanda Health Plus','Ndera Neuropsychiatric','Kacyiru Hospital'],
  education:['Lycée de Kigali','Green Hills Academy','FAWE Girls School','University of Rwanda','INES Ruhengeri','IPRC Kigali','Gashora Girls Academy'],
  food:['Repub Lounge','Heaven Restaurant','Meze Fresh','Fusion Kigali','The Hut Kigali','Sky Restaurant','Bourbon Coffee','Poivre Noir'],
  finance:['Equity Bank Rwanda','Bank of Kigali','I&M Bank','BPR Atlas Mara','COGEBANQUE','Access Bank Rwanda'],
  transport:['KBS Bus Company','Volcano Express','Kigali Cabs','SafeRide Rwanda','Ritco Rwanda','Horizon Express'],
  beauty:['Salon Elite','Bliss Beauty Spa','Gold Nails Studio','Facelift Salon','Glow Skin Center'],
  technology:['Andela Rwanda','MTN Business','Airtel Rwanda','Zipline Rwanda','Irembo Digital'],
  shopping:['Simba Supermarket','UTC Mall','Kigali City Tower','Kimironko Market','City Link Mall'],
  entertainment:['Kigali Arena','Inema Arts Center','Iris Night Club','Flames Night Club','Century Cinema'],
  sports:['Amahoro Stadium','Stade du Rwanda','Gold Gym Kigali','Body & Mind Fitness','Kigali Golf Club'],
  hospitality:['Kigali Serena Hotel','Radisson Blu Kigali','Marriott Kigali','Hotel des Mille Collines'],
  agriculture:['Musanze Farm Co-op','Nyagatare Cattle Ranch','Rubavu Coffee Hub','Rwanda Tea Board'],
  tour:['Gorilla Trek Rwanda','Volcanoes Safaris','Wilderness Safaris Rwanda','Rwanda Tourism Board'],
}
const STS=['open','open','open','open','closed','new','featured']
const PRC=['Free','500–2,000 RWF','2,000–10,000 RWF','10,000–50,000 RWF','50,000+ RWF']
const HRS=['Mon–Fri 8AM–6PM','Mon–Sat 8AM–8PM','Daily 7AM–10PM','24/7 Open']
const PHNS=['+250 788','+250 722','+250 733','+250 799']
const BASE_CMTS=[
  {name:'Jean K.',stars:5,text:'Excellent service! Highly recommended.',date:'2 days ago',verified:true},
  {name:'Alice M.',stars:4,text:'Very good quality, will come back.',date:'1 week ago',verified:true},
  {name:'Patrick N.',stars:5,text:'Best in the district!',date:'2 weeks ago',verified:false},
  {name:'Grace R.',stars:5,text:'Naronse serivisi nziza cyane!',date:'3 days ago',verified:true},
]

// Generate SVCS (limit to 300 for perf in Vue)
let SVCS=[], _id=1
CATS.forEach(cat=>{
  const names=SVC_NAMES[cat.id]||[cat.name+' Center']
  for(let i=0;i<10;i++){
    const nb=names[i%names.length]
    const sf=i>=names.length?' '+(Math.floor(i/names.length)+1):''
    const d=DISTS[i%DISTS.length]
    const loc=gpsFor(nb,d.name)
    const rating=parseFloat((3.5+Math.random()*1.5).toFixed(1))
    const reviews=Math.floor(Math.random()*600+20)
    SVCS.push({
      id:_id++,cat:cat.id,catN:cat.name,catI:cat.icon,catC:cat.color,
      name:nb+sf,dist:d.name,prov:d.province,rating,reviews,
      img:sImg(cat.id,i,_id-1),
      status:STS[Math.floor(Math.random()*STS.length)],
      desc:`${cat.name} in ${d.name}, ${d.province}. Trusted quality since 2019. Rated ${rating}/5 by ${reviews}+ satisfied customers.`,
      phone:PHNS[Math.floor(Math.random()*PHNS.length)]+' '+Math.floor(100+Math.random()*900)+' '+Math.floor(100+Math.random()*900),
      hours:HRS[Math.floor(Math.random()*HRS.length)],
      price:PRC[Math.floor(Math.random()*PRC.length)],
      tags:[cat.name.toLowerCase(),d.name.toLowerCase(),cat.id],
      cmts:[...BASE_CMTS.slice(0,2+Math.floor(Math.random()*2))].map(c=>({...c})),
      lat:loc.lat,lng:loc.lng,addr:loc.addr,
    })
  }
})

// Load admin services
function loadAdminSvcs(){
  const adminSvcs=ls.get(K.svcs)
  adminSvcs.forEach(s=>{if(!SVCS.find(x=>x.id===s.id))SVCS.unshift(s)})
}

// ═══ SEARCH INDEX ═══
let IDX=null
function buildIDX(){
  IDX={}
  SVCS.forEach(s=>{
    const tok=(s.name+' '+s.cat+' '+s.catN+' '+s.dist+' '+s.prov).toLowerCase().replace(/[^\w\s]/g,'').split(/\s+/)
    tok.forEach(t=>{if(t.length<2)return;if(!IDX[t])IDX[t]=[];if(IDX[t].length<300)IDX[t].push(s.id)})
  })
}
function srch(q,dist){
  if(!q||q==='All Services')return dist?SVCS.filter(s=>s.dist===dist):SVCS
  const ql=q.toLowerCase().trim()
  const tok=ql.split(/\s+/).filter(t=>t.length>1)
  const sc={}
  tok.forEach(t=>{
    if(IDX&&IDX[t])IDX[t].forEach(id=>{sc[id]=(sc[id]||0)+12})
    if(IDX){const ks=Object.keys(IDX);for(const k of ks){if(k.startsWith(t)&&k!==t)IDX[k].forEach(id=>{sc[id]=(sc[id]||0)+4})}}
  })
  SVCS.forEach(s=>{
    const txt=(s.name+' '+s.catN+' '+s.dist).toLowerCase()
    if(txt.includes(ql))sc[s.id]=(sc[s.id]||0)+24
    tok.forEach(t=>{if(txt.includes(t))sc[s.id]=(sc[s.id]||0)+5})
  })
  let r=Object.entries(sc).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]).map(([id])=>SVCS.find(s=>s.id==id)).filter(Boolean)
  if(dist)r=r.filter(s=>s.dist===dist)
  return r
}
function getAC(q,max=8){
  if(!q||q.length<2)return[]
  const ql=q.toLowerCase()
  const seen=new Set(),res=[]
  for(const c of CATS){if(c.name.toLowerCase().includes(ql)&&!seen.has('c'+c.id)){res.push({type:'category',icon:c.icon,name:c.name,sub:c.count+' services',catId:c.id});seen.add('c'+c.id);if(res.length>=max)break}}
  for(const d of DISTS){if(d.name.toLowerCase().includes(ql)&&!seen.has('d'+d.name)){res.push({type:'district',icon:'📍',name:d.name+', '+d.province,sub:d.services,distName:d.name});seen.add('d'+d.name);if(res.length>=max)break}}
  for(const s of SVCS){if(res.length>=max)break;if(s.name.toLowerCase().includes(ql)&&!seen.has('s'+s.id)){res.push({type:'service',img:s.img,name:s.name,sub:s.catN+' · '+s.addr,svcId:s.id});seen.add('s'+s.id)}}
  return res.slice(0,max)
}

// ═══ REACTIVE STATE ═══
const db = reactive({cu:null,favs:[],myRevs:0,myFbs:0})

// UI state
const sbOpen = ref(false)
const sbLocText = ref('Detecting...')
const activeLink = ref('home')
const modal = ref('')
const notifOpen = ref(false)
const googleModalOpen = ref(false)
const soOpen = ref(false)

// Search
const topQuery = ref('')
const topDist = ref('')
const heroQuery = ref('')
const heroDist = ref('')
const topACOpen = ref(false)
const heroACOpen = ref(false)
const topACItems = computed(()=>getAC(topQuery.value))
const heroACItems = computed(()=>getAC(heroQuery.value))

// Services list
const scat = ref('all')
const spg = ref(0)
const viewMode = ref('g')
const srvTabIds = computed(()=>['all',...CATS.slice(0,15).map(c=>c.id)])
const srvLabel = computed(()=>{
  const list=scat.value==='all'?SVCS:SVCS.filter(s=>s.cat===scat.value)
  return list.length.toLocaleString()+' services found'
})
const pagedServices = computed(()=>{
  const list=scat.value==='all'?SVCS:SVCS.filter(s=>s.cat===scat.value)
  return list.slice(0,(spg.value+1)*12)
})

// Category filter
const catFilter = ref('')
const filteredCats = computed(()=>CATS.filter(c=>!catFilter.value||c.name.toLowerCase().includes(catFilter.value.toLowerCase())||c.id.toLowerCase().includes(catFilter.value.toLowerCase())))

// Hero stats counters
const heroStat1 = ref('0')
const heroStat2 = ref('0')
const heroStat3 = ref('0')
const heroStat4 = ref('—')
const statServices = ref('0')
const statUsers = ref('0')
const statSearches = ref('0')

// Nearby
const nearbyMapHTML = ref('')
const nearbyList = ref([])

// Districts
const distDetail = ref(null)
const distTopSvcs = ref([])

// Service detail
const svc = ref({})
const revTxt = ref('')
const revStars = ref(5)

// Search overlay
const soResults = ref([])
const soFilter = ref('all')
const soQuery = ref('')
const soDisplayQ = ref('')
const soFilteredList = computed(()=>{
  const list=soFilter.value==='all'?soResults.value:soResults.value.filter(s=>s.cat===soFilter.value)
  return list
})
const soTopCats = computed(()=>{
  const cats={}
  soResults.value.forEach(s=>{cats[s.cat]=(cats[s.cat]||0)+1})
  return Object.entries(cats).sort((a,b)=>b[1]-a[1]).slice(0,8)
})

// Notifications
const defaultNotifs=[
  {ico:'🎉',txt:'Welcome to Local Service Finder Rwanda!',time:'Just now',unread:true,bg:'rgba(30,111,255,.14)'},
  {ico:'🗺️',txt:'New services added in Gasabo district',time:'2 min ago',unread:true,bg:'rgba(34,197,94,.14)'},
  {ico:'⭐',txt:"Check out this week's featured services",time:'5 min ago',unread:false,bg:'rgba(240,192,64,.14)'},
]
const notifs = ref([...defaultNotifs])
const hasUnread = computed(()=>notifs.value.some(n=>n.unread))

// Toast
const toastMsg = ref('')
const toastType = ref('info')
const toastVisible = ref(false)
let toastTimer = null

// Auth
const authTab = ref('si')
const authSuccess = ref(false)
const siEmail = ref('')
const siPw = ref('')
const siPwShow = ref(false)
const rFN = ref('')
const rLN = ref('')
const rEm = ref('')
const rPh = ref('')
const rDist = ref('')
const rPw = ref('')
const rPw2 = ref('')
const rPwShow = ref(false)
const rPw2Show = ref(false)
const rTerms = ref(false)

// Profile
const editingProfile = ref(false)
const epFN = ref('')
const epLN = ref('')
const epPh = ref('')
const epDist = ref('')

// Verify
const verifyEmail = ref('')
const codeDigits = ref(['','','','','',''])
const codeInputs = ref([])
const verifyTimerActive = ref(false)
const verifyTimerText = ref('Resend in 60s')
let verifyTimerInterval = null

// Feedback
const fbStar = ref(0)
const fbEmo = ref('')
const fbTags = ref([])
const fbMsg = ref('')
const fbProblem = ref('')
const fbImgPreviews = ref([])
const fbTagOptions = ['Search accuracy','Great listings','Easy to use','Map locations','Fast & responsive','Beautiful design','Needs improvements','Add more districts']
const feedbacks = ref(ls.get(K.f))
const fbBadgeCount = computed(()=>feedbacks.value.length)
const fbAvgScore = computed(()=>{
  const s=feedbacks.value.filter(f=>f.stars)
  return s.length ? (s.reduce((a,b)=>a+b.stars,0)/s.length).toFixed(1)+'★' : ''
})

// Contact
const cf = reactive({fn:'',ln:'',em:'',ph:'',sub:'',msg:''})
const cfStatus = ref('')
const cfStatusOk = ref(false)

// Newsletter
const nlEmail = ref('')

// All districts list for selects
const allDistricts = ['Nyarugenge','Gasabo','Kicukiro','Musanze','Burera','Gakenke','Gicumbi','Rulindo','Huye','Gisagara','Kamonyi','Muhanga','Nyamagabe','Nyanza','Nyaruguru','Ruhango','Nyagatare','Bugesera','Gatsibo','Kayonza','Kirehe','Ngoma','Rwamagana','Rubavu','Karongi','Ngororero','Nyabihu','Nyamasheke','Rusizi','Rutsiro']

// ═══ HELPERS ═══
function getCat(id){return CATS.find(x=>x.id===id)}
function statusClass(s){return {open:'bo',closed:'bc',new:'bn',featured:'bf'}[s]||'bo'}
function statusLabel(s){return {open:'● Open',closed:'● Closed',new:'✦ New',featured:'★ Featured'}[s]||'● Open'}
function ratingCnt(n){return(svc.value.cmts||[]).filter(c=>c.stars===n).length}
function ratingPct(n){const t=(svc.value.cmts||[]).length||1;return Math.round(ratingCnt(n)/t*100)}

// ═══ TOAST ═══
function showToast(msg,type='info'){
  toastMsg.value=msg; toastType.value=type; toastVisible.value=true
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>{toastVisible.value=false},3000)
}

// ═══ MODAL ═══
function showModal(id){modal.value=id; document.body.style.overflow='hidden'}
function closeModal(){modal.value=''; document.body.style.overflow=''; authSuccess.value=false; editingProfile.value=false}

// ═══ SIDEBAR ═══
function toggleSB(){sbOpen.value=!sbOpen.value}
function closeSB(){sbOpen.value=false}

// ═══ NAVIGATION ═══
function goSec(id){
  const el=document.getElementById('sec-'+id)||document.getElementById('mainW')
  if(el)el.scrollIntoView({behavior:'smooth',block:'start'})
  if(window.innerWidth<=900)closeSB()
}
function updateLinks(){
  const secs=['categories','services','nearby','districts','feedback','contact']
  let active='home'
  secs.forEach(id=>{const el=document.getElementById('sec-'+id);if(el&&window.scrollY>=el.offsetTop-120)active=id})
  activeLink.value=active
}

// ═══ SEARCH ═══
function showACTop(){if(topQuery.value.length>=2)topACOpen.value=true;else topACOpen.value=false}
function showACHero(){if(heroQuery.value.length>=2)heroACOpen.value=true;else heroACOpen.value=false}
function handleACClick(it){
  if(it.catId)sCat(it.catId)
  else if(it.distName)runSrch('',it.distName)
  else if(it.svcId)openSvc(it.svcId)
}
function doSearchTop(){topACOpen.value=false;runSrch(topQuery.value.trim(),topDist.value)}
function doHeroSearch(){heroACOpen.value=false;runSrch(heroQuery.value.trim(),heroDist.value)}
function qs(q){heroQuery.value=q;runSrch(q,'')}
function sCat(id){const c=CATS.find(x=>x.id===id);runSrch(c?c.name:'Services','')}
function runSrch(q,dist,ov){
  soDisplayQ.value='"'+(q||'All')+(dist?' in '+dist:'')+'"'
  soQuery.value=q
  soResults.value=ov||srch(q,dist)
  soFilter.value='all'
  soOpen.value=true
  document.body.style.overflow='hidden'
}
function refS(){soResults.value=soQuery.value?srch(soQuery.value,''):srch('','')}
function closeS(){soOpen.value=false;document.body.style.overflow=''}

// ═══ SERVICE DETAIL ═══
function openSvc(id){
  const s=SVCS.find(x=>x.id===id);if(!s)return
  svc.value={...s}
  revTxt.value=''; revStars.value=5
  showModal('svcM')
}
function togFav(){
  if(!db.cu){showToast('Sign in to save favorites','error');return}
  const id=svc.value.id
  const fav=db.favs.includes(id)
  if(fav){db.favs=db.favs.filter(x=>x!==id)}else{db.favs.push(id)}
  localStorage.setItem('lsf_favs_'+db.cu.id,JSON.stringify(db.favs))
  showToast(fav?'Removed from favorites':'Added to favorites ❤️',fav?'info':'success')
}
function togFavCard(id){
  if(!db.cu){showToast('Sign in to save favorites','error');return}
  const fav=db.favs.includes(id)
  if(fav){db.favs=db.favs.filter(x=>x!==id)}else{db.favs.push(id)}
  localStorage.setItem('lsf_favs_'+db.cu.id,JSON.stringify(db.favs))
  showToast(fav?'Removed from favorites':'Added to favorites ❤️',fav?'info':'success')
}
function postRev(){
  const txt=revTxt.value.trim()
  if(!txt){showToast('Please write your review!','error');return}
  const s=SVCS.find(x=>x.id===svc.value.id);if(!s)return
  const name=db.cu?db.cu.fn+' '+db.cu.ln[0]+'.':'Anonymous'
  s.cmts.unshift({name,stars:revStars.value,text:txt,date:'Just now',verified:!!db.cu})
  svc.value={...s}
  revTxt.value=''; revStars.value=5; db.myRevs++
  showToast('Review posted! Thank you.','success')
}
function openDir(){const s=svc.value;if(s.lat)window.open(`https://www.openstreetmap.org/directions?to=${s.lat},${s.lng}`,'_blank')}
function shareVia(){if(navigator.share)navigator.share({title:svc.value.name,url:window.location.href});else copyLink()}
function shareWhatsApp(){const s=svc.value;window.open(`https://wa.me/?text=${encodeURIComponent(s.name+' in '+s.dist+', Rwanda. Find it on Local Service Finder: '+window.location.href)}`)}
function copyLink(){navigator.clipboard?.writeText(window.location.href).then(()=>showToast('Link copied!','success'))}

// ═══ DISTRICT ═══
function openDist(name){
  const d=DISTS.find(x=>x.name===name);if(!d)return
  distDetail.value=d
  const seen=new Set(),svcs=[]
  for(const s of SVCS){if(s.dist===name&&!seen.has(s.cat)){seen.add(s.cat);svcs.push(s)}if(svcs.length>=4)break}
  distTopSvcs.value=svcs
  showModal('distM')
}

// ═══ NEARBY ═══
function reqLoc(){
  if(navigator.geolocation){
    showToast('Getting your location...','info')
    navigator.geolocation.getCurrentPosition(pos=>showNearby(pos.coords.latitude,pos.coords.longitude),()=>showToast('Location access denied','error'))
  } else showToast('Geolocation not supported','error')
}
function showNearby(lat,lng){
  const dist=(s)=>Math.sqrt((s.lat-lat)**2+(s.lng-lng)**2)*111
  nearbyList.value=SVCS.map(s=>({...s,_d:dist(s)})).sort((a,b)=>a._d-b._d).slice(0,20)
  nearbyMapHTML.value=`<iframe src="https://www.openstreetmap.org/export/embed.html?bbox=${lng-.03},${lat-.025},${lng+.03},${lat+.025}&layer=mapnik&marker=${lat},${lng}" style="width:100%;height:380px;border:none;" loading="lazy"></iframe>`
  sbLocText.value='Location found ✓'
}

// ═══ AUTH ═══
function onUserClick(){if(db.cu)openProfile();else showModal('authM')}
function doSI(){
  const em=siEmail.value.trim(); const pw=siPw.value
  if(!em||!pw){showToast('Fill in email and password','error');return}
  const users=ls.get(K.u)
  const u=users.find(x=>x.email===em&&x.pw===pw)
  if(!u){showToast('Invalid email or password','error');return}
  loginUser(u)
}
function doReg(){
  const fn=rFN.value.trim(),ln=rLN.value.trim(),em=rEm.value.trim(),pw=rPw.value,pw2=rPw2.value
  if(!fn||!ln||!em){showToast('Fill in all required fields','error');return}
  if(pw.length<8){showToast('Password must be at least 8 characters','error');return}
  if(pw!==pw2){showToast('Passwords do not match','error');return}
  if(!rTerms.value){showToast('Please accept terms','error');return}
  const users=ls.get(K.u)
  if(users.find(x=>x.email===em)){showToast('Email already registered','error');return}
  const u={id:Date.now(),fn,ln,email:em,pw,ph:rPh.value,dist:rDist.value,joined:new Date().toLocaleDateString()}
  users.push(u); ls.set(K.u,users)
  verifyEmail.value=em
  closeModal()
  showModal('verifyM')
  startVerifyTimer()
}
function doGoogle(){googleModalOpen.value=true}
function selectGoogleAccount(fn,ln,email,color){
  googleModalOpen.value=false
  const u={id:Date.now(),fn,ln,email,color,joined:new Date().toLocaleDateString(),google:true}
  const users=ls.get(K.u)
  const ex=users.find(x=>x.email===email)
  if(!ex){users.push(u);ls.set(K.u,users)}
  loginUser(ex||u); closeModal()
}
function loginUser(u){
  db.cu=u; db.favs=JSON.parse(localStorage.getItem('lsf_favs_'+u.id)||'[]')
  authSuccess.value=true
  showToast('Welcome back, '+u.fn+'! 🎉','success')
}
function doLogout(){
  db.cu=null; db.favs=[]; db.myRevs=0; db.myFbs=0
  closeModal(); showToast('Logged out successfully','info')
}

// ═══ PROFILE ═══
function openProfile(){if(!db.cu)return; showModal('profileM')}
function startEditProfile(){
  epFN.value=db.cu.fn||''; epLN.value=db.cu.ln||''
  epPh.value=db.cu.ph||''; epDist.value=db.cu.dist||''
  editingProfile.value=true
}
function saveProfile(){
  if(!db.cu)return
  db.cu.fn=epFN.value.trim()||db.cu.fn
  db.cu.ln=epLN.value.trim()||db.cu.ln
  db.cu.ph=epPh.value.trim()
  db.cu.dist=epDist.value
  const users=ls.get(K.u);const i=users.findIndex(x=>x.id===db.cu.id)
  if(i>-1){users[i]=db.cu;ls.set(K.u,users)}
  editingProfile.value=false
  showToast('Profile updated!','success')
}

// ═══ FAVORITES ═══
function goFavs(){if(!db.cu){showModal('authM');return};runSrch('Favorites','',SVCS.filter(s=>db.favs.includes(s.id)))}

// ═══ FEEDBACK ═══
function togFbTag(t){
  if(fbTags.value.includes(t))fbTags.value=fbTags.value.filter(x=>x!==t)
  else fbTags.value.push(t)
}
function submitFb(){
  const msg=fbMsg.value.trim()
  if(!fbStar.value&&!msg){showToast('Please rate or write feedback first','error');return}
  const name=db.cu?db.cu.fn+' '+db.cu.ln:'Anonymous'
  const fb={id:Date.now(),name,stars:fbStar.value,emo:fbEmo.value,tags:[...fbTags.value],msg,date:'Just now',prob:fbProblem.value.trim()}
  const fbs=ls.get(K.f);fbs.unshift(fb);ls.set(K.f,fbs)
  feedbacks.value=[...fbs]; db.myFbs++
  fbMsg.value=''; fbProblem.value=''; fbStar.value=0; fbEmo.value=''; fbTags.value=[]; fbImgPreviews.value=[]
  showToast('Feedback submitted! Thank you 🙏','success')
}
function previewFbImg(e){
  fbImgPreviews.value=[]
  Array.from(e.target.files).slice(0,4).forEach(f=>{
    const r=new FileReader(); r.onload=ev=>fbImgPreviews.value.push(ev.target.result); r.readAsDataURL(f)
  })
}

// ═══ NOTIFICATIONS ═══
function clearNotifs(){notifs.value=[];hasUnread}

// ═══ CONTACT ═══
function sendContact(){
  if(!cf.fn||!cf.em||!cf.msg){cfStatus.value='Please fill in all required fields.';cfStatusOk.value=false;return}
  const msgs=ls.get(K.m)
  msgs.push({...cf,date:new Date().toLocaleDateString()});ls.set(K.m,msgs)
  cfStatus.value='✓ Message sent! We will respond within 24 hours.'; cfStatusOk.value=true
  Object.assign(cf,{fn:'',ln:'',em:'',ph:'',sub:'',msg:''})
  showToast('Message sent successfully!','success')
}

// ═══ NEWSLETTER ═══
function subscribeNL(){
  if(!nlEmail.value||!nlEmail.value.includes('@')){showToast('Enter a valid email','error');return}
  showToast('Subscribed! Thanks for joining 🎉','success'); nlEmail.value=''
}

// ═══ SERVICES ═══
function swTabS(c){scat.value=c; spg.value=0}
function loadMore(){spg.value++}

// ═══ VERIFY ═══
function startVerifyTimer(){
  let t=60; verifyTimerActive.value=true
  clearInterval(verifyTimerInterval)
  verifyTimerInterval=setInterval(()=>{t--;verifyTimerText.value='Resend in '+t+'s';if(t<=0){clearInterval(verifyTimerInterval);verifyTimerActive.value=false}},1000)
}
function checkVerifyCode(){
  const code=codeDigits.value.join('')
  if(code.length<6){showToast('Enter the full 6-digit code','error');return}
  showToast('Email verified! Account created 🎉','success')
  closeModal()
}
function resendCode(){showToast('New verification code sent!','success');startVerifyTimer()}
function onCodeIn(i){if(codeDigits.value[i]&&i<5)nextTick(()=>{codeInputs.value[i+1]?.focus()})}
function onCodeKey(e,i){if(e.key==='Backspace'&&!codeDigits.value[i]&&i>0)nextTick(()=>{codeInputs.value[i-1]?.focus()})}

// ═══ COUNTER ANIMATION ═══
function animN(setter,end,suf){
  let s=0; const step=end/50
  const iv=setInterval(()=>{s=Math.min(s+step,end);setter(s>=1000?Math.round(s/1000)+'K+':Math.round(s)+''+suf);if(s>=end)clearInterval(iv)},30)
}

// ═══ OUTSIDE CLICK ═══
function onDocClick(e){
  if(!e.target.closest('.tsw'))topACOpen.value=false
  if(!e.target.closest('.h-sw'))heroACOpen.value=false
  if(!e.target.closest('#notifBtn')&&!e.target.closest('.notif-drop'))notifOpen.value=false
}

// ═══ INIT ═══
onMounted(()=>{
  loadAdminSvcs()
  setTimeout(()=>buildIDX(),300)
  document.addEventListener('click',onDocClick)
  window.addEventListener('scroll',updateLinks)
  setTimeout(()=>{
    animN(v=>{heroStat1.value=v},150,'K+')
    animN(v=>{heroStat2.value=v},30,'')
    animN(v=>{heroStat3.value=v},50,'K+')
    heroStat4.value='4.8★'
    animN(v=>{statServices.value=v},150,'K+')
    animN(v=>{statUsers.value=v},50,'K+')
    animN(v=>{statSearches.value=v},2,'M+')
  },600)
  setTimeout(()=>{
    if(navigator.geolocation){
      navigator.geolocation.getCurrentPosition(
        pos=>{sbLocText.value='Location found ✓';showNearby(pos.coords.latitude,pos.coords.longitude)},
        ()=>{sbLocText.value='Kigali, Rwanda'}
      )
    } else sbLocText.value='Kigali, Rwanda'
  },2000)
})
onBeforeUnmount(()=>{
  document.removeEventListener('click',onDocClick)
  window.removeEventListener('scroll',updateLinks)
  clearInterval(verifyTimerInterval)
})
</script>

<style>
/* ════ FONT ════ */
@font-face {
  font-family: 'Algerian';
  src: local('Algerian'), local('Algerian Regular');
  font-display: swap;
}

/* ════ DESIGN TOKENS ════ */
:root{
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
  --fa:'Algerian','Palatino Linotype',serif;
  --r:12px;--r2:18px;--r3:26px;
  --sw:258px;
  --s1:0 8px 36px rgba(0,0,0,.6);--s2:0 24px 80px rgba(0,0,0,.8);
}

*{margin:0;padding:0;box-sizing:border-box;}html{scroll-behavior:smooth;}
body{font-family:var(--ff);background:var(--bg);color:var(--tx);overflow-x:hidden;line-height:1.65;}
a{text-decoration:none;color:inherit;}button{cursor:pointer;font-family:var(--ff);}img{display:block;}
::selection{background:rgba(30,111,255,.3);color:#fff;}
::-webkit-scrollbar{width:4px;}::-webkit-scrollbar-track{background:var(--bg2);}::-webkit-scrollbar-thumb{background:var(--a);border-radius:10px;}

/* ════ ANIMATED BG ════ */
.bgc{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden;}
.bgc-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(30,111,255,.028) 1px,transparent 1px),linear-gradient(90deg,rgba(30,111,255,.028) 1px,transparent 1px);background-size:54px 54px;animation:gMove 28s linear infinite;}
@keyframes gMove{to{background-position:54px 54px}}
.bgc-orb{position:absolute;border-radius:50%;filter:blur(120px);animation:orbF ease-in-out infinite;pointer-events:none;}
@keyframes orbF{0%,100%{transform:translate(0,0)scale(1)}40%{transform:translate(35px,-28px)scale(1.07)}70%{transform:translate(-22px,18px)scale(.94)}}
.bgc-scan{position:absolute;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--a),transparent);opacity:.14;animation:scanL 11s ease-in-out infinite;}
@keyframes scanL{0%{top:-2px;opacity:0}5%{opacity:.22}92%{opacity:.1}100%{top:100vh;opacity:0}}
@keyframes gAnim{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
.ga{background:var(--ag);background-size:300% 300%;animation:gAnim 5s ease infinite;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.ga-btn{background:var(--agb);background-size:200%;animation:gAnim 4s ease infinite;}

/* ════ LAYOUT ════ */
.layout{display:flex;min-height:100vh;position:relative;z-index:1;}

/* ════ SIDEBAR ════ */
.sb{width:var(--sw);background:rgba(1,8,18,.97);border-right:1px solid var(--b);position:fixed;top:0;left:0;bottom:0;z-index:900;display:flex;flex-direction:column;backdrop-filter:blur(24px);transition:transform .3s cubic-bezier(.4,0,.2,1);}
.sb-in{display:flex;flex-direction:column;height:100%;overflow-y:auto;overflow-x:hidden;}
.sb-in::-webkit-scrollbar{width:2px;}
.sb-brand{padding:14px 16px 14px;border-bottom:1px solid var(--b);display:flex;align-items:center;gap:11px;cursor:pointer;position:relative;}
.sb-brand::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:var(--ag2);background-size:200%;animation:gAnim 4s ease infinite;}
.sb-logo-svg{width:48px;height:48px;flex-shrink:0;filter:drop-shadow(0 0 14px rgba(30,111,255,.65));animation:rotateLogo 20s linear infinite;}
@keyframes rotateLogo{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
.sb-brand-texts{flex:1;min-width:0;}
.sb-brand-name{font-family:'Algerian','Palatino Linotype',serif;font-size:12px;font-weight:900;letter-spacing:2px;text-transform:uppercase;line-height:1.3;background:var(--ag);background-size:300%;animation:gAnim 4s ease infinite;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.sb-brand-sub{font-family:var(--fm);font-size:8.5px;color:var(--tx2);letter-spacing:1.5px;text-transform:uppercase;margin-top:4px;}
.sb-user{padding:11px 16px;border-bottom:1px solid var(--b);display:flex;align-items:center;gap:10px;cursor:pointer;transition:background .2s;}
.sb-user:hover{background:var(--g);}
.sb-ava{width:36px;height:36px;border-radius:10px;background:var(--agb);display:flex;align-items:center;justify-content:center;font-family:var(--fm);font-size:13px;font-weight:800;color:#fff;flex-shrink:0;overflow:hidden;border:1.5px solid rgba(30,111,255,.3);}
.sb-ava img{width:100%;height:100%;object-fit:cover;border-radius:9px;}
.sb-uname{font-size:12px;font-weight:700;font-family:var(--fm);color:var(--tx);}
.sb-urole{font-size:8.5px;color:var(--tx3);font-family:var(--fm);margin-top:1px;}
.sb-sec{font-family:var(--fm);font-size:7.5px;font-weight:800;letter-spacing:3px;text-transform:uppercase;color:var(--tx3);padding:11px 16px 3px;}
.sbl{display:flex;align-items:center;gap:9px;padding:8px 16px;font-size:11.5px;font-weight:600;color:var(--tx2);cursor:pointer;transition:all .18s;border:none;background:transparent;width:100%;text-align:left;position:relative;font-family:var(--fm);}
.sbl::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--agb);border-radius:0 3px 3px 0;transform:scaleY(0);transition:transform .2s;}
.sbl:hover{color:var(--tx);background:rgba(30,111,255,.04);}
.sbl.on{color:var(--a2);background:rgba(30,111,255,.07);}
.sbl.on::before{transform:scaleY(1);}
.sbl-ic{width:26px;height:26px;border-radius:7px;background:var(--g);display:flex;align-items:center;justify-content:center;font-size:11.5px;flex-shrink:0;transition:background .18s;}
.sbl:hover .sbl-ic,.sbl.on .sbl-ic{background:rgba(30,111,255,.16);color:var(--a2);}
.sbl-badge{margin-left:auto;padding:2px 7px;border-radius:100px;background:rgba(30,111,255,.13);border:1px solid rgba(30,111,255,.25);font-size:7.5px;font-weight:800;color:var(--a2);font-family:var(--fm);}
.sb-div{height:1px;background:var(--b);margin:4px 16px;}
.sbl-notif{margin-left:auto;width:18px;height:18px;border-radius:50%;background:var(--red);display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:800;color:white;font-family:var(--fm);}
.sb-loc{padding:9px 16px 12px;margin-top:auto;border-top:1px solid var(--b);}
.loc-dot{width:7px;height:7px;border-radius:50%;background:var(--grn);animation:lPulse 2s infinite;flex-shrink:0;}
@keyframes lPulse{0%,100%{box-shadow:0 0 0 0 rgba(34,197,94,.5)}60%{box-shadow:0 0 0 5px transparent}}
.sb-ov{position:fixed;inset:0;background:rgba(0,0,0,.72);z-index:899;display:none;}
.sb-ov.on{display:block;}

/* ════ MAIN ════ */
.main{margin-left:var(--sw);min-width:0;position:relative;z-index:1;}

/* ════ TOPBAR ════ */
.topbar{position:sticky;top:0;z-index:800;background:rgba(1,8,18,.95);backdrop-filter:blur(24px);border-bottom:1px solid var(--b);padding:0 26px;height:60px;display:flex;align-items:center;gap:12px;}
.topbar::after{content:'';position:absolute;bottom:0;left:0;right:0;height:1px;background:var(--ag2);background-size:200%;animation:gAnim 4s ease infinite;}
.tsw{position:relative;flex:1;max-width:680px;}
.tsb{display:flex;align-items:center;background:var(--g2);border:2px solid var(--b2);border-radius:13px;height:44px;transition:border-color .2s,box-shadow .2s;}
.tsb:focus-within{border-color:rgba(30,111,255,.5);box-shadow:0 0 0 4px rgba(30,111,255,.07);}
.ts-ic{padding:0 11px;color:var(--tx3);font-size:13.5px;flex-shrink:0;}
.ts-in{flex:1;background:transparent;border:none;outline:none;color:var(--tx);font-family:var(--fm);font-size:12px;font-weight:600;}
.ts-in::placeholder{color:var(--tx3);font-weight:400;}
.ts-sep{width:1px;height:20px;background:var(--b);flex-shrink:0;}
.ts-sel{background:transparent;border:none;color:var(--tx2);font-family:var(--fm);font-size:8.5px;font-weight:700;padding:0 10px;outline:none;height:100%;min-width:118px;flex-shrink:0;}
.ts-sel option{background:var(--bg3);}
.ts-btn{height:100%;padding:0 16px;border:none;border-radius:0 11px 11px 0;background:var(--agb);background-size:200%;animation:gAnim 4s ease infinite;color:#fff;font-family:var(--fm);font-size:9.5px;font-weight:800;display:flex;align-items:center;gap:5px;flex-shrink:0;transition:filter .2s;}
.ts-btn:hover{filter:brightness(1.1);}
.acd{position:absolute;top:calc(100% + 5px);left:0;right:0;background:rgba(1,8,18,.99);border:1.5px solid var(--b2);border-radius:13px;overflow:hidden;box-shadow:var(--s2);z-index:999;display:none;max-height:320px;overflow-y:auto;backdrop-filter:blur(22px);}
.acd.on{display:block;animation:acIn .12s ease;}
@keyframes acIn{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:translateY(0)}}
.ac-i{display:flex;align-items:center;gap:9px;padding:10px 14px;cursor:pointer;transition:background .12s;border-bottom:1px solid var(--b);}
.ac-i:last-child{border-bottom:none;}
.ac-i:hover{background:rgba(30,111,255,.07);}
.ac-th{width:32px;height:32px;border-radius:8px;object-fit:cover;flex-shrink:0;}
.ac-ic{width:32px;height:32px;border-radius:8px;background:var(--g2);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;}
.ac-nm{font-size:12px;font-weight:700;font-family:var(--fm);}
.ac-sb{font-size:9px;color:var(--tx3);font-family:var(--fm);margin-top:1px;}
.ac-tg{font-size:7.5px;font-family:var(--fm);padding:2px 6px;border-radius:100px;background:rgba(30,111,255,.11);color:var(--a2);margin-left:auto;flex-shrink:0;font-weight:800;}
.tbr{display:flex;align-items:center;gap:7px;margin-left:auto;}
.tb-b{width:36px;height:36px;border-radius:10px;border:1px solid var(--b);background:var(--g);color:var(--tx2);font-size:13px;display:flex;align-items:center;justify-content:center;transition:all .2s;position:relative;}
.tb-b:hover{color:var(--a2);border-color:rgba(30,111,255,.35);}
.ndot{position:absolute;top:6px;right:6px;width:6px;height:6px;border-radius:50%;background:var(--red);border:1.5px solid var(--bg);}
.ham{display:none!important;}
.notif-drop{position:absolute;top:calc(100% + 8px);right:0;width:300px;background:rgba(1,8,18,.99);border:1.5px solid var(--b2);border-radius:16px;box-shadow:var(--s2);backdrop-filter:blur(22px);display:none;z-index:999;}
.notif-drop.on{display:block;animation:acIn .12s ease;}
.notif-hd{padding:13px 15px 9px;font-family:var(--fm);font-size:9px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:var(--tx3);border-bottom:1px solid var(--b);display:flex;align-items:center;justify-content:space-between;}
.notif-clear{font-size:9px;color:var(--a2);cursor:pointer;}
.notif-item{padding:11px 14px;border-bottom:1px solid var(--b);cursor:pointer;transition:background .15s;display:flex;align-items:flex-start;gap:10px;}
.notif-item:last-child{border-bottom:none;}
.notif-item:hover{background:rgba(30,111,255,.05);}
.notif-item.unread{background:rgba(30,111,255,.04);}
.notif-ico{width:28px;height:28px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:12px;flex-shrink:0;}
.notif-txt{font-size:11.5px;color:var(--tx);font-family:var(--fm);font-weight:600;line-height:1.4;}
.notif-time{font-size:9px;color:var(--tx3);font-family:var(--fm);margin-top:2px;}

/* ════ HERO ════ */
.hero{min-height:100vh;position:relative;overflow:hidden;display:flex;align-items:center;padding:80px 48px 68px;}
.hero-bg{position:absolute;inset:0;pointer-events:none;}
.hbg-img{position:absolute;inset:0;overflow:hidden;}
.hbg-tree-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center center;filter:brightness(.22) saturate(.8) hue-rotate(195deg) contrast(1.05);transform-origin:center center;animation:slowZoom 24s ease-in-out infinite alternate;}
@keyframes slowZoom{0%{transform:scale(1)}100%{transform:scale(1.07)}}
.hbg-o{position:absolute;inset:0;background:linear-gradient(90deg, var(--bg) 0%, rgba(1,8,18,.85) 30%, rgba(1,8,18,.4) 60%, transparent 100%),linear-gradient(180deg, var(--bg) 0%, transparent 13%, transparent 72%, var(--bg) 100%);}
.hero-c{position:relative;z-index:2;max-width:650px;}
.h-pill{display:inline-flex;align-items:center;gap:6px;padding:3px 10px 3px 5px;border-radius:100px;background:rgba(30,111,255,.1);border:1px solid rgba(30,111,255,.25);font-family:var(--fm);font-size:8.5px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:var(--a2);margin-bottom:15px;animation:fadeUp .9s ease .1s both;}
.pill-dot{width:16px;height:16px;border-radius:50%;background:var(--agb);display:flex;align-items:center;justify-content:center;font-size:8px;}
@keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
.h-tit{font-family:'Algerian','Palatino Linotype',serif;font-size:clamp(30px,4vw,58px);font-weight:900;line-height:1.08;letter-spacing:-1px;margin-bottom:12px;animation:fadeUp .9s ease .2s both;}
.h-tit .t1{display:block;color:var(--tx);}
.h-tit .t2{display:block;font-style:italic;background:var(--ag);background-size:300%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:gAnim 5s ease infinite;}
.h-sub{font-size:clamp(13px,1.3vw,15px);color:var(--tx2);line-height:1.82;max-width:480px;margin-bottom:24px;animation:fadeUp .9s ease .35s both;}
.h-sw{position:relative;max-width:630px;animation:fadeUp .9s ease .42s both;}
.h-sb{display:flex;align-items:center;background:rgba(1,8,18,.87);border:2px solid rgba(30,111,255,.3);border-radius:17px;height:60px;backdrop-filter:blur(16px);transition:border-color .2s,box-shadow .2s;box-shadow:0 0 26px rgba(30,111,255,.1);}
.h-sb:focus-within{border-color:rgba(30,111,255,.6);box-shadow:0 0 0 5px rgba(30,111,255,.08),0 0 32px rgba(30,111,255,.2);}
.hs-ic{padding:0 15px;color:var(--a2);font-size:17px;flex-shrink:0;}
.hs-in{flex:1;background:transparent;border:none;outline:none;color:var(--tx);font-family:var(--fm);font-size:13px;font-weight:600;}
.hs-sep{width:1px;height:26px;background:var(--b);flex-shrink:0;}
.hs-sel{background:transparent;border:none;color:var(--tx2);font-family:var(--fm);font-size:8.5px;font-weight:700;padding:0 10px;outline:none;height:100%;min-width:120px;flex-shrink:0;}
.hs-sel option{background:var(--bg3);}
.hs-btn{height:100%;padding:0 20px;border:none;border-radius:0 15px 15px 0;background:var(--agb);background-size:200%;animation:gAnim 4s ease infinite;color:#fff;font-family:var(--fm);font-size:10px;font-weight:800;display:flex;align-items:center;gap:6px;flex-shrink:0;}
.h-tags{display:flex;flex-wrap:wrap;gap:7px;margin-top:14px;animation:fadeUp .9s ease .5s both;}
.h-tag{padding:5px 13px;border-radius:100px;background:rgba(30,111,255,.08);border:1px solid rgba(30,111,255,.2);color:var(--tx2);font-family:var(--fm);font-size:10px;cursor:pointer;transition:all .18s;}
.h-tag:hover{background:rgba(30,111,255,.18);color:var(--a2);border-color:rgba(30,111,255,.4);}
.h-stats{display:flex;gap:28px;margin-top:28px;animation:fadeUp .9s ease .6s both;flex-wrap:wrap;}
.hst{text-align:center;}
.hst-n{font-family:'Algerian','Palatino Linotype',serif;font-size:26px;font-weight:900;background:var(--ag);background-size:300%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:gAnim 5s ease infinite;display:block;}
.hst-l{font-family:var(--fm);font-size:8.5px;letter-spacing:2px;text-transform:uppercase;color:var(--tx3);margin-top:2px;}
.scroll-ind{position:absolute;bottom:30px;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:4px;animation:floatUp 2s ease-in-out infinite;z-index:3;cursor:pointer;}
@keyframes floatUp{0%{transform:translateX(-50%) translateY(0)}50%{transform:translateX(-50%) translateY(-14px)}100%{transform:translateX(-50%) translateY(0)}}
.scroll-ind span{width:20px;height:30px;border:2px solid rgba(30,111,255,.4);border-radius:10px;display:flex;align-items:flex-start;justify-content:center;padding-top:5px;}
.scroll-ind span::after{content:'';width:3px;height:8px;background:var(--a);border-radius:2px;animation:fadeUp .8s ease-in-out infinite alternate;}
.scroll-ind p{font-family:var(--fm);font-size:8px;color:var(--tx3);letter-spacing:2px;text-transform:uppercase;}

/* ════ STATS BANNER ════ */
.stats-banner{padding:36px 48px;background:linear-gradient(135deg,rgba(30,111,255,.06) 0%,rgba(30,111,255,.02) 50%,rgba(30,111,255,.06) 100%);border-top:1px solid rgba(30,111,255,.1);border-bottom:1px solid rgba(30,111,255,.1);display:flex;justify-content:space-around;flex-wrap:wrap;gap:24px;}
.stat-item{text-align:center;}
.stat-num{font-family:'Algerian','Palatino Linotype',serif;font-size:clamp(22px,3vw,40px);font-weight:900;display:block;line-height:1;}
.stat-label{font-family:var(--fm);font-size:9px;font-weight:800;letter-spacing:3px;text-transform:uppercase;color:var(--tx3);margin-top:6px;}
.stat-icon{font-size:20px;margin-bottom:6px;display:block;}

/* ════ SECTIONS ════ */
.sec{padding:54px 48px;}
.sec.alt{background:var(--bg2);}
.sec.alt2{background:var(--bg3);}
.sec-row{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:26px;flex-wrap:wrap;gap:12px;}
.sec-tag{font-family:var(--fm);font-size:8px;font-weight:800;letter-spacing:3px;text-transform:uppercase;color:var(--a2);margin-bottom:6px;display:flex;align-items:center;gap:6px;}
.sec-tag::before{content:'';display:inline-block;width:18px;height:2px;background:var(--agb);border-radius:2px;}
.sec-tit{font-family:'Algerian','Palatino Linotype',serif;font-size:clamp(22px,2.5vw,36px);font-weight:900;line-height:1.1;}
.sec-tit em{font-style:italic;background:var(--ag);background-size:300%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:gAnim 5s ease infinite;}
.sa{padding:8px 18px;border-radius:100px;border:1.5px solid var(--b2);background:transparent;color:var(--a2);font-family:var(--fm);font-size:9px;font-weight:800;display:flex;align-items:center;gap:6px;transition:all .2s;cursor:pointer;}
.sa:hover{background:rgba(30,111,255,.1);border-color:rgba(30,111,255,.4);}
.cat-fil{padding:7px 13px;border-radius:100px;border:1.5px solid var(--b2);background:var(--g2);color:var(--tx);font-family:var(--fm);font-size:11px;outline:none;transition:border-color .2s;}
.cat-fil:focus{border-color:rgba(30,111,255,.5);}

/* ════ CATEGORY CARDS ════ */
.cg{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:12px;}
.cc{padding:16px 12px;background:var(--g);border:1px solid var(--b);border-radius:var(--r2);text-align:center;cursor:pointer;transition:all .3s;position:relative;overflow:hidden;}
.cc:hover{transform:translateY(-5px) scale(1.04);border-color:rgba(30,111,255,.3);box-shadow:0 14px 40px rgba(0,0,0,.5),0 0 16px rgba(30,111,255,.1);}
.cc-icon{font-size:26px;display:block;margin-bottom:7px;transition:transform .3s;}
.cc:hover .cc-icon{transform:scale(1.2) rotate(-5deg);}
.cc-name{font-family:var(--fm);font-size:11px;font-weight:700;color:var(--tx);}
.cc-cnt{font-family:var(--fm);font-size:9px;color:var(--tx3);margin-top:3px;}

/* ════ SERVICE CARDS ════ */
.sgr{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:18px;}
.sc{background:var(--bg3);border:1px solid transparent;border-radius:var(--r2);overflow:hidden;cursor:pointer;transition:transform .3s,box-shadow .3s,border-color .3s;}
.sc:hover{transform:translateY(-7px) scale(1.018);border-color:rgba(30,111,255,.22);box-shadow:0 18px 55px rgba(0,0,0,.6),0 0 18px rgba(30,111,255,.1);}
.sc-iw{position:relative;overflow:hidden;height:158px;}
.sc-img{width:100%;height:100%;object-fit:cover;transition:transform .5s ease;}
.sc:hover .sc-img{transform:scale(1.06);}
.sc-bdg{position:absolute;top:10px;left:10px;padding:3px 9px;border-radius:100px;font-family:var(--fm);font-size:8px;font-weight:800;backdrop-filter:blur(8px);}
.bo{background:rgba(34,197,94,.18);color:#22c55e;border:1px solid rgba(34,197,94,.3);}
.bc{background:rgba(255,59,92,.18);color:#ff3b5c;border:1px solid rgba(255,59,92,.3);}
.bn{background:rgba(30,111,255,.18);color:#4d9fff;border:1px solid rgba(30,111,255,.3);}
.bf{background:rgba(240,192,64,.18);color:#f0c040;border:1px solid rgba(240,192,64,.3);}
.sc-fav{position:absolute;top:10px;right:10px;width:28px;height:28px;border-radius:8px;background:rgba(1,8,18,.7);border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;color:var(--tx3);font-size:12px;transition:all .2s;}
.sc-fav.on{color:var(--red);}
.sc-fav:hover{background:rgba(255,59,92,.2);}
.sc-body{padding:13px;}
.sc-cat{font-family:var(--fm);font-size:9px;font-weight:800;color:var(--a2);margin-bottom:4px;letter-spacing:.5px;}
.sc-name{font-family:'Algerian','Palatino Linotype',serif;font-size:14px;font-weight:900;color:var(--tx);margin-bottom:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.sc-loc{font-family:var(--fm);font-size:9.5px;color:var(--tx3);display:flex;align-items:center;gap:4px;margin-bottom:5px;}
.sc-desc{font-family:var(--fm);font-size:10px;color:var(--tx2);line-height:1.55;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;margin-bottom:7px;}
.sc-meta{display:flex;justify-content:space-between;align-items:center;}
.sc-stars{color:var(--a2);}
.sc-rev{font-family:var(--fm);font-size:9px;color:var(--tx3);}
.sc-price{font-family:var(--fm);font-size:9px;font-weight:800;color:var(--a2);padding:2px 7px;border-radius:100px;background:rgba(30,111,255,.1);}
.sc-act{padding:10px;background:var(--agb);background-size:200%;animation:gAnim 4s ease infinite;text-align:center;font-family:var(--fm);font-size:9px;font-weight:800;color:#fff;letter-spacing:1px;}
.stabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px;}
.stab{padding:6px 14px;border-radius:100px;border:1.5px solid var(--b);background:transparent;color:var(--tx2);font-family:var(--fm);font-size:9.5px;font-weight:800;cursor:pointer;transition:all .18s;}
.stab:hover{border-color:rgba(30,111,255,.35);color:var(--a2);}
.stab.on{background:rgba(30,111,255,.12);border-color:rgba(30,111,255,.4);color:var(--a2);}
.sc-ctrl{display:flex;align-items:center;gap:8px;margin-bottom:12px;}
.sc-lbl{font-family:var(--fm);font-size:9px;color:var(--tx3);font-weight:700;margin-right:auto;}
.vb{width:30px;height:30px;border-radius:7px;border:1.5px solid var(--b);background:transparent;color:var(--tx2);font-size:11px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .18s;}
.vb.on{background:rgba(30,111,255,.12);border-color:rgba(30,111,255,.4);color:var(--a2);}
.lmbtn{display:block;margin:22px auto 0;padding:12px 34px;border-radius:100px;border:1.5px solid var(--b2);background:transparent;color:var(--a2);font-family:var(--fm);font-size:10px;font-weight:800;cursor:pointer;transition:all .2s;}
.lmbtn:hover{background:rgba(30,111,255,.1);}
.lv .sc{display:flex;flex-direction:row;}
.lv .sc-iw{width:130px;height:auto;flex-shrink:0;}
.lv .sc-act{writing-mode:horizontal-tb;padding:8px 12px;}

/* ════ NEARBY ════ */
.nlay{display:grid;grid-template-columns:1fr 300px;gap:18px;}
.nm{border-radius:18px;overflow:hidden;border:1px solid var(--b);position:relative;height:380px;}
.nm-ph{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:14px;color:var(--tx2);}
.nm-ph i{font-size:34px;color:var(--a);}
.nm-ph p{text-align:center;font-family:var(--fm);font-size:12px;line-height:1.6;}
.nm-ph button{padding:9px 20px;border-radius:100px;border:none;background:var(--agb);color:#fff;font-family:var(--fm);font-size:10px;font-weight:800;cursor:pointer;}
.nl{display:flex;flex-direction:column;gap:9px;overflow-y:auto;max-height:380px;}
.nl::-webkit-scrollbar{width:2px;}
.nli{background:var(--g);border:1px solid var(--b);border-radius:var(--r);padding:11px;cursor:pointer;transition:all .18s;display:flex;align-items:center;gap:10px;}
.nli:hover{border-color:rgba(30,111,255,.3);background:rgba(30,111,255,.04);}
.nli-img{width:44px;height:44px;border-radius:10px;object-fit:cover;flex-shrink:0;}
.nli-name{font-family:'Algerian','Palatino Linotype',serif;font-size:12px;font-weight:700;margin-bottom:2px;}
.nli-info{font-family:var(--fm);font-size:9px;color:var(--tx3);}
.nli-dist{margin-left:auto;font-family:var(--fm);font-size:9px;color:var(--a2);font-weight:800;flex-shrink:0;}

/* ════ DISTRICT CARDS ════ */
.dgr{display:grid;grid-template-columns:repeat(auto-fill,minmax(155px,1fr));gap:14px;}
.dc{position:relative;border-radius:var(--r2);overflow:hidden;cursor:pointer;transition:transform .35s,box-shadow .35s;aspect-ratio:3/4;}
.dc:hover{transform:scale(1.04) translateY(-4px);box-shadow:0 24px 60px rgba(0,0,0,.7);}
.dc img{width:100%;height:100%;object-fit:cover;transition:transform 8s ease;filter:brightness(.55) hue-rotate(200deg) saturate(1.3);}
.dc:hover img{transform:scale(1.12);}
.dc-ov{position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(1,8,18,.92) 100%);}
.dc-bdg{position:absolute;top:10px;right:10px;padding:3px 8px;border-radius:100px;background:rgba(1,8,18,.75);font-family:var(--fm);font-size:8px;font-weight:800;color:var(--a2);backdrop-filter:blur(8px);}
.dc-body{position:absolute;bottom:0;left:0;right:0;padding:14px;}
.dc-name{font-family:'Algerian','Palatino Linotype',serif;font-size:15px;font-weight:900;color:#fff;}
.dc-info{font-family:var(--fm);font-size:9px;color:var(--tx2);margin-top:3px;}

/* ════ FEEDBACK SECTION ════ */
.fb-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;}
.fb-card{background:var(--bg3);border:1px solid var(--b);border-radius:var(--r2);padding:22px;}
.fb-card-tit{font-family:'Algerian','Palatino Linotype',serif;font-size:15px;font-weight:800;margin-bottom:14px;}
.fb-strs{display:flex;gap:8px;margin-bottom:6px;}
.fb-star{font-size:22px;cursor:pointer;transition:transform .15s;filter:grayscale(.5);}
.fb-star.on{filter:none;transform:scale(1.15);}
.fb-star-lbl{font-family:var(--fm);font-size:10px;color:var(--tx3);margin-bottom:12px;}
.fb-emos{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;}
.fb-emo{display:flex;flex-direction:column;align-items:center;gap:3px;padding:7px 10px;border-radius:10px;border:1.5px solid var(--b);background:var(--g);cursor:pointer;transition:all .18s;}
.fb-emo.on{border-color:rgba(30,111,255,.4);background:rgba(30,111,255,.1);}
.fb-emo span{font-family:var(--fm);font-size:8px;color:var(--tx3);}
.fb-tags{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;}
.fb-tag-b{padding:5px 11px;border-radius:100px;border:1.5px solid var(--b);background:var(--g);cursor:pointer;transition:all .18s;font-family:var(--fm);font-size:10px;color:var(--tx2);font-weight:600;}
.fb-tag-b.on{border-color:rgba(30,111,255,.4);background:rgba(30,111,255,.1);color:var(--a2);}
.fb-ta{width:100%;padding:10px 13px;border-radius:var(--r);border:1.5px solid var(--b2);background:var(--g2);color:var(--tx);font-family:var(--fm);font-size:11.5px;outline:none;resize:none;margin-bottom:9px;transition:border-color .2s;}
.fb-ta:focus{border-color:rgba(30,111,255,.4);}
.fb-upload{border:1.5px dashed var(--b2);border-radius:var(--r);padding:14px;display:flex;align-items:center;gap:10px;cursor:pointer;transition:border-color .2s;margin-bottom:9px;}
.fb-upload:hover{border-color:rgba(30,111,255,.4);}
.fb-upload i{font-size:18px;color:var(--a2);}
.fb-upload-txt{font-family:var(--fm);font-size:11px;font-weight:700;}
.fb-upload-sub{font-family:var(--fm);font-size:9px;color:var(--tx3);}
.fb-sbtn{width:100%;padding:12px;border-radius:var(--r);border:none;background:var(--agb);background-size:200%;animation:gAnim 4s ease infinite;color:#fff;font-family:var(--fm);font-size:11px;font-weight:800;cursor:pointer;transition:filter .2s;}
.fb-sbtn:hover{filter:brightness(1.1);}
.fb-list-hd{padding-bottom:13px;border-bottom:1px solid var(--b);margin-bottom:13px;}
.fb-avg{font-family:'Algerian','Palatino Linotype',serif;font-size:34px;font-weight:900;background:var(--ag);background-size:300%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:gAnim 5s ease infinite;}
.fb-list{display:flex;flex-direction:column;gap:10px;}
.fb-item{background:var(--bg3);border:1px solid var(--b);border-radius:var(--r);padding:13px;}
.fbi-top{display:flex;align-items:center;gap:8px;margin-bottom:6px;}
.fbi-av{width:28px;height:28px;border-radius:8px;background:var(--agb);display:flex;align-items:center;justify-content:center;font-family:var(--fm);font-size:10px;font-weight:800;color:#fff;flex-shrink:0;}
.fbi-nm{font-family:var(--fm);font-size:11px;font-weight:700;}
.fbi-stars{margin-left:auto;color:var(--a2);font-size:11px;}
.fbi-txt{font-family:var(--fm);font-size:11px;color:var(--tx2);line-height:1.55;}
.fbi-tags{display:flex;gap:4px;flex-wrap:wrap;margin-top:7px;}
.fbi-tg{padding:2px 8px;border-radius:100px;background:rgba(30,111,255,.1);border:1px solid rgba(30,111,255,.2);font-family:var(--fm);font-size:9px;color:var(--a2);}
.fb-img-prev{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;}
.fb-pimg{width:60px;height:60px;border-radius:8px;object-fit:cover;border:1px solid var(--b);}

/* ════ FEATURES ROW ════ */
.features-row{padding:48px 48px;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:20px;background:var(--bg2);}
.feat-card{padding:22px 18px;background:var(--g);border:1px solid var(--b);border-radius:var(--r2);text-align:center;transition:all .35s;position:relative;overflow:hidden;}
.feat-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:var(--agb);background-size:200%;animation:gAnim 4s ease infinite;opacity:0;transition:opacity .35s;}
.feat-card:hover{transform:translateY(-5px);box-shadow:0 18px 45px rgba(0,0,0,.5);border-color:rgba(30,111,255,.2);}
.feat-card:hover::before{opacity:1;}
.feat-ico{font-size:32px;display:block;margin-bottom:10px;transition:transform .35s;}
.feat-card:hover .feat-ico{transform:scale(1.2) rotate(-5deg);}
.feat-title{font-family:'Algerian','Palatino Linotype',serif;font-size:14px;font-weight:800;margin-bottom:5px;}
.feat-desc{font-family:var(--fm);font-size:11px;color:var(--tx2);line-height:1.65;}

/* ════ CONTACT ════ */
.cgr{display:grid;grid-template-columns:1fr 340px;gap:24px;}
.cfrm{background:var(--bg3);border:1px solid var(--b);border-radius:var(--r2);padding:22px;}
.cfrm-tit{font-family:'Algerian','Palatino Linotype',serif;font-size:18px;font-weight:900;margin-bottom:16px;}
.cinf{background:var(--bg3);border:1px solid var(--b);border-radius:var(--r2);padding:18px;display:flex;flex-direction:column;gap:13px;}
.ci{display:flex;align-items:flex-start;gap:10px;}
.ci-ico{width:32px;height:32px;border-radius:8px;background:rgba(30,111,255,.12);display:flex;align-items:center;justify-content:center;color:var(--a2);font-size:13px;flex-shrink:0;}
.ci-lbl{font-family:var(--fm);font-size:9px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:var(--tx3);}
.ci-val{font-family:var(--fm);font-size:11.5px;color:var(--tx);font-weight:600;margin-top:1px;}

/* ════ FORMS ════ */
.frow{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
.fg{margin-bottom:11px;}
.flbl{font-family:var(--fm);font-size:9.5px;font-weight:800;color:var(--tx3);letter-spacing:.8px;text-transform:uppercase;display:block;margin-bottom:5px;}
.finp{width:100%;padding:9px 12px;border-radius:var(--r);border:1.5px solid var(--b2);background:var(--g2);color:var(--tx);font-family:var(--fm);font-size:12px;outline:none;transition:border-color .2s;}
.finp:focus{border-color:rgba(30,111,255,.45);}
.finp option{background:var(--bg3);}
.fbtn{width:100%;padding:13px;border-radius:var(--r);border:none;background:var(--agb);background-size:200%;animation:gAnim 4s ease infinite;color:#fff;font-family:var(--fm);font-size:11px;font-weight:800;cursor:pointer;transition:filter .2s;letter-spacing:.5px;}
.fbtn:hover{filter:brightness(1.1);}
.pw-wrap{position:relative;}
.pw-eye{position:absolute;right:9px;top:50%;transform:translateY(-50%);border:none;background:transparent;color:var(--tx3);cursor:pointer;font-size:12px;}

/* ════ FOOTER ════ */
footer{background:linear-gradient(180deg,var(--bg) 0%,#00050f 100%);border-top:1px solid rgba(30,111,255,.15);position:relative;overflow:hidden;}
footer::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:var(--ag2);background-size:200%;animation:gAnim 4s ease infinite;}
.ft-newsletter{padding:28px 36px;border-top:1px solid var(--b);display:flex;align-items:center;gap:24px;flex-wrap:wrap;}
.ft-nl-tit{font-family:'Algerian','Palatino Linotype',serif;font-size:15px;font-weight:800;margin-bottom:4px;}
.ft-nl-sub{font-family:var(--fm);font-size:12px;color:var(--tx2);}
.ft-nl-form{display:flex;gap:8px;flex:1;min-width:260px;}
.ft-nl-inp{flex:1;padding:10px 14px;border-radius:var(--r);border:1.5px solid var(--b2);background:var(--g2);color:var(--tx);font-family:var(--fm);font-size:12px;outline:none;transition:border-color .2s;}
.ft-nl-inp:focus{border-color:rgba(30,111,255,.45);}
.ft-nl-btn{padding:10px 20px;border-radius:var(--r);background:var(--agb);background-size:200%;animation:gAnim 4s ease infinite;border:none;color:#fff;font-family:var(--fm);font-weight:800;font-size:10px;cursor:pointer;transition:filter .2s;white-space:nowrap;}
.ft-nl-btn:hover{filter:brightness(1.1);}
.ft-apps{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;}
.ft-app-b{display:flex;align-items:center;gap:7px;padding:7px 13px;border:1.5px solid var(--b2);border-radius:var(--r);background:var(--g);cursor:pointer;transition:all .2s;font-family:var(--fm);}
.ft-app-b:hover{border-color:var(--a);background:rgba(30,111,255,.06);transform:translateY(-2px);}
.ft-app-b i{font-size:15px;}
.ft-app-txt{font-family:var(--fm);font-size:8px;color:var(--tx3);font-weight:700;text-transform:uppercase;letter-spacing:1px;}
.ft-app-name{font-family:'Algerian','Palatino Linotype',serif;font-size:11px;font-weight:800;color:var(--tx);}
.ft-gr{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:28px;padding:32px 36px 22px;}
.ft-brand-name{font-family:'Algerian','Palatino Linotype',serif;font-size:16px;font-weight:900;background:var(--ag);background-size:300%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:gAnim 4s ease infinite;letter-spacing:2px;}
.ft-brand-sub{font-family:var(--fm);font-size:10px;color:var(--tx3);margin-top:2px;}
.ft-desc{font-family:var(--fm);font-size:11px;color:var(--tx2);line-height:1.7;margin:12px 0;}
.ft-soc{display:flex;gap:8px;}
.soc-b{width:34px;height:34px;border-radius:9px;border:1.5px solid var(--b2);background:var(--g);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .25s;font-size:13px;}
.soc-b:hover{transform:translateY(-3px);border-color:rgba(30,111,255,.4);color:var(--a2);}
.ft-col-tit{font-family:'Algerian','Palatino Linotype',serif;font-size:13px;font-weight:900;margin-bottom:12px;}
.ft-links{display:flex;flex-direction:column;gap:8px;}
.ft-lnk{display:flex;align-items:center;gap:7px;font-family:var(--fm);font-size:11px;color:var(--tx2);cursor:pointer;transition:all .2s;padding-left:0;}
.ft-lnk:hover{padding-left:5px;color:var(--a2);}
.ft-lnk i{font-size:9px;color:var(--tx3);}
.ft-stats{display:flex;justify-content:space-around;padding:20px 36px;border-top:1px solid var(--b);flex-wrap:wrap;gap:16px;}
.fts{text-align:center;transition:transform .3s;}
.fts:hover{transform:translateY(-4px);}
.fts-v{font-family:'Algerian','Palatino Linotype',serif;font-size:26px;background:var(--ag);background-size:300%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:gAnim 5s ease infinite;}
.fts-l{font-family:var(--fm);font-size:8.5px;color:var(--tx3);text-transform:uppercase;letter-spacing:2px;margin-top:2px;}
.ft-bot{display:flex;align-items:center;justify-content:space-between;padding:14px 36px;border-top:1px solid var(--b);flex-wrap:wrap;gap:8px;}
.ft-copy{font-family:var(--fm);font-size:10.5px;color:var(--tx3);}
.ft-bdgs{display:flex;gap:8px;}
.ft-bdg{padding:4px 10px;border-radius:100px;border:1px solid var(--b);font-family:var(--fm);font-size:9px;color:var(--tx3);}
.ft-logo-row{display:flex;align-items:center;gap:9px;margin-bottom:6px;}

/* ════ TOAST ════ */
.toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(20px);background:var(--bg4);border:1px solid var(--b2);border-radius:100px;padding:10px 20px;font-family:var(--fm);font-size:12px;font-weight:700;box-shadow:var(--s1);z-index:9999;display:flex;align-items:center;gap:8px;opacity:0;transition:all .3s;pointer-events:none;backdrop-filter:blur(16px);white-space:nowrap;}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0);}
.toast.success{border-color:rgba(34,197,94,.35);color:#22c55e;}
.toast.error{border-color:rgba(255,59,92,.35);color:#ff3b5c;}
.toast.info{border-color:rgba(30,111,255,.35);color:var(--a2);}

/* ════ SEARCH OVERLAY ════ */
.so{position:fixed;inset:0;background:rgba(1,8,18,.98);z-index:9000;backdrop-filter:blur(18px);display:none;overflow-y:auto;flex-direction:column;}
.so.on{display:flex;}
.so-top{padding:18px 28px;background:rgba(1,8,18,.98);border-bottom:1px solid var(--b);position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:12px;}
.so-si{flex:1;display:flex;align-items:center;gap:9px;background:var(--g2);border:2px solid var(--b2);border-radius:12px;padding:0 14px;height:46px;}
.so-si i{color:var(--tx3);font-size:14px;}
.so-si input{flex:1;background:transparent;border:none;outline:none;color:var(--tx);font-family:var(--fm);font-size:13px;}
.so-cl{padding:8px 18px;border-radius:100px;border:1.5px solid var(--b2);background:transparent;color:var(--tx2);font-family:var(--fm);font-size:10px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:6px;transition:all .2s;}
.so-cl:hover{background:rgba(255,59,92,.1);color:var(--red);border-color:rgba(255,59,92,.3);}
.so-body{padding:22px 28px;}
.so-tit{font-family:'Algerian','Palatino Linotype',serif;font-size:22px;font-weight:900;margin-bottom:8px;}
.so-tit em{font-style:italic;background:var(--ag);background-size:300%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:gAnim 5s ease infinite;}
.so-cnt{font-family:var(--fm);font-size:11px;color:var(--tx3);margin-bottom:12px;}
.so-fs{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:18px;}
.sof{padding:5px 13px;border-radius:100px;border:1.5px solid var(--b);background:transparent;color:var(--tx2);font-family:var(--fm);font-size:9.5px;font-weight:800;cursor:pointer;transition:all .18s;}
.sof.on{background:rgba(30,111,255,.12);border-color:rgba(30,111,255,.4);color:var(--a2);}
.so-none{text-align:center;padding:60px;color:var(--tx2);}
.so-none .ico{font-size:50px;margin-bottom:12px;}
.so-none h3{font-family:'Algerian','Palatino Linotype',serif;font-size:20px;margin-bottom:6px;}
.so-none p{font-family:var(--fm);font-size:12px;color:var(--tx3);}

/* ════ MODALS ════ */
.modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:9500;display:none;align-items:center;justify-content:center;backdrop-filter:blur(12px);padding:20px;}
.modal-bg.on{display:flex;}
.mbox{background:var(--bg2);border:1.5px solid var(--b2);border-radius:var(--r3);width:100%;max-width:580px;max-height:90vh;overflow-y:auto;box-shadow:var(--s2);}
.mbox::-webkit-scrollbar{width:3px;}
.mbox-tp{position:relative;}
.mhd{display:flex;align-items:flex-start;justify-content:space-between;padding:18px 18px 10px;}
.mtit{font-family:'Algerian','Palatino Linotype',serif;font-size:20px;font-weight:900;}
.msub{font-family:var(--fm);font-size:12px;color:var(--tx2);margin-top:3px;}
.mbody{padding:18px;}
.mx{width:32px;height:32px;border-radius:9px;border:1.5px solid var(--b2);background:var(--g);color:var(--tx2);font-size:13px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .2s;flex-shrink:0;}
.mx:hover{background:rgba(255,59,92,.15);color:var(--red);border-color:rgba(255,59,92,.3);}

/* Service modal */
.svc-hero{width:100%;height:220px;object-fit:cover;}
.svc-top{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:10px;}
.svc-cbdg{padding:4px 10px;border-radius:100px;background:rgba(30,111,255,.12);border:1px solid rgba(30,111,255,.25);font-family:var(--fm);font-size:9px;font-weight:800;color:var(--a2);}
.svc-tit{font-family:'Algerian','Palatino Linotype',serif;font-size:20px;font-weight:900;margin-bottom:10px;}
.svc-meta-row{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;}
.svc-mi{display:flex;align-items:center;gap:5px;font-family:var(--fm);font-size:10px;color:var(--tx2);}
.svc-mi i{color:var(--a2);}
.svc-strs{color:var(--a2);}
.svc-desc{font-family:var(--fm);font-size:12px;color:var(--tx2);line-height:1.7;margin-bottom:13px;}
.svc-ig{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;}
.svc-it{background:var(--g);border-radius:var(--r);padding:9px 11px;}
.svc-it label{font-family:var(--fm);font-size:8px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:var(--tx3);display:block;margin-bottom:2px;}
.svc-it span{font-family:var(--fm);font-size:11.5px;font-weight:700;}
.svc-map{border-radius:var(--r);overflow:hidden;margin-bottom:13px;}
.svc-acts{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:13px;}
.svc-ab{flex:1;padding:10px;border-radius:var(--r);border:none;font-family:var(--fm);font-size:10px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;transition:filter .2s;}
.svc-ab.pr{background:var(--agb);background-size:200%;animation:gAnim 4s ease infinite;color:#fff;}
.svc-ab.se{background:rgba(30,111,255,.1);border:1.5px solid rgba(30,111,255,.3);color:var(--a2);}
.svc-ab.gr{background:rgba(34,197,94,.1);border:1.5px solid rgba(34,197,94,.3);color:#22c55e;}
.svc-ab:hover{filter:brightness(1.1);}
.svc-qr{display:flex;gap:16px;align-items:flex-start;background:var(--g);border-radius:var(--r);padding:14px;margin-bottom:14px;}
.svc-qr-tit{font-family:var(--fm);font-size:12px;font-weight:800;margin-bottom:4px;}
.svc-qr-sub{font-family:var(--fm);font-size:9.5px;color:var(--tx3);line-height:1.55;margin-bottom:8px;}
.svc-qr-btns{display:flex;gap:6px;flex-wrap:wrap;}
.svc-qr-btn{padding:5px 11px;border-radius:100px;border:1.5px solid var(--b2);background:var(--g);color:var(--tx2);font-family:var(--fm);font-size:9px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:5px;transition:all .18s;}
.svc-qr-btn:hover{border-color:rgba(30,111,255,.35);color:var(--a2);}
.svc-sec-tit{font-family:'Algerian','Palatino Linotype',serif;font-size:14px;font-weight:800;margin-bottom:10px;}
.svc-rb{display:flex;gap:14px;margin-bottom:14px;}
.svc-rb-score{text-align:center;flex-shrink:0;}
.svc-rb-big{font-family:'Algerian','Palatino Linotype',serif;font-size:36px;font-weight:900;background:var(--ag);background-size:300%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:gAnim 5s ease infinite;}
.svc-rb-strs{color:var(--a2);font-size:14px;}
.svc-rb-cnt{font-family:var(--fm);font-size:9px;color:var(--tx3);margin-top:2px;}
.svc-rb-bars{flex:1;display:flex;flex-direction:column;gap:5px;}
.svc-rbar{display:flex;align-items:center;gap:7px;}
.svc-rbar-l{font-family:var(--fm);font-size:9.5px;color:var(--tx3);width:20px;flex-shrink:0;}
.svc-rbar-tr{flex:1;height:7px;background:var(--g2);border-radius:100px;overflow:hidden;}
.svc-rbar-f{height:100%;background:var(--agb);border-radius:100px;}
.svc-rbar-c{font-family:var(--fm);font-size:9px;color:var(--tx3);width:18px;text-align:right;flex-shrink:0;}
.cmt{display:flex;gap:10px;margin-bottom:11px;padding-bottom:11px;border-bottom:1px solid var(--b);}
.cmt:last-child{border-bottom:none;}
.cmt-av{width:30px;height:30px;border-radius:8px;background:var(--agb);display:flex;align-items:center;justify-content:center;font-family:var(--fm);font-size:10px;font-weight:800;color:#fff;flex-shrink:0;}
.cmt-name{font-family:var(--fm);font-size:11.5px;font-weight:800;}
.cmt-verif{font-family:var(--fm);font-size:9px;color:var(--grn);margin-left:6px;}
.cmt-strs{color:var(--a2);font-size:11px;margin-left:6px;}
.cmt-date{font-family:var(--fm);font-size:9px;color:var(--tx3);margin-left:8px;}
.cmt-txt{font-family:var(--fm);font-size:11px;color:var(--tx2);margin-top:3px;line-height:1.55;}
.rev-ta{width:100%;padding:10px 13px;border-radius:var(--r);border:1.5px solid var(--b2);background:var(--g2);color:var(--tx);font-family:var(--fm);font-size:11.5px;outline:none;resize:none;margin-bottom:9px;transition:border-color .2s;}
.rev-ta:focus{border-color:rgba(30,111,255,.4);}
.rev-foot{display:flex;align-items:center;gap:10px;}
.stp{display:flex;gap:4px;}
.stp i{font-size:18px;cursor:pointer;transition:color .15s;}
.rev-sub{padding:8px 18px;border-radius:100px;border:none;background:var(--agb);background-size:200%;animation:gAnim 4s ease infinite;color:#fff;font-family:var(--fm);font-size:10px;font-weight:800;cursor:pointer;margin-left:auto;transition:filter .2s;}

/* Auth */
.auth-wrap{position:relative;overflow:hidden;animation:zoomIn .3s ease both;}
.auth-tabrow{display:flex;border-bottom:1px solid var(--b);padding:0 18px;}
.atab{flex:1;padding:11px;border:none;background:transparent;color:var(--tx2);font-family:var(--fm);font-size:11.5px;font-weight:800;cursor:pointer;transition:color .2s;position:relative;}
.atab.on{color:var(--a2);}
.atab.on::after{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:var(--agb);background-size:200%;animation:gAnim 4s ease infinite;}
.auth-logo-row{display:flex;align-items:center;gap:8px;margin-bottom:8px;}
.auth-brand-nm{font-family:'Algerian','Palatino Linotype',serif;font-size:13px;font-weight:900;color:var(--a2);}
.g-btn{width:100%;padding:11px;border-radius:var(--r);border:1.5px solid #dadce0;background:#fff;font-family:sans-serif;font-size:12px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:9px;color:#202124;margin-bottom:12px;transition:background .15s;}
.g-btn:hover{background:#f8f9fa;}
.gdiv{text-align:center;font-family:var(--fm);font-size:10.5px;color:var(--tx3);margin-bottom:12px;position:relative;}
.gdiv::before,.gdiv::after{content:'';position:absolute;top:50%;width:35%;height:1px;background:var(--b);}
.gdiv::before{left:0;}.gdiv::after{right:0;}
.auth-suc{text-align:center;padding:28px 0;}
.auth-suc .big{font-size:50px;margin-bottom:12px;}
.auth-suc h3{font-family:'Algerian','Palatino Linotype',serif;font-size:22px;font-weight:900;margin-bottom:7px;}
.auth-suc p{font-family:var(--fm);font-size:12px;color:var(--tx2);margin-bottom:18px;}
.auth-suc-btn{padding:11px 28px;border-radius:100px;border:none;background:var(--agb);background-size:200%;animation:gAnim 4s ease infinite;color:#fff;font-family:var(--fm);font-size:11px;font-weight:800;cursor:pointer;}
.auth-ftr{padding:12px 18px;border-top:1px solid var(--b);text-align:center;font-family:var(--fm);font-size:11px;color:var(--tx2);}
.auth-fgt{text-align:right;margin-bottom:8px;}

/* Profile */
.profile-banner{height:78px;background:var(--agb);background-size:200%;animation:gAnim 4s ease infinite;}
.profile-ava-big{width:62px;height:62px;border-radius:14px;background:var(--agb);border:3px solid var(--bg2);display:flex;align-items:center;justify-content:center;font-family:var(--fm);font-size:20px;font-weight:800;color:#fff;position:absolute;bottom:-24px;left:18px;overflow:hidden;}
.profile-body{padding:30px 18px 18px;}
.profile-name{font-family:'Algerian','Palatino Linotype',serif;font-size:18px;font-weight:900;margin-bottom:2px;}
.profile-email{font-family:var(--fm);font-size:11.5px;color:var(--tx2);margin-bottom:14px;}
.profile-stats{display:flex;gap:10px;margin-bottom:16px;}
.pst{flex:1;text-align:center;background:var(--g);border:1px solid var(--b);border-radius:var(--r);padding:9px;}
.pst-v{font-family:'Algerian','Palatino Linotype',serif;font-size:20px;font-weight:900;background:var(--ag);background-size:300%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:gAnim 5s ease infinite;}
.pst-l{font-family:var(--fm);font-size:8.5px;color:var(--tx3);text-transform:uppercase;letter-spacing:1.5px;margin-top:3px;}
.profile-info{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;}
.pi-item{background:var(--g);border-radius:var(--r);padding:9px 11px;}
.pi-lbl{font-family:var(--fm);font-size:8px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:var(--tx3);display:block;margin-bottom:2px;}
.pi-val{font-family:var(--fm);font-size:11.5px;font-weight:700;}
.profile-btns{display:flex;gap:8px;flex-wrap:wrap;}
.pb{flex:1;padding:9px 14px;border-radius:var(--r);border:none;font-family:var(--fm);font-size:10px;font-weight:800;cursor:pointer;transition:filter .2s;min-width:80px;}
.pb.pr{background:var(--agb);background-size:200%;animation:gAnim 4s ease infinite;color:#fff;}
.pb.se{background:var(--g);border:1.5px solid var(--b2);color:var(--tx2);}
.pb.da{background:rgba(255,59,92,.1);border:1.5px solid rgba(255,59,92,.25);color:var(--red);}

/* District modal */
.dm-hero{position:relative;height:180px;overflow:hidden;}
.dm-hero img{width:100%;height:100%;object-fit:cover;filter:brightness(.5) hue-rotate(200deg);}
.dm-ov{position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(1,8,18,.9));}
.dm-close{position:absolute;top:12px;right:12px;}
.dm-bh{position:absolute;bottom:0;left:0;right:0;padding:14px;}
.dm-tit{font-family:'Algerian','Palatino Linotype',serif;font-size:22px;font-weight:900;color:#fff;}
.dm-info{font-family:var(--fm);font-size:10px;color:rgba(255,255,255,.6);margin-top:3px;}
.dm-body{padding:14px;}
.dm-stat{background:var(--g);border:1px solid var(--b);border-radius:var(--r);padding:10px 13px;}
.dms-l{font-family:var(--fm);font-size:8px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:var(--tx3);}
.dms-v{font-family:'Algerian','Palatino Linotype',serif;font-size:18px;font-weight:900;color:var(--a2);margin-top:2px;}

/* Verify modal */
.verify-title{font-family:'Algerian','Palatino Linotype',serif;font-size:18px;font-weight:900;margin-bottom:6px;}
.verify-sub{font-family:var(--fm);font-size:12px;color:var(--tx2);margin-bottom:20px;line-height:1.6;}
.code-inputs{display:flex;gap:8px;justify-content:center;margin-bottom:16px;}
.code-in{width:44px;height:52px;border-radius:10px;border:2px solid var(--b2);background:var(--g2);color:var(--tx);font-family:var(--fm);font-size:22px;font-weight:900;text-align:center;outline:none;transition:border-color .2s,box-shadow .2s;}
.code-in:focus{border-color:rgba(30,111,255,.5);box-shadow:0 0 0 3px rgba(30,111,255,.08);}
.verify-check-btn{width:100%;padding:12px;border-radius:var(--r);background:var(--agb);background-size:200%;animation:gAnim 4s ease infinite;border:none;color:#fff;font-family:var(--fm);font-size:11px;font-weight:800;cursor:pointer;margin-bottom:10px;}
.verify-resend{font-family:var(--fm);font-size:11px;color:var(--tx3);}
.verify-timer{color:var(--a);font-weight:800;}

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

/* ════ ANIMATIONS ════ */
@keyframes zoomIn{from{opacity:0;transform:scale(.88)}to{opacity:1;transform:scale(1)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.rv{opacity:0;transform:translateY(24px);transition:opacity .55s ease,transform .55s ease;}
.rv.vis{opacity:1;transform:translateY(0);}

/* ════ RESPONSIVE ════ */
@media(max-width:900px){
  .sb{transform:translateX(-100%);}
  .sb.open{transform:translateX(0);}
  .main{margin-left:0;}
  .ham{display:flex!important;}
  .nlay{grid-template-columns:1fr;}
  .cgr{grid-template-columns:1fr;}
  .ft-gr{grid-template-columns:1fr 1fr;}
  .fb-grid{grid-template-columns:1fr;}
  .hero{padding:80px 22px 60px;}
  .sec{padding:38px 22px;}
  .stats-banner{padding:24px 18px;}
  .frow{grid-template-columns:1fr;}
}
@media(max-width:600px){
  .h-tit{font-size:28px;}
  .ft-gr{grid-template-columns:1fr;}
  .dgr{grid-template-columns:repeat(auto-fill,minmax(130px,1fr));}
}
</style>