import React, { useState, useEffect, useRef } from "react";
import { X, Terminal as TerminalIcon } from "lucide-react";
import { personalInfo, skillCategories, experiences } from "../../data/portfolioData";

interface TerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandHistory {
  command: string;
  output: React.ReactNode;
}

export const Terminal: React.FC<TerminalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandHistory[]>([]);
  const [matrixActive, setMatrixActive] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setMatrixActive(false);
      return;
    }

    inputRef.current?.focus();
    if (history.length === 0) {
      setHistory([
        {
          command: "system-init",
          output: (
            <div>
              <p style={{ color: "var(--text-primary)" }}>
                Welcome to {personalInfo.name}&apos;s Terminal v1.0.0
              </p>
              <p style={{ color: "var(--text-secondary)" }}>
                Type <span className="text-accent">help</span> to view available developer console commands.
              </p>
            </div>
          ),
        },
      ]);
    }
  }, [isOpen, history.length]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    let output: React.ReactNode = null;

    switch (cmd) {
      case "help":
        output = (
          <div style={{ paddingLeft: "0.75rem" }}>
            <p className="text-accent" style={{ fontWeight: 600 }}>Available Commands:</p>
            <p>• <span className="text-accent">about</span> - Read Ravula Rahul Reddy&apos;s bio</p>
            <p>• <span className="text-accent">skills</span> - List developer technical stacks</p>
            <p>• <span className="text-accent">experience</span> - Show professional experience details</p>
            <p>• <span className="text-accent">contact</span> - Retrieve contact handles and social links</p>
            <p>• <span className="text-accent">matrix</span> - Launch a retro terminal digital rain effect</p>
            <p>• <span className="text-accent">clear</span> - Wipe terminal logs</p>
            <p>• <span className="text-accent">close</span> - Shutdown terminal session</p>
          </div>
        );
        break;

      case "about":
        output = (
          <div>
            <p style={{ fontWeight: 600, color: "var(--text-primary)" }}>
              {personalInfo.name} — {personalInfo.role}
            </p>
            <p style={{ color: "var(--text-secondary)", marginTop: "0.25rem" }}>{personalInfo.bio}</p>
            <p style={{ color: "var(--text-secondary)" }}>Location: {personalInfo.location}</p>
          </div>
        );
        break;

      case "skills":
        output = (
          <div>
            <p style={{ fontWeight: 600 }} className="text-accent">Technical Skillsets:</p>
            {skillCategories.map((cat, idx) => (
              <p key={idx} style={{ paddingLeft: "0.75rem" }}>
                <span style={{ color: "var(--text-primary)" }}>{cat.category}:</span> {cat.skills.join(", ")}
              </p>
            ))}
          </div>
        );
        break;

      case "experience":
        output = (
          <div>
            <p style={{ fontWeight: 600 }} className="text-accent">Experience History:</p>
            {experiences.map((exp, idx) => (
              <div key={idx} style={{ paddingLeft: "0.75rem", marginTop: "0.5rem" }}>
                <p style={{ color: "var(--text-primary)", fontWeight: 500 }}>
                  {exp.role} @ {exp.company}
                </p>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{exp.period}</p>
                {exp.bullets.slice(0, 3).map((bullet, bIdx) => (
                  <p key={bIdx} style={{ fontSize: "0.8rem", paddingLeft: "0.5rem", color: "var(--text-secondary)" }}>
                    - {bullet}
                  </p>
                ))}
                {exp.bullets.length > 3 && (
                  <p style={{ fontSize: "0.8rem", color: "var(--accent-primary)", paddingLeft: "0.5rem" }}>
                    ...and {exp.bullets.length - 3} more contributions.
                  </p>
                )}
              </div>
            ))}
          </div>
        );
        break;

      case "contact":
        output = (
          <div style={{ paddingLeft: "0.75rem" }}>
            <p>
              Email:{" "}
              <a href={`mailto:${personalInfo.email}`} style={{ color: "var(--accent-primary)" }}>
                {personalInfo.email}
              </a>
            </p>
            <p>
              Phone: <span style={{ color: "var(--text-primary)" }}>{personalInfo.phone}</span>
            </p>
            <p>
              LinkedIn:{" "}
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-primary)" }}>
                linkedin.com/in/ravula-rahul-reddy
              </a>
            </p>
            <p>
              GitHub:{" "}
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-primary)" }}>
                github.com/rahulreddyravula
              </a>
            </p>
          </div>
        );
        break;

      case "matrix":
        setMatrixActive(true);
        output = <p style={{ color: "#34d399" }}>Digital Matrix system diagnostic starting...</p>;
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      case "close":
        onClose();
        setInput("");
        return;

      default:
        output = (
          <p style={{ color: "#fb7185" }}>
            Command not recognized: &quot;{cmd}&quot;. Type{" "}
            <button
              type="button"
              onClick={() => setInput("help")}
              style={{
                background: "transparent",
                border: "none",
                color: "var(--accent-primary)",
                textDecoration: "underline",
                cursor: "pointer",
                font: "inherit",
              }}
            >
              help
            </button>{" "}
            to list commands.
          </p>
        );
        break;
    }

    setHistory((prev) => [...prev, { command: input, output }]);
    setInput("");
  };

  return (
    <div className="terminal-drawer" role="dialog" aria-label="Developer console terminal">
      <div className="terminal-header">
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <TerminalIcon size={14} className="text-accent" aria-hidden="true" />
          <span>RR-CONSOLE // EASTER_EGG_SHELL</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div className="terminal-dots" aria-hidden="true">
            <div className="terminal-dot-ctrl terminal-dot-red" />
            <div className="terminal-dot-ctrl terminal-dot-yellow" />
            <div className="terminal-dot-ctrl terminal-dot-green" />
          </div>
          <button
            type="button"
            onClick={onClose}
            className="terminal-close-btn"
            aria-label="Close developer console"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="terminal-body"
        onClick={() => {
          if (!matrixActive) {
            inputRef.current?.focus();
          }
        }}
      >
        {matrixActive ? (
          <MatrixBackground onComplete={() => setMatrixActive(false)} />
        ) : (
          <>
            <div className="terminal-history">
              {history.map((item, idx) => (
                <div key={idx}>
                  {item.command !== "system-init" && (
                    <div className="terminal-input-line">
                      <span className="terminal-prompt">rahul-reddy ~ $</span>
                      <span style={{ color: "var(--text-primary)" }}>{item.command}</span>
                    </div>
                  )}
                  <div style={{ margin: "0.25rem 0 0.75rem 0" }}>{item.output}</div>
                </div>
              ))}
            </div>

            <form onSubmit={handleCommand} className="terminal-input-line">
              <label htmlFor="terminal-command-input" className="terminal-prompt">
                rahul-reddy ~ $
              </label>
              <input
                id="terminal-command-input"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="terminal-input"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
              />
            </form>
            <div ref={bottomRef} />
          </>
        )}
      </div>
    </div>
  );
};

