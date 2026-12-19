import { useEffect, useRef } from "react";
import {
  X,
  PlayCircle,
  ScrollText,
  BookOpen,
  Presentation,
  FileText,
  PenLine,
  CircleCheck,
} from "lucide-react";
import type { Meeting } from "../types/meeting";
import { ResourceButton } from "./ResourceButton";

interface MeetingModalProps {
  meeting: Meeting;
  onClose: () => void;
  /** Abre o pop-up do formulário da tarefa (Tally). */
  onOpenTask: (meeting: Meeting) => void;
}

/**
 * Janela modal com os detalhes de um encontro liberado.
 * Fecha ao clicar fora, no botão de fechar ou ao pressionar Esc.
 */
export function MeetingModal({ meeting, onClose, onOpenTask }: MeetingModalProps) {
  const hasTaskForm = meeting.taskFormUrl.trim().length > 0;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 px-4 py-6 backdrop-blur-sm animate-fade-in sm:px-6 sm:py-10"
      onMouseDown={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="meeting-title"
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl2 border border-line bg-card p-6 shadow-modal animate-modal-in sm:p-9"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes do encontro"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors duration-200 hover:bg-paper hover:text-ink"
        >
          <X className="h-5 w-5" strokeWidth={1.8} />
        </button>

        <span className="font-display text-sm uppercase tracking-label text-muted">
          Encontro {meeting.number}
        </span>
        <h2
          id="meeting-title"
          className="mt-1 pr-8 font-display text-2xl leading-tight text-ink tracking-display sm:text-3xl"
        >
          {meeting.title}
        </h2>
        <p className="mt-2 text-sm text-muted">Data: {meeting.date}</p>

        <p className="mt-5 text-[15px] leading-relaxed text-ink/80">
          {meeting.description}
        </p>

        <div className="mt-7 flex flex-col gap-3">
          {meeting.parts && meeting.parts.length > 0 ? (
            <div className="flex flex-col gap-2.5">
              {meeting.parts.map((part) => (
                <div
                  key={part.label}
                  className="rounded-lg border border-line bg-stone/50 p-3.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <span className="text-sm font-semibold text-ink">
                      {part.label} — {part.theme}
                    </span>
                    <span className="text-xs text-muted">{part.date}</span>
                  </div>
                  <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
                    <ResourceButton
                      label="Gravação"
                      url={part.recordingUrl}
                      icon={PlayCircle}
                      variant="secondary"
                    />
                    <ResourceButton
                      label="Transcrição"
                      url={part.transcriptUrl}
                      icon={ScrollText}
                      variant="secondary"
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <ResourceButton
                label="Assistir à gravação"
                url={meeting.recordingUrl}
                icon={PlayCircle}
              />
              <ResourceButton
                label="Ler a transcrição"
                url={meeting.transcriptUrl}
                icon={ScrollText}
              />
            </>
          )}
          <ResourceButton
            label="Acessar o material do encontro"
            url={meeting.extraMaterialUrl}
            icon={BookOpen}
          />
          <ResourceButton
            label="Acessar a lousa do encontro"
            url={meeting.boardUrl}
            icon={Presentation}
          />

          {/* Categoria opcional: guias/recursos extras específicos do encontro. */}
          {meeting.extraResources && meeting.extraResources.length > 0 && (
            <>
              <div className="mt-1 flex items-center gap-3" aria-hidden="true">
                <span className="h-px flex-1 bg-line" />
                <span className="text-[11px] font-semibold uppercase tracking-label text-muted">
                  {meeting.extraResourcesLabel ?? "Guias do encontro"}
                </span>
                <span className="h-px flex-1 bg-line" />
              </div>
              {meeting.extraResources.map((resource) => (
                <ResourceButton
                  key={resource.url}
                  label={resource.label}
                  url={resource.url}
                  icon={FileText}
                  variant="secondary"
                />
              ))}
            </>
          )}

          {!meeting.noTask && (
            <ResourceButton
              label="Acessar e realizar a tarefa"
              icon={PenLine}
              onClick={hasTaskForm ? () => onOpenTask(meeting) : undefined}
            />
          )}
          {meeting.taskCorrectionUrl && (
            <ResourceButton
              label="Correção da tarefa"
              url={meeting.taskCorrectionUrl}
              icon={CircleCheck}
            />
          )}
        </div>
      </div>
    </div>
  );
}
