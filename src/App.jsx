import { useEffect, useMemo, useState } from 'react'

const ASSETS = './assets'
const RANDOM_USER_API = 'https://randomuser.me/api/?results=40&seed=nmc-community-v2&gender=male&inc=gender,name,picture,dob,nat,login&nat=us,gb,ca,au,mx,br,es,fr'

const navItems = [
  { label: 'Inicio', icon: 'home.svg' },
  { label: 'Recursos', icon: 'recursos_icon.svg' },
  { label: 'Comunidad', icon: 'comunidad_icon.svg' },
  { label: 'Formación', icon: 'formacion_icon.svg' },
]

const availableReactions = ['🔥', '👏', '🫡', '💪', '💚', '🙌', '🚀', '✨', '🌱', '🏆', '🙏', '✅', '🧠', '⚡', '❤️', '🤯']

const resourceGroups = [
  {
    title: 'Apps NM$C',
    items: [
      {
        title: 'Club de Lectura',
        description: 'Un nuevo libro cada 10 días. Únete a leer, conversar y debatir en grupo.',
        icon: 'book.svg',
        tone: '#ECA83E',
        pinned: true,
      },
      {
        title: 'Routine Runner',
        description: 'Cumple tus rutinas diarias en tiempo récord, gana cada día.',
        icon: 'sun.svg',
        tone: '#337FD5',
        pinned: true,
      },
      {
        title: 'Habit Tracker',
        description: 'Obtén rachas de tus hábitos cumplidos cada día.',
        icon: 'fire.svg',
        tone: '#DC454B',
        pinned: false,
      },
    ],
  },
  {
    title: 'Descargables',
    items: [
      {
        title: 'Plantillas de Notion',
        description: 'Plantillas hechas por la comunidad, para la comunidad.',
        icon: 'notion.svg',
        tone: '#8EA0A9',
        pinned: false,
      },
    ],
  },
]

