"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import supabase from "@/libs/supabase";

// ─── Device ID helpers (cookie + localStorage for maximum persistence) ──────
function getOrCreateDeviceId() {
  // Try cookie first (survives localStorage clears)
  const cookieMatch = document.cookie.match(/(?:^|;\s*)enfycon_device_id=([^;]+)/);
  if (cookieMatch) return cookieMatch[1];
  // Try localStorage next
  const lsVal = localStorage.getItem("enfycon_device_id");
  if (lsVal) { setDeviceIdCookie(lsVal); return lsVal; }
  // Mint a brand-new device_id
  const id = crypto.randomUUID();
  setDeviceIdCookie(id);
  localStorage.setItem("enfycon_device_id", id);
  return id;
}
function setDeviceIdCookie(id) {
  const expires = new Date();
  expires.setFullYear(expires.getFullYear() + 1);
  document.cookie = `enfycon_device_id=${id}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
}
// ─────────────────────────────────────────────────────────────────────────────

// ─── Country codes with flags ─────────────────────────────────────────────────
const COUNTRIES = [
  { code: "+93",  flag: "🇦🇫", name: "Afghanistan" },
  { code: "+355", flag: "🇦🇱", name: "Albania" },
  { code: "+213", flag: "🇩🇿", name: "Algeria" },
  { code: "+376", flag: "🇦🇩", name: "Andorra" },
  { code: "+244", flag: "🇦🇴", name: "Angola" },
  { code: "+54",  flag: "🇦🇷", name: "Argentina" },
  { code: "+374", flag: "🇦🇲", name: "Armenia" },
  { code: "+61",  flag: "🇦🇺", name: "Australia" },
  { code: "+43",  flag: "🇦🇹", name: "Austria" },
  { code: "+994", flag: "🇦🇿", name: "Azerbaijan" },
  { code: "+973", flag: "🇧🇭", name: "Bahrain" },
  { code: "+880", flag: "🇧🇩", name: "Bangladesh" },
  { code: "+375", flag: "🇧🇾", name: "Belarus" },
  { code: "+32",  flag: "🇧🇪", name: "Belgium" },
  { code: "+591", flag: "🇧🇴", name: "Bolivia" },
  { code: "+387", flag: "🇧🇦", name: "Bosnia" },
  { code: "+55",  flag: "🇧🇷", name: "Brazil" },
  { code: "+359", flag: "🇧🇬", name: "Bulgaria" },
  { code: "+855", flag: "🇰🇭", name: "Cambodia" },
  { code: "+1",   flag: "🇨🇦", name: "Canada" },
  { code: "+56",  flag: "🇨🇱", name: "Chile" },
  { code: "+86",  flag: "🇨🇳", name: "China" },
  { code: "+57",  flag: "🇨🇴", name: "Colombia" },
  { code: "+385", flag: "🇭🇷", name: "Croatia" },
  { code: "+420", flag: "🇨🇿", name: "Czech Republic" },
  { code: "+45",  flag: "🇩🇰", name: "Denmark" },
  { code: "+20",  flag: "🇪🇬", name: "Egypt" },
  { code: "+372", flag: "🇪🇪", name: "Estonia" },
  { code: "+251", flag: "🇪🇹", name: "Ethiopia" },
  { code: "+358", flag: "🇫🇮", name: "Finland" },
  { code: "+33",  flag: "🇫🇷", name: "France" },
  { code: "+995", flag: "🇬🇪", name: "Georgia" },
  { code: "+49",  flag: "🇩🇪", name: "Germany" },
  { code: "+233", flag: "🇬🇭", name: "Ghana" },
  { code: "+30",  flag: "🇬🇷", name: "Greece" },
  { code: "+502", flag: "🇬🇹", name: "Guatemala" },
  { code: "+852", flag: "🇭🇰", name: "Hong Kong" },
  { code: "+36",  flag: "🇭🇺", name: "Hungary" },
  { code: "+354", flag: "🇮🇸", name: "Iceland" },
  { code: "+91",  flag: "🇮🇳", name: "India" },
  { code: "+62",  flag: "🇮🇩", name: "Indonesia" },
  { code: "+98",  flag: "🇮🇷", name: "Iran" },
  { code: "+964", flag: "🇮🇶", name: "Iraq" },
  { code: "+353", flag: "🇮🇪", name: "Ireland" },
  { code: "+972", flag: "🇮🇱", name: "Israel" },
  { code: "+39",  flag: "🇮🇹", name: "Italy" },
  { code: "+81",  flag: "🇯🇵", name: "Japan" },
  { code: "+962", flag: "🇯🇴", name: "Jordan" },
  { code: "+7",   flag: "🇰🇿", name: "Kazakhstan" },
  { code: "+254", flag: "🇰🇪", name: "Kenya" },
  { code: "+965", flag: "🇰🇼", name: "Kuwait" },
  { code: "+371", flag: "🇱🇻", name: "Latvia" },
  { code: "+961", flag: "🇱🇧", name: "Lebanon" },
  { code: "+370", flag: "🇱🇹", name: "Lithuania" },
  { code: "+352", flag: "🇱🇺", name: "Luxembourg" },
  { code: "+60",  flag: "🇲🇾", name: "Malaysia" },
  { code: "+52",  flag: "🇲🇽", name: "Mexico" },
  { code: "+373", flag: "🇲🇩", name: "Moldova" },
  { code: "+212", flag: "🇲🇦", name: "Morocco" },
  { code: "+95",  flag: "🇲🇲", name: "Myanmar" },
  { code: "+977", flag: "🇳🇵", name: "Nepal" },
  { code: "+31",  flag: "🇳🇱", name: "Netherlands" },
  { code: "+64",  flag: "🇳🇿", name: "New Zealand" },
  { code: "+234", flag: "🇳🇬", name: "Nigeria" },
  { code: "+47",  flag: "🇳🇴", name: "Norway" },
  { code: "+968", flag: "🇴🇲", name: "Oman" },
  { code: "+92",  flag: "🇵🇰", name: "Pakistan" },
  { code: "+507", flag: "🇵🇦", name: "Panama" },
  { code: "+51",  flag: "🇵🇪", name: "Peru" },
  { code: "+63",  flag: "🇵🇭", name: "Philippines" },
  { code: "+48",  flag: "🇵🇱", name: "Poland" },
  { code: "+351", flag: "🇵🇹", name: "Portugal" },
  { code: "+974", flag: "🇶🇦", name: "Qatar" },
  { code: "+40",  flag: "🇷🇴", name: "Romania" },
  { code: "+7",   flag: "🇷🇺", name: "Russia" },
  { code: "+966", flag: "🇸🇦", name: "Saudi Arabia" },
  { code: "+381", flag: "🇷🇸", name: "Serbia" },
  { code: "+65",  flag: "🇸🇬", name: "Singapore" },
  { code: "+421", flag: "🇸🇰", name: "Slovakia" },
  { code: "+27",  flag: "🇿🇦", name: "South Africa" },
  { code: "+82",  flag: "🇰🇷", name: "South Korea" },
  { code: "+34",  flag: "🇪🇸", name: "Spain" },
  { code: "+94",  flag: "🇱🇰", name: "Sri Lanka" },
  { code: "+46",  flag: "🇸🇪", name: "Sweden" },
  { code: "+41",  flag: "🇨🇭", name: "Switzerland" },
  { code: "+886", flag: "🇹🇼", name: "Taiwan" },
  { code: "+255", flag: "🇹🇿", name: "Tanzania" },
  { code: "+66",  flag: "🇹🇭", name: "Thailand" },
  { code: "+216", flag: "🇹🇳", name: "Tunisia" },
  { code: "+90",  flag: "🇹🇷", name: "Turkey" },
  { code: "+971", flag: "🇦🇪", name: "UAE" },
  { code: "+256", flag: "🇺🇬", name: "Uganda" },
  { code: "+380", flag: "🇺🇦", name: "Ukraine" },
  { code: "+44",  flag: "🇬🇧", name: "United Kingdom" },
  { code: "+1",   flag: "🇺🇸", name: "United States" },
  { code: "+598", flag: "🇺🇾", name: "Uruguay" },
  { code: "+998", flag: "🇺🇿", name: "Uzbekistan" },
  { code: "+58",  flag: "🇻🇪", name: "Venezuela" },
  { code: "+84",  flag: "🇻🇳", name: "Vietnam" },
  { code: "+967", flag: "🇾🇪", name: "Yemen" },
  { code: "+263", flag: "🇿🇼", name: "Zimbabwe" },
];
// ─────────────────────────────────────────────────────────────────────────────

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [view, setView] = useState("home"); // 'home', 'chat', or 'guestForm'
  const [isVerifying, setIsVerifying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const [userInfo, setUserInfo] = useState({ name: "", email: "" });
  const [guestForm, setGuestForm] = useState({ name: "", email: "", phone: "", countryCode: "+91" });
  const [guestFormError, setGuestFormError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [emailChecking, setEmailChecking] = useState(false);
  const [lastCheckedEmail, setLastCheckedEmail] = useState("");
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const validationPromiseRef = useRef(null);
  const [messages, setMessages] = useState([
    { 
      role: "assistant", 
      content: "Hi! 👋 I'm your Enfycon Guide. How can I help you today?" 
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef(null);

  // 1. Initial Load & Visibility + Mobile Detection + CSS injection
  useEffect(() => {
    // ─── INITIALIZE SESSION ID ───
    let sid = localStorage.getItem("enfycon_chat_session");
    if (!sid) {
      sid = crypto.randomUUID();
      localStorage.setItem("enfycon_chat_session", sid);
    }
    setSessionId(sid);

    // ─── SYNC SESSION WITH DB (Safety First) ───
    if (sid) {
      supabase.from("chat_sessions").upsert([{ id: sid }], { onConflict: 'id' })
        .then(({ error }) => {
          if (error) console.error("Session sync error:", error);
        });
    }

    const checkMobile = () => {
      const mobile = window.innerWidth < 600;
      setIsMobile(mobile);
      if (mobile) setIsExpanded(false);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Auto-open logic: Open after 5s if never closed by user
    const hasBeenClosed = sessionStorage.getItem("enfycon_chat_closed");
    const autoOpenTimer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    // Fix for mobile browsers: --vh accounts for browser chrome
    const setVh = () => {
      document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);
    };
    setVh();
    window.addEventListener('resize', setVh);

    // Inject CSS (avoids JSX <style> parse issues with Turbopack)
    const styleEl = document.createElement('style');
    styleEl.id = 'enfycon-chat-styles';
    styleEl.textContent = `
      @keyframes enfyBounce {
        0%, 80%, 100% { transform: scale(0); }
        40% { transform: scale(1.0); }
      }
      .enfycon-input::placeholder { color: #c8d3e0; opacity: 1; }
      .enfycon-messages { -webkit-overflow-scrolling: touch; overscroll-behavior: contain; }
    `;
    if (!document.getElementById('enfycon-chat-styles')) {
      document.head.appendChild(styleEl);
    }

    return () => {
      clearTimeout(autoOpenTimer);
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('resize', setVh);
    };
  }, []);

  // 2. Session Management + Two-Layer Identity
  // Layer 1: device_id  → WHO IS THIS DEVICE  (cookie + localStorage, 1 year)
  // Layer 2: email      → WHO IS THIS PERSON  (Supabase, permanent)
  useEffect(() => {
    const deviceId   = getOrCreateDeviceId();
    const savedName  = localStorage.getItem("enfycon_user_name")  || "";
    const savedEmail = localStorage.getItem("enfycon_user_email") || "";
    if (savedName || savedEmail) {
      setUserInfo({ name: savedName, email: savedEmail });
      setGuestForm({ name: savedName, email: savedEmail });
    }
    // Always start at home to give a classy welcome
    setView("home");

    const initSession = async () => {
      let canonicalSessionId = null;

      // Priority 1: Look up by saved email (crosses devices)
      if (savedEmail) {
        try {
          const { data: lead } = await supabase
            .from("chat_leads")
            .select("session_id, name")
            .eq("email", savedEmail)
            .single();
          if (lead?.session_id) {
            canonicalSessionId = lead.session_id;
            if (lead.name && !savedName) {
              localStorage.setItem("enfycon_user_name", lead.name);
              setUserInfo({ name: lead.name, email: savedEmail });
              setGuestForm({ name: lead.name, email: savedEmail });
            }
          }
        } catch (_) { /* fall through */ }
      }

      // Priority 2: Look up by device_id (same device, maybe cleared email)
      if (!canonicalSessionId) {
        try {
          const { data: byDevice } = await supabase
            .from("chat_leads")
            .select("session_id, name, email")
            .eq("device_id", deviceId)
            .order("created_at", { ascending: false })
            .limit(1)
            .single();
          if (byDevice?.session_id) {
            canonicalSessionId = byDevice.session_id;
            // Restore identity from DB if localStorage was wiped
            localStorage.setItem("enfycon_user_name",  byDevice.name  || "");
            localStorage.setItem("enfycon_user_email", byDevice.email || "");
            setUserInfo({ name: byDevice.name || "", email: byDevice.email || "" });
            setGuestForm({ name: byDevice.name || "", email: byDevice.email || "", phone: "", countryCode: "+91" });
          }
        } catch (_) { /* fall through */ }
      }

      // Priority 3: Fallback to a new temp session
      if (!canonicalSessionId) {
        canonicalSessionId = localStorage.getItem("enfycon_chat_session") || crypto.randomUUID();
      }

      localStorage.setItem("enfycon_chat_session", canonicalSessionId);
      setSessionId(canonicalSessionId);

      // Ensure session exists in DB before we insert messages
      supabase.from("chat_sessions").upsert([{ id: canonicalSessionId }], { onConflict: 'id' })
        .then(({ error }) => {
          if (error) console.error("Session sync error:", error);
        });

      // Load chat history
      const { data: history } = await supabase
        .from("chat_messages")
        .select("*")
        .eq("session_id", canonicalSessionId)
        .order("created_at", { ascending: true });
      if (history && history.length > 0) {
        setMessages(history.map(msg => {
          let content = msg.content;
          if (content && typeof content === 'string') {
            const trimmed = content.trim();
            if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
              try {
                const parsed = JSON.parse(trimmed);
                if (parsed && typeof parsed.content === 'string') {
                  content = parsed.content;
                }
              } catch (_) {
                // Ignore parsing errors and keep original
              }
            }
          }
          return {
            role: msg.role === "human_agent" ? "assistant" : msg.role,
            content: content
          };
        }));
      }
    };

    initSession();
  }, []);

  const suggestedQuestions = [
    "What services do we provide?",
    "How do we help with GCC setup?",
    "Tell me about AI products"
  ];

  // ── Server-side email validation ────────────────────────────────────────────
  const validateEmailWithServer = async (email) => {
    const trimmed = email.trim();
    if (!trimmed || trimmed.length < 5) return false;

    // Check local regex format first to avoid useless API calls
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError("Please enter a valid email address.");
      setIsEmailVerified(false);
      return false;
    }

    // Return cached value if email was already verified successfully
    if (trimmed === lastCheckedEmail && isEmailVerified) {
      return true;
    }

    // Deduplicate concurrent active requests for the exact same email
    if (validationPromiseRef.current && validationPromiseRef.current.email === trimmed) {
      return validationPromiseRef.current.promise;
    }

    setEmailError("");
    setEmailChecking(true);

    const promise = (async () => {
      try {
        const res = await fetch("/api/validate-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: trimmed })
        });
        const data = await res.json();
        if (!data.valid) {
          setEmailError(data.reason || "Please enter a valid email address.");
          setIsEmailVerified(false);
          return false;
        }
        setEmailError("");
        setLastCheckedEmail(trimmed);
        setIsEmailVerified(true);
        return true;
      } catch (_) {
        setLastCheckedEmail(trimmed);
        setIsEmailVerified(true);
        return true; // allow through on network error
      } finally {
        setEmailChecking(false);
        validationPromiseRef.current = null;
      }
    })();

    validationPromiseRef.current = { email: trimmed, promise };
    return promise;
  };

  const handleGuestFormSubmit = async () => {
    // Basic presence check
    if (!guestForm.name.trim() || !guestForm.email.trim() || !guestForm.phone.trim()) {
      setGuestFormError("Please enter your name, email, and phone number.");
      return;
    }
    // Basic format check
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestForm.email.trim())) {
      setEmailError("Please enter a valid email address (e.g. name@company.com).");
      return;
    }
    // Strict phone validation — exactly 10 digits
    const rawPhone = (guestForm.phone || "").replace(/\D/g, "");
    if (!rawPhone || rawPhone.length !== 10) {
      setGuestFormError("Please enter a valid 10-digit phone number.");
      return;
    }

    // Server-side email verification (MX check + blocklist)
    setGuestFormError("");
    setIsVerifying(true);
    const emailValid = await validateEmailWithServer(guestForm.email.trim());
    if (!emailValid) {
      setIsVerifying(false);
      return;
    }

    const name = guestForm.name.trim();
    const email = guestForm.email.trim().toLowerCase();
    const deviceId = getOrCreateDeviceId();
    const fullPhone = guestForm.phone ? `${guestForm.countryCode}${guestForm.phone}` : "";

    localStorage.setItem("enfycon_user_name", name);
    localStorage.setItem("enfycon_user_email", email);
    setUserInfo({ name, email });

    try {
      await supabase.from("chat_leads").upsert(
        [{ email, name, session_id: sessionId, device_id: deviceId, phone: fullPhone }],
        { onConflict: "email" }
      );
    } catch (e) {
      console.error("Lead save error:", e);
    }

    setIsVerifying(false);
    setView("chat");
  };

  const handleSend = async (customInput = null) => {
    const textToSend = customInput || input;
    if (!textToSend.trim() || isLoading) return;

    if (view === "home") setView("chat");

    const userMessage = { role: "user", content: textToSend };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          messages: newMessages, 
          sessionId,
          userCountry: guestForm.countryCode
        }),
      });

      if (!response.ok) throw new Error("Failed to get response");

      // Handle Streaming Response
      const reader = response.body.getReader();
      const textDecoder = new TextDecoder();
      
      // Add empty assistant message to start streaming into
      setMessages(prev => [...prev, { role: "assistant", content: "" }]);
      
      let accumulatedContent = "";
      
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = textDecoder.decode(value, { stream: true });
        accumulatedContent += chunk;
        
        // Update the last message (the assistant's) with the new chunk
        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1].content = accumulatedContent;
          return updated;
        });
      }

      // ─── SAVE ASSISTANT MESSAGE TO DB ─────────────────────────────────────
      if (sessionId && accumulatedContent) {
        supabase.from("chat_messages").insert([{ 
          session_id: sessionId, 
          role: 'assistant', 
          content: accumulatedContent 
        }]).then(({ error }) => {
          if (error) console.error("Assistant message save error:", error);
        });
      }
      // ──────────────────────────────────────────────────────────────────────

    } catch (err) {
      console.error("ChatBot error:", err);
      setMessages((prev) => [...prev, { role: "assistant", content: "I'm sorry, I'm having trouble connecting right now. Please feel free to explore our site or reach out to us directly at office@enfycon.com, and we'll be happy to assist you!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  const resetChat = () => {
    const newSessionId = crypto.randomUUID();
    localStorage.setItem("enfycon_chat_session", newSessionId);
    setSessionId(newSessionId);
    supabase.from("chat_sessions").upsert([{ id: newSessionId }], { onConflict: 'id' }).then(({ error }) => { if (error) console.error(error); });
    setMessages([{ role: "assistant", content: "Hi! 👋 I'm your Enfycon Guide. How can I help you today?" }]);
    setGuestForm({ name: "", email: "", phone: "", countryCode: "+91" });
    setGuestFormError("");
    setInput("");
    setIsLoading(false);
    setView("home");
  };

  // Protected navigation to chat: forces guest form if not identified
  const navigateToChat = () => {
    const saved = localStorage.getItem("enfycon_user_name");
    if (saved) {
      setView("chat");
    } else {
      setView("guestForm");
    }
  };

  const handleSignOut = () => {
    // Clear identity storage
    localStorage.removeItem("enfycon_user_name");
    localStorage.removeItem("enfycon_user_email");
    localStorage.removeItem("enfycon_chat_session");
    document.cookie = "enfycon_device_id=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    
    // Reset local state instantly
    setUserInfo({ name: "", email: "" });
    setGuestForm({ name: "", email: "", phone: "", countryCode: "+91" });
    setMessages([{ 
      role: "assistant", 
      content: "Hi! 👋 I'm your Enfycon Guide. How can I help you today?" 
    }]);
    const newSid = crypto.randomUUID();
    setSessionId(newSid);
    supabase.from("chat_sessions").upsert([{ id: newSid }], { onConflict: 'id' }).then(({ error }) => { if (error) console.error(error); });
    setView("home");
    setIsOpen(true); // Keep it open but at home
  };

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  // Helper to convert URLs in text to clickable links
  const renderMessageContent = (content) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = content.split(urlRegex);
    return parts.map((part, i) => {
      if (part.match(urlRegex)) {
        return (
          <a 
            key={i} 
            href={part} 
            target="_blank" 
            rel="noopener noreferrer" 
            style={{ color: 'inherit', textDecoration: 'underline', fontWeight: '600' }}
          >
            {part}
          </a>
        );
      }
      return part;
    });
  };

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const newOpenState = !isOpen;
              setIsOpen(newOpenState);
              if (!newOpenState) {
                sessionStorage.setItem("enfycon_chat_closed", "true");
              }
            }}
            style={{
              position: 'fixed',
              bottom: isMobile ? '20px' : '24px',
              right: isMobile ? '16px' : '24px',
              width: isMobile ? '52px' : '60px',
              height: isMobile ? '52px' : '60px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
              color: 'white',
              fontSize: isMobile ? '20px' : '24px',
              cursor: 'pointer',
              zIndex: 1000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 20px rgba(79,70,229,0.5)',
              border: 'none'
            }}
          >
            <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-comment-dots'}`}></i>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ 
                opacity: 1, 
                y: 0, 
                scale: 1,
              }}
              exit={{ 
                opacity: 0, 
                y: 30, 
                scale: 0.9,
                transition: { duration: 0.3, ease: "easeIn" } 
              }}
              transition={{ 
                duration: 0.45, 
                ease: [0.175, 0.885, 0.32, 1.275] 
              }}
              style={{
                position: 'fixed',
                // Premium Floating Card Design (Mobile & Desktop)
                bottom: isMobile ? '84px' : '96px',
                right: isMobile ? '16px' : '24px',
                left: isMobile ? '16px' : 'auto',
                zIndex: 990,
                width: isMobile ? 'calc(100vw - 24px)' : (isExpanded ? 'min(640px, calc(100vw - 48px))' : '370px'),
                height: isMobile ? 'calc(var(--vh, 1vh) * 80)' : (isExpanded ? 'min(76vh, 660px)' : '460px'),
                maxHeight: isMobile ? 'calc(var(--vh, 1vh) * 85)' : 'calc(100vh - 120px)',
                backgroundColor: 'rgba(255, 255, 255, 0.98)',
                backdropFilter: 'blur(10px)',
                borderRadius: '24px',
                boxShadow: '0 20px 50px rgba(0,0,0,0.15), 0 4px 12px rgba(0,0,0,0.05)',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                fontFamily: "'Inter', -apple-system, sans-serif",
                border: '1px solid rgba(255, 255, 255, 0.3)'
              }}
            >
              {/* Header */}
              <div style={{ 
                padding: '14px 18px', 
                background: view === 'home' ? 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)' : '#2e59d9', 
                color: 'white', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                transition: 'background 0.3s ease'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {view !== 'home' && (
                        <div onClick={() => setView('home')} style={{ cursor: 'pointer', color: view === 'home' ? 'white' : '#4f46e5', fontSize: '16px' }}>
                            <i className="fa-solid fa-house"></i>
                        </div>
                    )}
                    <div style={{ width: '34px', height: '34px', background: 'rgba(255,255,255,0.2)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' }}>
                        <i className="fa-solid fa-comment-dots"></i>
                    </div>
                    <div>
                        <div style={{ fontWeight: '700', fontSize: '14px' }}>Enfycon Guide</div>
                        {view === 'chat' && (
                            <div style={{ fontSize: '11px', opacity: 0.8, display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <span style={{ width: '5px', height: '5px', background: '#4ade80', borderRadius: '50%' }}></span>
                                Online
                            </div>
                        )}
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '15px', fontSize: '18px', alignItems: 'center' }}>
                    {(view === 'chat' || view === 'guestForm') && (
                        <div onClick={resetChat} title="Refresh / Start Over" style={{ cursor: 'pointer', opacity: 0.8 }}>
                          <i className="fa-solid fa-rotate-right"></i>
                        </div>
                    )}
                    {userInfo.email && (
                        <div onClick={handleSignOut} title="Sign Out" style={{ cursor: 'pointer', opacity: 0.8 }}>
                          <i className="fa-solid fa-right-from-bracket"></i>
                        </div>
                    )}
                </div>
              </div>

              {/* Main Content Area */}
              <div style={{ flex: 1, overflowY: 'auto', background: view === 'home' ? 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)' : '#fff', position: 'relative' }}>
                {view === 'home' ? (
                    <div style={{ padding: '20px 18px', color: 'white' }}>
                        <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '6px' }}>Enfycon Guide</h2>
                        <p style={{ fontSize: '15px', opacity: 0.9, marginBottom: '18px' }}>Your AI-powered guide to business excellence.</p>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <div 
                                onClick={navigateToChat}
                                style={{ 
                                    background: 'white', 
                                    padding: '16px 18px', 
                                    borderRadius: '14px', 
                                    color: '#1e293b',
                                    cursor: 'pointer',
                                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}
                            >
                                <div>
                                    <div style={{ fontWeight: '700', fontSize: '15px', marginBottom: '3px' }}>Start Conversation</div>
                                    <div style={{ fontSize: '12px', color: '#64748b' }}>
                                      Our AI Guide is ready to help you explore Enfycon.
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '10px', fontSize: '18px', color: '#4f46e5' }}>
                                    <i className="fa-solid fa-arrow-right"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : view === 'guestForm' ? (
                    <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '10px', background: '#fff', overflowY: 'auto', height: '100%', boxSizing: 'border-box' }}>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ fontSize: '22px', marginBottom: '3px' }}>👋</div>
                          <div style={{ fontWeight: '700', fontSize: '15px', color: '#1e293b', marginBottom: '2px' }}>Before we begin</div>
                          <div style={{ fontSize: '12px', color: '#64748b' }}>Let us know who you are to personalise your experience.</div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                          <div>
                            <label style={{ fontSize: '12px', fontWeight: '600', color: '#475569', display: 'block', marginBottom: '4px' }}>Your Name</label>
                            <input
                              type="text"
                              className="enfycon-input"
                              placeholder="e.g. Rahul Sharma"
                              value={guestForm.name}
                              onChange={e => setGuestForm(f => ({ ...f, name: e.target.value }))}
                              style={{ width: '100%', padding: '12px 14px', border: '1px solid #e2e8f0', borderRadius: '10px', fontSize: isMobile ? '16px' : '14px', outline: 'none', boxSizing: 'border-box', color: '#1e293b' }}
                            />
                          </div>
                          <div>
                            <label style={{ fontSize: '12px', fontWeight: '600', color: '#475569', display: 'block', marginBottom: '4px' }}>Work Email</label>
                            <div style={{ position: 'relative' }}>
                               <input
                              type="email"
                              className="enfycon-input"
                              placeholder="e.g. rahul@company.com"
                              value={guestForm.email}
                              onChange={e => {
                                setGuestForm(f => ({ ...f, email: e.target.value }));
                                setEmailError('');
                                setIsEmailVerified(false);
                              }}
                                 onBlur={e => { if (e.target.value.includes('@') && e.target.value.includes('.')) validateEmailWithServer(e.target.value); }}
                              onKeyDown={e => e.key === 'Enter' && handleGuestFormSubmit()}
                              style={{ width: '100%', padding: '12px 14px', border: emailError ? '1px solid #ef4444' : '1px solid #e2e8f0', borderRadius: '10px', fontSize: isMobile ? '16px' : '14px', outline: 'none', boxSizing: 'border-box', color: '#1e293b', transition: 'border-color 0.2s' }}
                            />
                               {emailChecking && (
                                 <div style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', fontSize: '11px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px', pointerEvents: 'none' }}>
                                   <div style={{ width: '10px', height: '10px', border: '1.5px solid #94a3b8', borderTopColor: '#4f46e5', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }}></div>
                                   Checking...
                                 </div>
                               )}
                               {!emailChecking && !emailError && guestForm.email.includes('@') && guestForm.email.includes('.') && (
                                 <div style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', fontSize: '13px', color: '#22c55e', pointerEvents: 'none' }}>✓</div>
                               )}
                             </div>
                             {emailError && <div style={{ fontSize: '11px', color: '#ef4444', marginTop: '4px' }}>{emailError}</div>}
                          </div>
                          <div>
                            <label style={{ fontSize: '12px', fontWeight: '600', color: '#475569', display: 'block', marginBottom: '6px' }}>
                              Phone <span style={{ color: '#ef4444' }}>*</span>
                            </label>
                            <div style={{ display: 'flex', gap: '6px' }}>
                              {/* Country code dropdown */}
                              <select
                                value={guestForm.countryCode}
                                onChange={e => setGuestForm(f => ({ ...f, countryCode: e.target.value }))}
                                style={{
                                  padding: '10px 6px',
                                  border: '1px solid #e2e8f0',
                                  borderRadius: '10px',
                                  fontSize: '13px',
                                  color: '#1e293b',
                                  background: '#f8fafc',
                                  outline: 'none',
                                  cursor: 'pointer',
                                  flexShrink: 0,
                                  width: '90px'
                                }}
                              >
                                {COUNTRIES.map(c => (
                                  <option key={c.name} value={c.code}>
                                    {c.flag} {c.code}
                                  </option>
                                ))}
                              </select>
                              {/* Mobile number input */}
                              <input
                                type="tel"
                                className="enfycon-input"
                                placeholder="10-digit mobile number"
                                maxLength={10}
                                value={guestForm.phone || ""}
                                onChange={e => {
                                  const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
                                  setGuestForm(f => ({ ...f, phone: digits }));
                                }}
                                onKeyDown={e => e.key === 'Enter' && handleGuestFormSubmit()}
                                style={{ flex: 1, padding: '12px 14px', border: '1px solid #e2e8f0', borderRadius: '10px', fontSize: isMobile ? '16px' : '14px', outline: 'none', color: '#1e293b', letterSpacing: '1px' }}
                              />
                            </div>
                            {guestForm.phone && (
                              <div style={{ fontSize: '11px', color: guestForm.phone.length === 10 ? '#22c55e' : '#f59e0b', marginTop: '4px' }}>
                                {guestForm.phone.length < 10 ? `${10 - guestForm.phone.length} more digit${10 - guestForm.phone.length === 1 ? '' : 's'} needed` : '✓ Valid number'}
                              </div>
                            )}
                          </div>
                          {guestFormError && <div style={{ fontSize: '12px', color: '#ef4444' }}>{guestFormError}</div>}
                          <button
                            onClick={handleGuestFormSubmit}
                            disabled={isVerifying}
                            style={{ 
                                padding: '12px', 
                                background: isVerifying ? '#94a3b8' : 'linear-gradient(135deg, #4f46e5, #7c3aed)', 
                                color: 'white', 
                                border: 'none', 
                                borderRadius: '10px', 
                                fontSize: '15px', 
                                fontWeight: '700', 
                                cursor: isVerifying ? 'default' : 'pointer',
                                boxShadow: '0 4px 12px rgba(79,70,229,0.3)',
                                transition: 'all 0.2s'
                            }}
                          >
                            {isVerifying ? (
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                    <div className="enfycon-spinner" style={{ width: '14px', height: '14px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }}></div>
                                    Verifying Profile...
                                </div>
                            ) : 'Start Chatting'}
                          </button>
                          <div style={{ textAlign: 'center', fontSize: '11px', color: '#94a3b8' }}>Verified business users only.</div>
                        </div>
                    </div>
                ) : (
                    <div 
                        ref={scrollRef}
                        style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '10px', background: '#fff', height: '100%', overflowY: 'auto' }}
                    >
                        <div style={{ textAlign: 'center', fontSize: '12px', color: '#94a3b8', margin: '10px 0' }}>
                            {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
                        </div>

                        {messages.map((msg, i) => (
                            <div 
                                key={i} 
                                ref={i === messages.length - 1 ? (el => { if(el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }) : null}
                                style={{ display: 'flex', flexDirection: 'column', alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start' }}
                            >
                                <div style={{ 
                                    padding: '10px 16px', 
                                    borderRadius: msg.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px', 
                                    fontSize: '14px',
                                    lineHeight: '1.6',
                                    background: msg.role === 'user' ? 'linear-gradient(135deg,#4f46e5,#7c3aed)' : '#f3f4f6',
                                    color: msg.role === 'user' ? 'white' : '#1e293b',
                                    maxWidth: '80%',
                                    whiteSpace: 'pre-line',
                                    boxShadow: msg.role === 'user' ? '0 2px 8px rgba(79,70,229,0.25)' : '0 1px 3px rgba(0,0,0,0.06)'
                                }}>
                                    {renderMessageContent(msg.content)}
                                </div>
                            </div>
                        ))}

                        {/* Suggested Questions removed from chat view for cleaner experience as requested */}

                        {isLoading && (
                            <div 
                                ref={el => { if(el) el.scrollIntoView({ behavior: 'smooth', block: 'end' }); }}
                                style={{ alignSelf: 'flex-start', background: '#f1f5f9', padding: '12px 20px', borderRadius: '20px' }}
                            >
                                <div className="typing-indicator" style={{ display: 'flex', gap: '4px' }}>
                                    <span style={{ width: '5px', height: '5px', background: '#94a3b8', borderRadius: '50%', animation: 'bounce 1.4s infinite ease-in-out' }}></span>
                                    <span style={{ width: '5px', height: '5px', background: '#94a3b8', borderRadius: '50%', animation: 'bounce 1.4s infinite ease-in-out 0.2s' }}></span>
                                    <span style={{ width: '5px', height: '5px', background: '#94a3b8', borderRadius: '50%', animation: 'bounce 1.4s infinite ease-in-out 0.4s' }}></span>
                                </div>
                            </div>
                        )}
                    </div>
                )}
              </div>

              {/* Footer / Input Area */}
              <div style={{ background: 'white', borderTop: '1px solid #eef0f3' }}>
                {view === 'chat' && (
                    <div style={{ padding: '12px 16px' }}>
                        <div style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '10px', 
                            background: '#f8f9fb', 
                            padding: '6px 6px 6px 16px', 
                            borderRadius: '50px',
                            border: '1.5px solid #e4e7ed'
                        }}>
                            <input 
                                type="text" 
                                autoFocus
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        handleSend();
                                    }
                                }}
                                placeholder="Type a message…"
                                style={{ flex: 1, padding: '6px 0', border: 'none', background: 'transparent', outline: 'none', fontSize: '14px', color: '#1e293b' }}
                            />
                            <motion.button 
                                type="button"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleSend()}
                                disabled={!input.trim() || isLoading}
                                style={{ 
                                    width: '38px', 
                                    height: '38px', 
                                    background: !input.trim() || isLoading ? '#e4e7ed' : 'linear-gradient(135deg,#4f46e5,#7c3aed)',
                                    border: 'none', 
                                    borderRadius: '50%', 
                                    color: 'white', 
                                    cursor: !input.trim() || isLoading ? 'default' : 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0,
                                    transition: 'background 0.2s'
                                }}
                            >
                                <i className="fa-solid fa-paper-plane" style={{ fontSize: '14px' }}></i>
                            </motion.button>
                        </div>
                    </div>
                )}

                {/* Bottom Tabs */}
                <div style={{ 
                    display: 'flex', 
                    padding: '7px 0', 
                    borderTop: '1px solid #f1f5f9',
                    justifyContent: 'space-around'
                }}>
                    <div 
                        onClick={() => {
                            if (userInfo.name) setView('home');
                            else setView('guestForm');
                        }}
                        style={{ 
                            display: 'flex', 
                            flexDirection: 'column', 
                            alignItems: 'center', 
                            gap: '3px', 
                            cursor: 'pointer',
                            color: view === 'home' ? '#4f46e5' : '#94a3b8',
                            fontSize: '11px',
                            fontWeight: view === 'home' ? '600' : '400',
                            flex: 1
                        }}
                    >
                        <i className="fa-solid fa-house" style={{ fontSize: '15px' }}></i>
                        Home
                    </div>
                    <div 
                        onClick={navigateToChat}
                        style={{ 
                            display: 'flex', 
                            flexDirection: 'column', 
                            alignItems: 'center', 
                            gap: '3px', 
                            cursor: 'pointer',
                            color: view === 'chat' ? '#4f46e5' : '#94a3b8',
                            fontSize: '11px',
                            fontWeight: view === 'chat' ? '600' : '400',
                            flex: 1
                        }}
                    >
                        <i className="fa-solid fa-comment" style={{ fontSize: '15px' }}></i>
                        Chat
                    </div>
                </div>
                
                <div style={{ textAlign: 'center', padding: '6px 0', fontSize: '10px', color: '#94a3b8' }}>
                    Powered by Enfycon
                </div>
              </div>

            </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
