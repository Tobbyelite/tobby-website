import { useState } from "react";
import {
  Home, Compass, PlusSquare, MessageCircle, UserRound, Bell, Crown,
  Heart, MessageSquare, Share2, Search, Menu, X, Moon, Sun, Play,
  Sparkles, ShieldCheck, BarChart3, Video, LockKeyhole, Check
} from "lucide-react";
import { supabase, backendConfigured } from "./supabase";

const sampleVideos = [
  { id: 1, creator: "Tobby Studio", handle: "@tobbystudio", caption: "Your next favourite creative space. Welcome to TØBBY.", tag: "CREATOR SPOTLIGHT", art: "studio", likes: "12.8K", sound: "Original sound" },
  { id: 2, creator: "The Beautiful Game", handle: "@thebeautifulgame", caption: "Big moments. Beautiful football. ⚽", tag: "SPORT", art: "football", likes: "8,420", sound: "Matchday energy" },
  { id: 3, creator: "Daily Frames", handle: "@dailyframes", caption: "Find a little inspiration in the everyday.", tag: "LIFESTYLE", art: "sunset", likes: "5,106", sound: "Slow motion" }
];

function App() {
  const [active, setActive] = useState("For You");
  const [page, setPage] = useState("Home");
  const [dark, setDark] = useState(true);
  const [liked, setLiked] = useState([]);
  const [following, setFollowing] = useState([]);
  const [modal, setModal] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [notice, setNotice] = useState("");
  const [premium, setPremium] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  async function authenticate(e) {
    e.preventDefault();
    if (!supabase) {
      setNotice("Connect Supabase in .env.local to enable real accounts. This preview does not create accounts.");
      return;
    }
    try {
      if (modal === "signup") {
        const { error } = await supabase.auth.signUp({ email, password, options: { data: { username } } });
        if (error) throw error;
        setNotice("Account request submitted. Check your email if confirmation is enabled.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setNotice("You're signed in.");
        setModal("");
      }
    } catch (err) { setNotice(err.message); }
  }

  const nav = [
    ["Home", Home], ["Explore", Compass], ["Upload", PlusSquare],
    ["Messages", MessageCircle], ["Profile", UserRound]
  ];

  return (
    <div className={dark ? "app dark" : "app light"}>
      <header className="topbar">
        <button className="icon-btn mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">{menuOpen ? <X/> : <Menu/>}</button>
        <button className="brand" onClick={() => setPage("Home")} aria-label="Tobby home">
          <span className="brand-mark">T</span><span>TØBBY</span>
        </button>
        <div className="search"><Search size={17}/><input placeholder="Search creators, sounds and videos"/></div>
        <div className="top-actions">
          <button className="icon-btn" aria-label="Notifications" onClick={() => setPage("Notifications")}><Bell/></button>
          <button className="icon-btn" aria-label="Toggle theme" onClick={() => setDark(!dark)}>{dark ? <Sun/> : <Moon/>}</button>
          <button className="button button-quiet" onClick={() => {setModal("login");setNotice("");}}>Log in</button>
          <button className="button button-primary" onClick={() => {setModal("signup");setNotice("");}}>Join TØBBY</button>
        </div>
      </header>

      <div className="layout">
        <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
          <div className="side-label">MENU</div>
          {nav.map(([label, Icon]) => (
            <button key={label} className={`nav-item ${page === label ? "selected" : ""}`} onClick={() => {setPage(label);setMenuOpen(false);}}>
              <Icon size={19}/><span>{label}</span>{label === "Upload" && <span className="nav-plus">+</span>}
            </button>
          ))}
          <div className="side-divider"/>
          <div className="side-label">YOUR SPACE</div>
          <button className={`nav-item ${page === "Notifications" ? "selected" : ""}`} onClick={() => setPage("Notifications")}><Bell size={19}/>Notifications</button>
          <button className={`nav-item ${page === "Premium" ? "selected" : ""}`} onClick={() => setPage("Premium")}><Crown size={19}/>TØBBY Elite<span className="tiny-pro">PRO</span></button>
          <div className="sidebar-bottom">
            <div className="mini-card"><div className="crown-orb"><Crown size={19}/></div><b>Unlock more with Elite</b><p>Stand out, create more and enjoy TØBBY.</p><button className="button button-primary full" onClick={() => setPage("Premium")}>Explore Elite</button></div>
            <p className="legal">About · Community · Safety<br/>© 2026 TØBBY</p>
          </div>
        </aside>

        <main className="main">
          {page === "Home" && <>
            <div className="page-heading"><div><div className="eyebrow">THE WORLD OF SHORT VIDEO</div><h1>Discover <span>what moves you.</span></h1><p>Fresh creativity from the TØBBY community.</p></div><button className="button button-outline" onClick={() => setPage("Explore")}><Compass size={16}/> Explore</button></div>
            <div className="feed-tabs"><button className={active === "For You" ? "tab active" : "tab"} onClick={() => setActive("For You")}>For You</button><button className={active === "Following" ? "tab active" : "tab"} onClick={() => setActive("Following")}>Following</button></div>
            <div className="feed">
              {sampleVideos.filter((v, i) => active === "For You" || following.includes(v.id)).map((video, i) => (
                <article className="video-card" key={video.id}>
                  <div className={`video-art ${video.art}`}>
                    <div className="art-top"><span className="live-tag"><span/> FEATURED</span><span className="art-duration">00:24</span></div>
                    <div className="art-center"><div className="play-circle"><Play fill="currentColor" size={22}/></div><span>{video.tag}</span></div>
                    <div className="art-bottom"><span>VIDEO PREVIEW</span><span className="sound-label">♫ {video.sound}</span></div>
                  </div>
                  <div className="video-info">
                    <div className="creator-row"><div className="avatar">{video.creator.slice(0,1)}</div><div className="creator-meta"><b>{video.creator}</b><span>{video.handle}</span></div><button className={`follow ${following.includes(video.id) ? "is-following" : ""}`} onClick={() => setFollowing(old => old.includes(video.id) ? old.filter(x => x !== video.id) : [...old, video.id])}>{following.includes(video.id) ? "Following" : "Follow"}</button></div>
                    <p className="caption">{video.caption}</p>
                    <div className="video-actions"><button onClick={() => setLiked(old => old.includes(video.id) ? old.filter(x => x !== video.id) : [...old, video.id])} className={liked.includes(video.id) ? "liked" : ""}><Heart size={18} fill={liked.includes(video.id) ? "currentColor" : "none"}/>{liked.includes(video.id) ? "Liked" : video.likes}</button><button onClick={() => setNotice("Comments will be available when the backend is connected.")}><MessageSquare size={18}/> Comment</button><button onClick={() => setNotice("Video sharing will be enabled with published videos.")}><Share2 size={18}/> Share</button></div>
                  </div>
                </article>
              ))}
              {active === "Following" && following.length === 0 && <div className="empty-state">Follow creators to build your own feed.</div>}
            </div>
          </>}

          {page === "Explore" && <section className="simple-page"><div className="eyebrow">FIND YOUR NEXT FAVOURITE</div><h1>Explore <span>TØBBY.</span></h1><p>Discover creators, communities and new ideas.</p><div className="explore-grid"><div className="explore-tile studio"><Sparkles/><b>Creative studio</b></div><div className="explore-tile sport"><Video/><b>Sports & moments</b></div><div className="explore-tile culture"><Compass/><b>Culture & lifestyle</b></div></div></section>}

          {page === "Premium" && <section className="premium-page"><div className="premium-glow"><Crown size={34}/></div><div className="eyebrow">A MORE EXCLUSIVE EXPERIENCE</div><h1>TØBBY <span>ELITE.</span></h1><p className="premium-lead">Your creativity deserves the spotlight.</p><div className="premium-grid">{[["Crown","Elite profile badge","A distinctive membership mark."],["Sparkles","Exclusive profile themes","Make your profile unmistakably yours."],["BarChart3","Creator insights","Understand your content performance."],["Video","Premium creator tools","More ways to express your ideas."],["ShieldCheck","Members-only spaces","Join special creator communities."],["LockKeyhole","Ad-free experience","A cleaner viewing experience."]].map(([ic,title,desc]) => <div className="feature" key={title}><Sparkles size={18}/><b>{title}</b><p>{desc}</p></div>)}</div><div className="plan"><div><span className="eyebrow">ELITE MEMBERSHIP</span><h2>Coming soon</h2><p>Subscriptions and payments will be enabled after secure billing is configured.</p></div><button className="button button-primary" onClick={() => setNotice("Premium checkout is not active yet. No payment has been taken.")}>Notify me</button></div></section>}

          {page === "Upload" && <section className="simple-page"><div className="eyebrow">MAKE SOMETHING GREAT</div><h1>Your next video <span>starts here.</span></h1><div className="upload-box"><PlusSquare size={34}/><h2>Upload a video</h2><p>Video publishing becomes available after secure storage and upload rules are configured.</p><button className="button button-primary" onClick={() => setNotice("Uploads are not connected yet. We will enable them after storage setup.")}>Upload coming soon</button></div></section>}
          {page === "Messages" && <section className="simple-page"><div className="eyebrow">STAY CONNECTED</div><h1>Your conversations.</h1><div className="empty-panel"><MessageCircle size={30}/><h2>Messages are getting ready.</h2><p>Private messaging will be enabled after Supabase authentication and access policies are configured.</p></div></section>}
          {page === "Profile" && <section className="simple-page"><div className="eyebrow">YOUR CREATOR IDENTITY</div><h1>Your <span>profile.</span></h1><div className="empty-panel"><div className="avatar large">T</div><h2>Welcome to TØBBY</h2><p>Sign in to create and manage your profile, follow creators and share videos.</p><button className="button button-primary" onClick={() => setModal("signup")}>Create your account</button></div></section>}
          {page === "Notifications" && <section className="simple-page"><div className="eyebrow">WHAT'S HAPPENING</div><h1>Notifications.</h1><div className="empty-panel"><Bell size={30}/><h2>You're all caught up.</h2><p>Likes, follows and activity alerts will appear here.</p></div></section>}
        </main>

        <aside className="rightbar">
          <div className="right-card"><div className="right-title">TRENDING ON TØBBY <Sparkles size={15}/></div>{["Creator spotlight","Football culture","Daily inspiration","Music & sound"].map((x,i)=><div className="trend" key={x}><span>0{i+1}</span><b>{x}</b></div>)}</div>
          <div className="right-card elite-card"><div className="elite-icon"><Crown size={21}/></div><div className="eyebrow">THE INNER CIRCLE</div><h3>Make your mark.</h3><p>Explore a more exclusive TØBBY experience.</p><button className="button button-primary full" onClick={() => setPage("Premium")}>Discover Elite</button></div>
          <div className="backend-note"><span className={backendConfigured ? "status-dot good" : "status-dot"}/>{backendConfigured ? "Backend credentials detected" : "Preview mode · Backend not connected"}</div>
        </aside>
      </div>

      {notice && <div className="toast" role="status">{notice}<button onClick={() => setNotice("")}><X size={15}/></button></div>}

      {modal && <div className="modal-backdrop" onClick={() => setModal("")}><form className="auth-modal" onSubmit={authenticate} onClick={e => e.stopPropagation()}><button type="button" className="modal-close" onClick={() => setModal("")}><X/></button><div className="brand modal-brand"><span className="brand-mark">T</span><span>TØBBY</span></div><div className="eyebrow">{modal === "signup" ? "JOIN THE COMMUNITY" : "WELCOME BACK"}</div><h2>{modal === "signup" ? "Create your account." : "Good to see you."}</h2><p>{modal === "signup" ? "Start your TØBBY journey." : "Sign in to continue to TØBBY."}</p>{modal === "signup" && <label>Username<input required value={username} onChange={e => setUsername(e.target.value)} placeholder="Choose a username"/></label>}<label>Email address<input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com"/></label><label>Password<input required minLength="8" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 8 characters"/></label><button className="button button-primary full" type="submit">{modal === "signup" ? "Create account" : "Log in"}</button><p className="fine-print">By continuing, you agree to use TØBBY respectfully and follow community safety rules.</p></form></div>}
      <footer className="mobile-footer">{nav.map(([label, Icon]) => <button key={label} onClick={() => setPage(label)} className={page === label ? "on" : ""}><Icon size={19}/><span>{label}</span></button>)}</footer>
    </div>
  );
}

export default App;