import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import "./XroraAssistant.css";

type Role = "assistant" | "user";
type Message = { id: number; role: Role; text: string };
type Stage = "type" | "goal" | "timeline" | "budget" | "name" | "email" | null;
type Lead = {
  type: string;
  goal: string;
  timeline: string;
  budget: string;
  name: string;
  email: string;
};

const INITIAL_MESSAGES: Message[] = [
  {
    id: 1,
    role: "assistant",
    text: "Ciao, sono XRORA Assistant. Posso aiutarti a orientarti tra i servizi oppure raccogliere le informazioni per un progetto web.",
  },
];
const START_CHOICES = [
  "Avvia una richiesta",
  "Che cosa fa XRORA?",
  "Come si lavora?",
  "Come posso contattarvi?",
];
const EMPTY_LEAD: Lead = {
  type: "",
  goal: "",
  timeline: "",
  budget: "",
  name: "",
  email: "",
};

function normalize(text: string) {
  return text
    .toLocaleLowerCase("it")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9@.+\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function classifyProject(text: string) {
  const value = normalize(text);
  if (/e-?commerce|negozio|shop|vendita online|catalogo/.test(value))
    return "Sito con catalogo o vendita online";
  if (
    /applicaz|web app|\\bapp\\b|gestional|dashboard|area riservata|portale|strumento interno/.test(
      value,
    )
  )
    return "Applicazione web o strumento interno";
  if (/sito|website|pagina|vetrina|aziendal|professionista|landing/.test(value))
    return "Sito web";
  if (/manutenz|aggiorn|modific|assistenza|supporto|evoluzion/.test(value))
    return "Aggiornamento o evoluzione di un sito";
  if (/consulenz|collaboraz/.test(value)) return "Consulenza o collaborazione";
  return text.trim() || "Da definire";
}

function hasAny(value: string, terms: string[]) {
  return terms.some((term) => value.includes(term));
}

function answerFor(text: string) {
  const value = normalize(text);
  if (
    hasAny(value, [
      "software solution",
      "soluzioni software",
      "software futuro",
      "servizi software",
    ])
  )
    return "Le Soluzioni Software sono una possibile direzione futura di XRORA. Oggi l’offerta è concentrata sullo sviluppo web.";
  if (
    hasAny(value, [
      "prezzo",
      "prezzi",
      "costo",
      "costi",
      "preventivo",
      "quanto costa",
      "budget",
      "tariffa",
    ])
  )
    return "Il costo dipende da obiettivi, contenuti e funzionalità. Non ho un listino verificato da indicarti: nel percorso progetto raccolgo il contesto utile per una prima valutazione.";
  if (
    hasAny(value, [
      "tempo",
      "tempi",
      "durata",
      "quando",
      "scadenza",
      "urgente",
      "consegna",
    ])
  )
    return "Le tempistiche dipendono dall’ambito e dai materiali disponibili. Posso raccogliere la scadenza che hai in mente così da includerla nella richiesta.";
  if (hasAny(value, ["come lavor", "metodo", "processo", "approccio", "fasi"]))
    return "Si parte dalle esigenze e dalla struttura, poi si definiscono interfaccia e sviluppo. Il lavoro considera anche prestazioni, accessibilità e manutenzione.";
  if (
    hasAny(value, [
      "contatt",
      "email",
      "scrivere",
      "parlare",
      "modulo",
      "richiesta",
    ])
  )
    return "Puoi lasciare la richiesta nella pagina Contatti. Il chatbot non invia dati: il riepilogo finale è copiabile e potrai incollarlo nel modulo.";
  if (
    hasAny(value, [
      "che cosa fa xrora",
      "cosa fa xrora",
      "parla dei servizi",
      "servizi",
      "offerta",
      "cosa fate",
      "sviluppo web",
      "sito",
      "website",
      "web",
      "applicaz",
      "gestional",
      "ecommerce",
      "e-commerce",
      "negozio online",
      "landing",
      "manutenz",
    ])
  )
    return "XRORA si occupa attualmente di sviluppo web: siti aziendali e applicazioni web. Raccontami cosa vuoi realizzare e preparo un riepilogo da portare nel modulo contatti.";
  if (hasAny(value, ["ciao", "buongiorno", "buonasera", "salve", "hey"]))
    return "Ciao! Posso spiegarti l’offerta attuale o aiutarti a preparare una richiesta per il tuo progetto.";
  return "Non ho colto bene la richiesta. Posso aiutarti con i servizi, il metodo di lavoro, costi e tempistiche indicative, oppure raccogliere i dettagli del progetto.";
}

export function XroraAssistant({ contactHref }: { contactHref: string }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [choices, setChoices] = useState(START_CHOICES);
  const [input, setInput] = useState("");
  const [stage, setStage] = useState<Stage>(null);
  const [lead, setLead] = useState(EMPTY_LEAD);
  const [copied, setCopied] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(2);

  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, choices]);
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const addMessage = (role: Role, text: string) => {
    setMessages((current) => [
      ...current,
      { id: nextId.current++, role, text },
    ]);
  };
  const promptType = () => {
    setStage("type");
    setChoices(["Sito web", "Applicazione web", "Aggiornamento", "Altro"]);
    addMessage("assistant", "Che tipo di progetto hai in mente?");
  };
  const summary = [
    "Richiesta di progetto — XRORA",
    "",
    "Tipo di progetto: " + (lead.type || "Da definire"),
    "Obiettivo: " + (lead.goal || "Da definire"),
    "Tempistica: " + (lead.timeline || "Da definire"),
    "Budget indicativo: " + (lead.budget || "Non indicato"),
    "Nome: " + (lead.name || "Non indicato"),
    "Email: " + (lead.email || "Non indicata"),
  ].join("\n");

  const advance = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    addMessage("user", trimmed);
    setInput("");

    if (stage === "type") {
      setLead({ ...lead, type: classifyProject(trimmed) });
      setStage("goal");
      setChoices([]);
      addMessage(
        "assistant",
        "Qual è l’obiettivo principale o il problema da risolvere?",
      );
      return;
    }
    if (stage === "goal") {
      setLead({ ...lead, goal: trimmed });
      setStage("timeline");
      setChoices([
        "Il prima possibile",
        "Entro 1–3 mesi",
        "Più avanti",
        "Da definire",
      ]);
      addMessage("assistant", "Hai già una tempistica in mente?");
      return;
    }
    if (stage === "timeline") {
      setLead({ ...lead, timeline: trimmed });
      setStage("budget");
      setChoices(["Preferisco definirlo dopo", "Salta"]);
      addMessage(
        "assistant",
        "Vuoi aggiungere un budget indicativo? È facoltativo.",
      );
      return;
    }
    if (stage === "budget") {
      setLead({
        ...lead,
        budget: /salta|dopo|preferisco non|non so/i.test(trimmed)
          ? "Da definire"
          : trimmed,
      });
      setStage("name");
      setChoices(["Salta"]);
      addMessage("assistant", "Come ti chiami? Puoi saltare questo passaggio.");
      return;
    }
    if (stage === "name") {
      setLead({ ...lead, name: /^salta$/i.test(trimmed) ? "" : trimmed });
      setStage("email");
      setChoices(["Salta"]);
      addMessage(
        "assistant",
        "Vuoi aggiungere un’email per il ricontatto? È facoltativa.",
      );
      return;
    }
    if (stage === "email") {
      const updated = {
        ...lead,
        email: /^salta$/i.test(trimmed) ? "" : trimmed,
      };
      setLead(updated);
      setStage(null);
      setChoices(["Parla dei servizi", "Come si lavora?", "Ricomincia"]);
      addMessage(
        "assistant",
        "Ecco il riepilogo. Puoi copiarlo e incollarlo nel modulo Contatti; il chatbot non lo invia e non salva i dati.",
      );
      return;
    }

    const intent = normalize(trimmed);
    if (
      hasAny(intent, [
        "avvia una richiesta",
        "progetto",
        "preventivo",
        "vorrei",
        "mi serve",
        "ho bisogno",
      ])
    ) {
      promptType();
      return;
    }
    if (intent === "ricomincia" || intent === "reset") {
      setLead(EMPTY_LEAD);
      setMessages(INITIAL_MESSAGES);
      setChoices(START_CHOICES);
      setStage(null);
      return;
    }
    const contactMatch = hasAny(intent, [
      "contatt",
      "email",
      "scrivere",
      "modulo",
    ]);
    setChoices(
      contactMatch
        ? ["Avvia una richiesta", "Che cosa fa XRORA?"]
        : ["Avvia una richiesta", "Come si lavora?", "Parla dei servizi"],
    );
    addMessage("assistant", answerFor(trimmed));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    advance(input);
  };
  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };
  const reset = () => {
    setMessages(INITIAL_MESSAGES);
    setChoices(START_CHOICES);
    setStage(null);
    setLead(EMPTY_LEAD);
    setCopied(false);
    setInput("");
  };

  return (
    <div className="xrora-assistant">
      {open && (
        <section
          className="xrora-chat"
          role="dialog"
          aria-modal="false"
          aria-labelledby="xrora-chat-title"
        >
          <header className="xrora-chat__header">
            <span className="xrora-chat__mark" aria-hidden="true">
              <Sparkles size={18} />
            </span>
            <div className="xrora-chat__identity">
              <strong id="xrora-chat-title">XRORA Assistant</strong>
              <span>Orientamento e richieste progetto</span>
            </div>
            <button
              className="xrora-icon-button"
              type="button"
              onClick={reset}
              aria-label="Ricomincia la conversazione"
            >
              <RotateCcw size={17} />
            </button>
            <button
              className="xrora-icon-button"
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Chiudi assistente"
            >
              <X size={19} />
            </button>
          </header>
          <div
            className="xrora-chat__messages"
            ref={listRef}
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((message) => (
              <div
                className={"xrora-message xrora-message--" + message.role}
                key={message.id}
              >
                {message.text}
              </div>
            ))}
            {stage === null && lead.type && (
              <div className="xrora-summary">
                <h3>Riepilogo del progetto</h3>
                <pre>{summary}</pre>
                <button
                  className="xrora-copy"
                  type="button"
                  onClick={copySummary}
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? "Copiato" : "Copia riepilogo"}
                </button>
                <a className="xrora-contact-link" href={contactHref}>
                  Apri il modulo Contatti <ArrowUpRight size={15} />
                </a>
              </div>
            )}
            {choices.length > 0 && (
              <div className="xrora-choices" aria-label="Risposte suggerite">
                {choices.map((choice) => (
                  <button
                    type="button"
                    key={choice}
                    onClick={() => advance(choice)}
                  >
                    {choice}
                  </button>
                ))}
              </div>
            )}
          </div>
          <form className="xrora-chat__form" onSubmit={submit}>
            <label className="xrora-sr-only" htmlFor="xrora-chat-input">
              Scrivi un messaggio
            </label>
            <input
              id="xrora-chat-input"
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Scrivi un messaggio…"
              autoComplete="off"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Invia messaggio"
            >
              <Send size={17} />
            </button>
          </form>
          <p className="xrora-chat__note">
            Risposte automatiche · nessun invio o salvataggio dei dati
          </p>
        </section>
      )}
      <button
        className="xrora-launcher"
        type="button"
        aria-label={open ? "Chiudi XRORA Assistant" : "Apri XRORA Assistant"}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <X size={21} /> : <MessageCircle size={21} />}
        {!open && <span>Parliamone</span>}
      </button>
    </div>
  );
}
