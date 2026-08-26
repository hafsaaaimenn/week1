// Fallback data so the blog works when opened directly via file:// (fetch blocked)
window.BLOG_POSTS = [
  {
    "id": 1,
    "title": "Architecting Zero-Trust P2P Mesh Protocols in Rust & Flutter",
    "excerpt": "A deep dive into node discovery, X25519 ECDH key exchanges, and decentralized packet routing without centralized infrastructure.",
    "content": "Peer-to-peer (P2P) networking protocols form the backbone of resilient, censorship-resistant computing. In this post, we explore how to construct a mesh network where each peer operates as an autonomous cryptographic router.\n\n### Key Principles:\n1. **Cryptographic Identity:** Every node generates an ephemeral keypair upon initialization.\n2. **Gossip Subscriptions:** Packets are propagated via epidemic gossip algorithms, ensuring multi-hop delivery across dynamic topologies.\n3. **AEAD Encryption:** Payloads are encrypted end-to-end with AES-256-GCM using derived HKDF session secrets.\n\nBy leveraging Bluetooth Low Energy (BLE) alongside local Wi-Fi Direct, mobile clients maintain connectivity even during off-grid scenarios.",
    "category": "Systems",
    "tags": [
      "Cryptography",
      "P2P Mesh",
      "Rust",
      "Networking"
    ],
    "author": "Hafsa Aimen",
    "date": "Aug 20, 2026",
    "readTime": "6 min read",
    "icon": "systems"
  },
  {
    "id": 2,
    "title": "Mastering React State & Side Effects with Custom Hooks",
    "excerpt": "Clean patterns for decoupling async data fetching, local persistence, and state machines in modern React 18+ applications.",
    "content": "React 18 introduced powerful concurrency features like `useTransition` and `useDeferredValue`, but the fundamentals of state architecture remain paramount.\n\n### Best Practices for State Management:\n- Keep state as local as possible to reduce unnecessary tree re-renders.\n- Derive values during render instead of duplicating them in state.\n- Encapsulate reusable logic inside custom hooks like `useLocalStorage` or `useDebounce`.\n\n```jsx\nfunction useDebounce(value, delay) {\n  const [debouncedValue, setDebouncedValue] = useState(value);\n  useEffect(() => {\n    const handler = setTimeout(() => setDebouncedValue(value), delay);\n    return () => clearTimeout(handler);\n  }, [value, delay]);\n  return debouncedValue;\n}\n```\n\nFollowing these patterns guarantees clean, maintainable web applications.",
    "category": "Web Dev",
    "tags": [
      "React",
      "JavaScript",
      "Frontend",
      "State"
    ],
    "author": "Hafsa Aimen",
    "date": "Aug 18, 2026",
    "readTime": "4 min read",
    "icon": "webdev"
  },
  {
    "id": 3,
    "title": "HydroGuard: Real-Time Flood & Landslide Risk Index Math",
    "excerpt": "How dynamic mathematical formulas combine rainfall intensity, debris flow, and glacier melt parameters to generate early alerts.",
    "content": "Natural hazard prevention requires instant telemetry synthesis. The Regional Hazard Index (RHI) integrates multi-sensor telemetry into a unified risk metric.\n\n$$\\text{RHI} = \\alpha \\cdot R_{\\text{rain}} + \\beta \\cdot V_{\\text{velocity}} + \\gamma \\cdot T_{\\text{melt}}$$\n\nWhen RHI exceeds critical thresholds, automated telemetry signals trigger municipal siren broadcasts and mobile push alerts.",
    "category": "IoT & AI",
    "tags": [
      "Telemetry",
      "Python",
      "Algorithms",
      "IoT"
    ],
    "author": "Hafsa Aimen",
    "date": "Aug 15, 2026",
    "readTime": "5 min read",
    "icon": "iot"
  },
  {
    "id": 4,
    "title": "Demystifying CSS Grid & Flexbox: When to Use Which?",
    "excerpt": "Stop guessing layout mechanics. Learn the mental models behind 1D content-driven Flexbox versus 2D structural Grid.",
    "content": "A common dilemma for frontend developers is choosing between Flexbox and CSS Grid.\n\n### The 1D vs 2D Rule:\n- **Flexbox (1D):** Designed for content flow along a single axis (rows or columns). Perfect for navigation bars, button groups, and media items.\n- **CSS Grid (2D):** Designed for strict structural grid systems with rows and columns working simultaneously. Perfect for page layouts, product galleries, and Bento boxes.\n\nUsing them together yields the most resilient responsive design systems.",
    "category": "Web Dev",
    "tags": [
      "CSS",
      "Flexbox",
      "CSS Grid",
      "UI Design"
    ],
    "author": "Hafsa Aimen",
    "date": "Aug 10, 2026",
    "readTime": "3 min read",
    "icon": "webdev"
  },
  {
    "id": 5,
    "title": "Smart City Emergency Dispatch with MedRover & UrbanPulse",
    "excerpt": "Green-wave traffic light signal prioritization and instantaneous donor matching during critical ambulance transit.",
    "content": "Urban emergency response delay costs lives. By synchronizing IoT traffic intersection nodes with emergency dispatchers, MedRover creates dynamic 'green wave' corridors.\n\nSimultaneously, nearby blood donors matching exact blood groups receive instant geolocation notifications, cutting response times by 40%.",
    "category": "Systems",
    "tags": [
      "Smart City",
      "Flutter",
      "Emergency",
      "IoT"
    ],
    "author": "Hafsa Aimen",
    "date": "Aug 05, 2026",
    "readTime": "5 min read",
    "icon": "systems"
  }
];