const fallbackProfiles = [
  { name: 'Jhonatan S.', age: 25, flag: '🇨🇴', avatar: 'https://randomuser.me/api/portraits/men/22.jpg' },
  { name: 'Mateo R.', age: 24, flag: '🇦🇷', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { name: 'Lucas P.', age: 28, flag: '🇨🇱', avatar: 'https://randomuser.me/api/portraits/men/75.jpg' },
  { name: 'Andrés G.', age: 29, flag: '🇺🇾', avatar: 'https://randomuser.me/api/portraits/men/12.jpg' },
  { name: 'Nicolás D.', age: 26, flag: '🇨🇴', avatar: 'https://randomuser.me/api/portraits/men/46.jpg' },
  { name: 'Diego F.', age: 27, flag: '🇲🇽', avatar: 'https://randomuser.me/api/portraits/men/40.jpg' },
  { name: 'Isaac A.', age: 23, flag: '🇪🇸', avatar: 'https://randomuser.me/api/portraits/men/18.jpg' },
  { name: 'Tomás V.', age: 21, flag: '🇵🇪', avatar: 'https://randomuser.me/api/portraits/men/54.jpg' },
  { name: 'Bruno C.', age: 29, flag: '🇧🇷', avatar: 'https://randomuser.me/api/portraits/men/71.jpg' },
  { name: 'Emilio N.', age: 20, flag: '🇲🇽', avatar: 'https://randomuser.me/api/portraits/men/60.jpg' },
]

const mockCommenters = [
  { author: 'Luca M.', avatar: 'https://randomuser.me/api/portraits/men/16.jpg' },
  { author: 'Thiago R.', avatar: 'https://randomuser.me/api/portraits/men/28.jpg' },
  { author: 'Martín C.', avatar: 'https://randomuser.me/api/portraits/men/35.jpg' },
  { author: 'Santi P.', avatar: 'https://randomuser.me/api/portraits/men/43.jpg' },
  { author: 'Benjamín L.', avatar: 'https://randomuser.me/api/portraits/men/52.jpg' },
  { author: 'Leo V.', avatar: 'https://randomuser.me/api/portraits/men/61.jpg' },
  { author: 'Tomás G.', avatar: 'https://randomuser.me/api/portraits/men/68.jpg' },
  { author: 'Iván S.', avatar: 'https://randomuser.me/api/portraits/men/77.jpg' },
]

const mockCommentBodies = [
  'Buenísimo hermano.',
  'Eso cuenta muchísimo, sigue así.',
  'Me sirve leer esto hoy.',
  'Pequeño paso, pero bien sólido.',
  'Qué buena forma de encararlo.',
  'Vamos, esa constancia se nota.',
  'Me motivó bastante esto.',
  'Muy real. Un día a la vez.',
  'Bien ahí, sin drama y con foco.',
  'Esa mentalidad cambia todo.',
]

const postTemplates = [
  {
    body: '58 días sin tabaco. Lo dejo por acá para registrar el avance.',
    photo: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=700&q=80',
    reactions: { '🔥': 25, '👏': 12, '🫡': 9, '💪': 5 },
  },
  {
    body: 'Cambié el café de la tarde por una caminata de 20 minutos.',
    photo: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80',
    reactions: { '🔥': 19, '🌱': 11, '👏': 8, '💚': 5 },
  },
  {
    body: 'Día 14 de rutina. No perfecto, pero constante.',
    photo: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=80',
    reactions: { '💪': 33, '🔥': 18, '👏': 15, '🫡': 11 },
  },
  {
    body: 'Dejé una nota visible para recordar por qué empecé.',
    photo: null,
    reactions: { '🧠': 21, '👏': 14, '💚': 7 },
  },
  {
    body: 'Primera semana leyendo antes de dormir.',
    photo: 'https://images.unsplash.com/photo-1528712306091-ed0763094c98?auto=format&fit=crop&w=700&q=80',
    reactions: { '✨': 22, '👏': 18, '🌱': 9, '🧠': 6 },
  },
  {
    body: 'Hoy no salió la rutina completa. Mañana retomo.',
    photo: null,
    reactions: { '🫡': 18, '💚': 17, '👏': 10 },
  },
  {
    body: 'Dejé comida lista para tres días. Me evita decidir con hambre.',
    photo: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=700&q=80',
    reactions: { '✅': 28, '👏': 11, '🔥': 7, '💪': 4 },
  },
  {
    body: 'Corrí cinco minutos más que la semana pasada.',
    photo: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=80',
    reactions: { '🔥': 40, '💪': 20, '👏': 13, '🚀': 8 },
  },
  {
    body: 'Estoy probando empezar por dos minutos. Me ayuda a no negociar tanto.',
    photo: null,
    reactions: { '🧠': 16, '✅': 14, '👏': 8 },
  },
  {
    body: 'Día de descanso. Lo necesitaba.',
    photo: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=700&q=80',
    reactions: { '💚': 24, '🙏': 17, '✨': 12 },
  },
]

const countryFlags = {
  AU: '🇦🇺',
  BR: '🇧🇷',
  CA: '🇨🇦',
  ES: '🇪🇸',
  FR: '🇫🇷',
  GB: '🇬🇧',
  MX: '🇲🇽',
  US: '🇺🇸',
}

function profileToPost(profile, index) {
  const template = postTemplates[index % postTemplates.length]
  const author = typeof profile.name === 'string'
    ? profile.name
    : `${profile.name.first} ${profile.name.last[0]}.`
  const avatar = profile.picture?.medium || profile.avatar

  return {
    id: profile.login?.uuid || `fallback-${index}`,
    author,
    age: profile.dob?.age || profile.age,
    flag: countryFlags[profile.nat] || profile.flag || '🌎',
    avatar,
    body: template.body,
    photo: template.photo || null,
    time: formatMockTime((index + 1) * 47),
    comments: buildMockComments(index),
    selectedReaction: null,
    reactions: template.reactions,
  }
}

function buildFallbackPosts() {
  return fallbackProfiles.map((profile, index) => profileToPost(profile, index))
}

function buildMockComments(postIndex) {
  const commentCount = (postIndex % 5) + 1

  return Array.from({ length: commentCount }, (_, commentIndex) => {
    const commenter = mockCommenters[(postIndex + commentIndex * 2) % mockCommenters.length]
    const body = mockCommentBodies[(postIndex * 3 + commentIndex) % mockCommentBodies.length]

    return {
      id: `mock-comment-${postIndex}-${commentIndex}`,
      author: commenter.author,
      avatar: commenter.avatar,
      body,
      time: formatMockTime((postIndex + commentIndex + 1) * 7),
    }
  })
}

function formatMockTime(minutes) {
  if (minutes < 1) return 'ahora'
  if (minutes < 60) return `${minutes} min`

  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} h`
  if (hours < 48) return 'ayer'

  return `${Math.floor(hours / 24)} d`
}

function getTopReactions(reactions, selectedReaction) {
  const topReactions = Object.entries(reactions)
    .filter(([, count]) => count > 0)
    .sort(([, countA], [, countB]) => countB - countA)
    .slice(0, 3)

  if (!selectedReaction || topReactions.some(([emoji]) => emoji === selectedReaction)) {
    return topReactions
  }

  return [
    ...topReactions.slice(0, 2),
    [selectedReaction, reactions[selectedReaction]],
  ]
}

function SectionTitle({ children }) {
  return (
    <div className="section-heading">
      <h2 className="type-section">{children}</h2>
      <span aria-hidden="true" />
    </div>
  )
}

function Header({ onMenu }) {
  return (
    <header className="app-header">
      <div className="brand">
        <img src={`${ASSETS}/logos/nmc_logo_white.svg`} alt="NM$C" />
        <span className="type-micro">Membresía PRO</span>
      </div>

      <div className="header-actions header-actions--simple">
        <img className="profile-avatar" src={`${ASSETS}/avatars/bellini.jpg`} alt="Perfil de Caesar" />
        <button className="menu-button" type="button" onClick={onMenu} aria-label="Abrir menú">
          <img src={`${ASSETS}/icons/menu.svg`} alt="" />
        </button>
      </div>
    </header>
  )
}

function CourseCard() {
  return (
    <article className="course-card">
      <img src={`${ASSETS}/images/taller1-img-bk.jpg`} alt="Camino iluminado al amanecer" />
      <div className="course-shade" />
      <div className="course-content">
        <span className="type-kicker">Taller</span>
        <h3 className="type-card-title">Cambio de<br />mindset</h3>
        <div className="progress-track" aria-label="Progreso del taller: 58%">
          <span style={{ width: '58%' }} />
        </div>
        <div className="course-footer">
          <strong className="type-action">Progreso: 58%</strong>
          <button className="type-action" type="button">Continuar <span aria-hidden="true">›</span></button>
        </div>
      </div>
    </article>
  )
}

function ResourceTile({ color, icon, children, dashed = false, onClick }) {
  return (
    <button className="resource" type="button" onClick={onClick}>
      <span className={`resource-icon ${dashed ? 'resource-icon--dashed' : ''}`} style={{ backgroundColor: color }}>
        <img src={`${ASSETS}/icons/${icon}`} alt="" />
      </span>
      <span className="resource-label type-label">{children}</span>
    </button>
  )
}

function CommunityPost({ post, onReact, onAddComment }) {
  const [draft, setDraft] = useState('')
  const [customEmoji, setCustomEmoji] = useState('')
  const [commenting, setCommenting] = useState(false)
  const [commentsExpanded, setCommentsExpanded] = useState(false)
  const [reactionPickerOpen, setReactionPickerOpen] = useState(false)
  const topReactions = getTopReactions(post.reactions, post.selectedReaction)
  const visibleComments = commentsExpanded ? post.comments : post.comments.slice(0, 2)
  const hiddenCommentCount = Math.max(post.comments.length - visibleComments.length, 0)

  const submitComment = (event) => {
    event.preventDefault()
    const cleanDraft = draft.trim()
    if (!cleanDraft) return
    onAddComment(post.id, {
      id: `comment-${post.id}-${Date.now()}`,
      author: 'Caesar Bellini',
      avatar: `${ASSETS}/avatars/bellini.jpg`,
      body: cleanDraft,
      time: 'ahora',
    })
    setDraft('')
    setCommenting(false)
  }

  const submitCustomEmoji = (event) => {
    event.preventDefault()
    const cleanEmoji = customEmoji.trim()
    if (!cleanEmoji) return
    onReact(post.id, cleanEmoji)
    setCustomEmoji('')
    setReactionPickerOpen(false)
  }

  return (
    <article className="post-card">
      <header className="post-author">
        <img src={post.avatar} alt={`Avatar de ${post.author}`} />
        <div>
          <strong>{post.author} <span aria-hidden="true">{post.flag}</span></strong>
          <span>{post.age} años · hace {post.time}</span>
        </div>
      </header>

      <p className="post-body">{post.body}</p>
      {post.photo && <img className="post-photo" src={post.photo} alt={`Publicación de ${post.author}`} />}

      <footer className="post-socialbar">
        <div className="reaction-zone">
          <button className={reactionPickerOpen ? 'reaction-add active' : 'reaction-add'} type="button" onClick={() => setReactionPickerOpen((value) => !value)} aria-expanded={reactionPickerOpen} aria-label="Añadir reacción">
            +
          </button>

          <div className="top-reactions" aria-label="Reacciones principales">
            {topReactions.map(([emoji, count]) => (
              <button
                key={emoji}
                className={post.selectedReaction === emoji ? 'top-reaction active' : 'top-reaction'}
                type="button"
                onClick={() => onReact(post.id, emoji)}
                aria-pressed={post.selectedReaction === emoji}
              >
                <span>{emoji}</span>
                <b>{count}</b>
              </button>
            ))}
          </div>
        </div>

        <button className={commenting ? 'comment-trigger active' : 'comment-trigger'} type="button" onClick={() => setCommenting((value) => !value)} aria-expanded={commenting}>
          <span aria-hidden="true" />
          <b>{post.comments.length}</b>
        </button>
      </footer>

      {reactionPickerOpen && (
        <div className="emoji-popover" aria-label="Elegir reacción">
          <div className="emoji-grid">
            {availableReactions.map((emoji) => (
              <button
                key={emoji}
                className={post.selectedReaction === emoji ? 'emoji-option active' : 'emoji-option'}
                type="button"
                onClick={() => { onReact(post.id, emoji); setReactionPickerOpen(false) }}
                aria-pressed={post.selectedReaction === emoji}
              >
                {emoji}
              </button>
            ))}
          </div>
          <form className="custom-emoji-form" onSubmit={submitCustomEmoji}>
            <input
              value={customEmoji}
              placeholder="Otro emoji"
              maxLength={4}
              aria-label="Reaccionar con otro emoji"
              onChange={(event) => setCustomEmoji(event.target.value)}
            />
            <button type="submit">OK</button>
          </form>
        </div>
      )}

      <div className="comments">
        {visibleComments.map((comment) => (
          <article className="comment-item" key={comment.id}>
            <img src={comment.avatar} alt={`Avatar de ${comment.author}`} />
            <div>
              <div className="comment-bubble">
                <strong>{comment.author}</strong>
                <p>{comment.body}</p>
              </div>
              <span>{comment.time} · Me gusta · Responder</span>
            </div>
          </article>
        ))}
        {hiddenCommentCount > 0 && (
          <button className="show-more-comments" type="button" onClick={() => setCommentsExpanded(true)}>
            Ver {hiddenCommentCount} comentario{hiddenCommentCount > 1 ? 's' : ''} más
          </button>
        )}
      </div>

      {commenting && (
        <form className="comment-form" id={`comment-${post.id}`} onSubmit={submitComment}>
          <input
            autoFocus
            aria-label={`Comentar publicación de ${post.author}`}
            value={draft}
            placeholder="Escribe un comentario"
            onChange={(event) => setDraft(event.target.value)}
          />
          <button type="submit">Enviar</button>
        </form>
      )}
    </article>
  )
}

function CommunityComposer({ onPublish }) {
  const [draft, setDraft] = useState('')

  const submitPost = (event) => {
    event.preventDefault()
    const cleanDraft = draft.trim()
    if (!cleanDraft) return
    onPublish(cleanDraft)
    setDraft('')
  }

  return (
    <form className="composer-card" onSubmit={submitPost}>
      <img src={`${ASSETS}/avatars/bellini.jpg`} alt="Caesar Bellini" />
      <div className="composer-body">
        <input
          value={draft}
          placeholder="Comparte algo con la comunidad..."
          aria-label="Comparte algo con la comunidad"
          onChange={(event) => setDraft(event.target.value)}
        />
        <div className="composer-actions" aria-label="Opciones de publicación">
          <button type="button" aria-label="Añadir imagen">
            <span className="composer-icon composer-icon--image" aria-hidden="true" />
          </button>
          <button type="button" aria-label="Añadir emoji">
            <span aria-hidden="true">☺</span>
          </button>
          <button type="submit" disabled={!draft.trim()}>Publicar</button>
        </div>
      </div>
    </form>
  )
}

function CommunityFeed({ posts, loading, onReact, onAddComment, onPublish }) {
  return (
    <section className="community-section" id="community-feed">
      <SectionTitle>Comunidad</SectionTitle>
      <div className="feed-shell reveal-stack">
        <CommunityComposer onPublish={onPublish} />
        {loading && <p className="feed-loading type-caption">Cargando publicaciones...</p>}

        <div className="feed-list reveal-list">
          {posts.map((post) => (
            <CommunityPost
              key={post.id}
              post={post}
              onReact={onReact}
              onAddComment={onAddComment}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function PinIcon({ active }) {
  return <span className={active ? 'pin-icon active' : 'pin-icon'} aria-hidden="true" />
}

function ResourceListCard({ item, onClick }) {
  return (
    <button className="resource-list-card" type="button" onClick={() => onClick(item.title)}>
      <span className="resource-list-icon" style={{ backgroundColor: item.tone }}>
        <img src={`${ASSETS}/icons/${item.icon}`} alt="" />
      </span>
      <span className="resource-list-copy">
        <strong>{item.title}</strong>
        <span>{item.description}</span>
      </span>
      <PinIcon active={item.pinned} />
    </button>
  )
}

function ResourcesPage({ onResourceClick }) {
  return (
    <section className="resources-page reveal-stack" aria-labelledby="resources-page-title">
      <div className="page-hero">
        <h1 id="resources-page-title">Recursos</h1>
        <p>Aquí encontrarás todas las herramientas y mini-apps que te acompañarán en todo tu camino.</p>
      </div>

      {resourceGroups.map((group) => (
        <section className="resources-group" key={group.title}>
          <SectionTitle>{group.title}</SectionTitle>
          <div className="resource-list reveal-list">
            {group.items.map((item) => (
              <ResourceListCard key={item.title} item={item} onClick={onResourceClick} />
            ))}
          </div>
        </section>
      ))}

      <p className="resources-note">Estamos desarrollando más recursos para la comunidad, atento.</p>
    </section>
  )
}

function BottomNavigation({ active, onChange }) {
  return (
    <nav className="bottom-nav" aria-label="Navegación principal">
      {navItems.map((item) => (
        <button
          key={item.label}
          type="button"
          className={active === item.label ? 'active' : ''}
          onClick={() => onChange(item.label)}
          aria-current={active === item.label ? 'page' : undefined}
        >
          <span className="nav-icon"><img src={`${ASSETS}/icons/${item.icon}`} alt="" /></span>
          <span className="type-nav">{item.label}</span>
        </button>
      ))}
    </nav>
  )
}

function MenuDrawer({ open, onClose }) {
  if (!open) return null

  return (
    <div className="drawer-backdrop" role="presentation" onClick={onClose}>
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Menú" onClick={(event) => event.stopPropagation()}>
        <button type="button" className="drawer-close" onClick={onClose} aria-label="Cerrar menú">×</button>
        <img src={`${ASSETS}/logos/nmc_logo_white.svg`} alt="NM$C" />
        <p>Tu espacio para avanzar, aprender y conectar.</p>
        <button type="button">Mi perfil</button>
        <button type="button">Configuración</button>
        <button type="button">Cerrar sesión</button>
      </aside>
    </div>
  )
}

function App() {
  const fallbackPosts = useMemo(() => buildFallbackPosts(), [])
  const [activeNav, setActiveNav] = useState('Inicio')
  const [menuOpen, setMenuOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const [posts, setPosts] = useState(fallbackPosts)
  const [loadingPeople, setLoadingPeople] = useState(true)

  useEffect(() => {
    let ignore = false

    fetch(RANDOM_USER_API)
      .then((response) => {
        if (!response.ok) throw new Error('No se pudo cargar la comunidad')
        return response.json()
      })
      .then((data) => {
        if (ignore || !Array.isArray(data.results)) return
        const filteredProfiles = data.results
          .filter((profile) => profile.gender === 'male' && profile.dob?.age >= 18 && profile.dob?.age <= 29)
          .slice(0, 10)
        const remotePosts = filteredProfiles.map((profile, index) => profileToPost(profile, index))
        setPosts([...remotePosts, ...fallbackPosts.slice(remotePosts.length)].slice(0, 10))
      })
      .catch(() => {
        if (!ignore) setPosts(fallbackPosts)
      })
      .finally(() => {
        if (!ignore) setLoadingPeople(false)
      })

    return () => {
      ignore = true
    }
  }, [fallbackPosts])

  const notify = (message) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 1800)
  }

  const updatePost = (postId, updater) => {
    setPosts((currentPosts) => currentPosts.map((post) => (post.id === postId ? updater(post) : post)))
  }

  const handleReact = (postId, reaction) => {
    updatePost(postId, (post) => {
      const nextReactions = { ...post.reactions }
      const previousReaction = post.selectedReaction

      if (previousReaction === reaction) {
        nextReactions[reaction] = Math.max((nextReactions[reaction] || 1) - 1, 0)
        return { ...post, selectedReaction: null, reactions: nextReactions }
      }

      if (previousReaction) nextReactions[previousReaction] = Math.max((nextReactions[previousReaction] || 1) - 1, 0)
      nextReactions[reaction] = (nextReactions[reaction] || 0) + 1
      return { ...post, selectedReaction: reaction, reactions: nextReactions }
    })
  }

  const handleAddComment = (postId, comment) => {
    updatePost(postId, (post) => ({ ...post, comments: [...post.comments, comment] }))
    notify('Comentario publicado')
  }

  const handlePublishPost = (body) => {
    const newPost = {
      id: `bellini-${Date.now()}`,
      author: 'Caesar Bellini',
      age: 29,
      flag: '🇦🇷',
      avatar: `${ASSETS}/avatars/bellini.jpg`,
      body,
      photo: null,
      time: 'ahora',
      comments: [],
      selectedReaction: null,
      reactions: {},
    }

    setPosts((currentPosts) => [newPost, ...currentPosts])
    notify('Publicado en comunidad')
  }

  const handleNavChange = (item) => {
    setActiveNav(item)
    if (item === 'Inicio') {
      window.setTimeout(() => document.querySelector('.home-scroll')?.scrollTo({ top: 0, behavior: 'smooth' }), 0)
      return
    }
    if (item === 'Comunidad') {
      window.setTimeout(() => document.getElementById('community-feed')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0)
      return
    }
    if (item === 'Formación') notify(`${item}: próximamente`)
  }

  return (
    <div className="prototype-stage">
      <p className="desktop-gate">Visible solo desde el móvil</p>
      <main className="app-shell">
        <Header onMenu={() => setMenuOpen(true)} />

        <div className="home-scroll">
          <div key={activeNav} className={activeNav === 'Recursos' ? 'view-content' : 'view-content reveal-stack'}>
            {activeNav === 'Recursos' ? (
              <ResourcesPage onResourceClick={(title) => notify(`${title}: próximamente`)} />
            ) : (
              <>
              <div className="ambient-bg" aria-hidden="true" />
              <section className="welcome">
                <p className="type-greeting">Buenos días,</p>
                <h1 className="type-display">Caesar Bellini.</h1>
                <blockquote className="type-quote">
                  “El éxito no es el resultado de una combustión espontánea. Tienes que encenderte tú mismo en llamas.”
                  <cite>Arnold H. Glasow</cite>
                </blockquote>
              </section>

              <section>
                <SectionTitle>Continúa donde te quedaste</SectionTitle>
                <CourseCard />
              </section>

              <section className="resources-section">
                <SectionTitle>Recursos</SectionTitle>
                <div className="resources-grid reveal-list">
                  <ResourceTile color="#ECA83E" icon="book.svg" onClick={() => notify('Club de lectura')}>Club de<br />lectura</ResourceTile>
                  <ResourceTile color="#337FD5" icon="sun.svg" onClick={() => notify('Routine Runner')}>Routine<br />Runner</ResourceTile>
                  <ResourceTile color="rgba(255,255,255,.12)" icon="plus_more.svg" dashed onClick={() => notify('Próximamente')}><span className="sr-only">Añadir recurso</span></ResourceTile>
                </div>
              </section>

              <CommunityFeed
                posts={posts}
                loading={loadingPeople}
                onReact={handleReact}
                onAddComment={handleAddComment}
                onPublish={handlePublishPost}
              />
              </>
            )}
          </div>
        </div>

        <BottomNavigation active={activeNav} onChange={handleNavChange} />
        <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
        {notice && <div className="toast" role="status">{notice}</div>}
      </main>
    </div>
  )
}

export default App