const MatrixBackground: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.parentElement?.clientWidth || 800;
    canvas.height = canvas.parentElement?.clientHeight || 300;

    const alphabet = "TypeScriptReactRedux01".split("");
    const fontSize = 14;
    const columns = Math.max(1, Math.floor(canvas.width / fontSize));
    const rainDrops: number[] = Array.from({ length: columns }, () => 1);

    const draw = () => {
      ctx.fillStyle = "rgba(10, 10, 12, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#10b981";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet[Math.floor(Math.random() * alphabet.length)];
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          rainDrops[i] = 0;
        }
        rainDrops[i]++;
      }
    };

    const interval = window.setInterval(draw, 35);
    const timeout = window.setTimeout(() => {
      window.clearInterval(interval);
      onComplete();
    }, 6000);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, [onComplete]);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Exit matrix visual"
      onClick={onComplete}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onComplete()}
      style={{ position: "relative", width: "100%", height: "100%", cursor: "pointer" }}
    >
      <canvas ref={canvasRef} style={{ display: "block", width: "100%", height: "100%" }} />
      <div
        style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          background: "rgba(0,0,0,0.85)",
          padding: "0.35rem 0.65rem",
          border: "1px solid #10b981",
          borderRadius: "6px",
          fontSize: "0.75rem",
          color: "#34d399",
        }}
      >
        Matrix Mode active — click to exit
      </div>
    </div>
  );
};

export default Terminal;
