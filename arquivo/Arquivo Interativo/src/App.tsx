import { useState } from 'react';

type FileItem = {
  id: string;
  name: string;
  lane: number;
  category?: boolean;
};

const files: FileItem[] = [
  { id: '94', name: 'oil lamp', lane: 1 },
  { id: '95', name: 'oats', lane: 2 },
  { id: 'O', name: '010', lane: 0, category: true },
  { id: '96', name: 'pants', lane: 1 },
  { id: '97', name: 'plane', lane: 2 },
  { id: '98', name: 'plant 003', lane: 1 },
  { id: '99', name: 'pomelo', lane: 2 },
  { id: '100', name: 'phisher', lane: 1 },
  { id: '101', name: 'palo alto', lane: 2 },
  { id: '102', name: 'pencile', lane: 1 },
  { id: '103', name: 'photos', lane: 2 },
  { id: '104', name: 'quiet', lane: 0 },
  { id: 'P', name: '012', lane: 1, category: true },
  { id: '105', name: 'queen', lane: 2 },
  { id: '106', name: 'questions', lane: 1 },
  { id: '107', name: 'quizz', lane: 2 },
  { id: '108', name: 'quit', lane: 1 },
  { id: 'Q', name: '005', lane: 2, category: true },
  { id: '109', name: 'raccoon', lane: 1 },
  { id: '111', name: 'rizz', lane: 2 },
  { id: '112', name: 'rum', lane: 0 },
  { id: '113', name: 'generic guy', lane: 2 },
  { id: '114', name: 'rain', lane: 1 },
  { id: '115', name: 'rug', lane: 2 },
  { id: '116', name: 'ruby', lane: 1 },
  { id: 'R', name: '002', lane: 0, category: true },
  { id: '117', name: 'sider', lane: 2 },
  { id: '118', name: 'sony', lane: 1 },
  { id: '119', name: 'sun', lane: 2 },
  { id: '120', name: 'seller', lane: 1 },
  { id: '121', name: 'sims', lane: 2 },
  { id: '122', name: 'slides', lane: 1 },
  { id: '123', name: 'simpsons', lane: 2 },
  { id: '124', name: 'sir', lane: 1 },
  { id: 'S', name: '002', lane: 0, category: true },
];

const descriptions = [
  'Pequenas descobertas que merecem uma segunda olhada.',
  'Uma coleção de ideias, referências e outras curiosidades.',
  'Fragmentos do cotidiano. Guardados para mais tarde.',
  'Nada muito secreto. Só um jeito diferente de ver as coisas.',
];

function Folder({
  file, index, active, pinned, top, onEnter, onLeave, onPin,
}: {
  file: FileItem;
  index: number;
  active: boolean;
  pinned: boolean;
  top: number;
  onEnter: () => void;
  onLeave: () => void;
  onPin: () => void;
}) {
  const x = [105, 420, 705][file.lane];
  const tabWidth = 235;
  const path = `M 16 36 L ${x - 20} 36 Q ${x - 10} 36 ${x - 5} 24 L ${x + 2} 9 Q ${x + 6} 1 ${x + 17} 1 L ${x + tabWidth - 22} 1 Q ${x + tabWidth - 12} 1 ${x + tabWidth - 8} 11 L ${x + tabWidth + 2} 29 Q ${x + tabWidth + 6} 36 ${x + tabWidth + 17} 36 L 982 36 Q 995 36 995 48 L 1008 219 L -8 219 L 3 49 Q 3 36 16 36 Z`;

  return (
    <div
      className="absolute left-0 w-full transition-[top] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none"
      style={{ top, zIndex: index + 1 }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <svg
        className="pointer-events-none absolute left-0 top-0 h-[180px] w-full overflow-visible"
        viewBox="0 0 1000 220"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d={path} fill={active && !file.category ? '#eeeeb9' : '#dededc'} stroke="#20201e" strokeWidth="1.35" vectorEffect="non-scaling-stroke" />
        {file.category && (
          <path d={`M ${x - 12} 36 L ${x + 2} 9 Q ${x + 6} 1 ${x + 17} 1 L ${x + tabWidth - 22} 1 Q ${x + tabWidth - 12} 1 ${x + tabWidth - 8} 11 L ${x + tabWidth + 4} 36 Z`} fill="#171715" />
        )}
      </svg>
      <button
        type="button"
        aria-label={`${file.category ? 'Divisória' : 'Abrir pasta'} ${file.id}, ${file.name}`}
        aria-expanded={active}
        aria-pressed={pinned}
        onFocus={onEnter}
        onBlur={onLeave}
        onClick={onPin}
        className={`relative -top-1 flex min-h-11 items-start justify-between gap-1 rounded-t-xl px-[1.5%] pt-1.5 text-xs font-medium tracking-[-0.04em] outline-none focus-visible:ring-2 focus-visible:ring-black md:text-[17px] ${file.category ? 'text-white' : 'text-[#171715]'}`}
        style={{ marginLeft: `${x / 10}%`, width: `${tabWidth / 10}%` }}
      >
        <span>{file.id}</span>
        <span className="whitespace-nowrap">{file.name}</span>
      </button>
      {active && (
        <div className="relative mx-[7%] mt-0 flex h-[104px] items-center justify-between gap-4 overflow-hidden" aria-live="polite">
          <div className="min-w-0">
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.14em]">
              {file.category ? 'Índice alfabético' : `Arquivo Nº ${file.id}`} / coleção pessoal
            </p>
            <p className="text-xl tracking-[-0.05em] md:text-3xl">{file.category ? `Tudo começa com ${file.id}.` : file.name}</p>
            <p className="mt-2 max-w-sm text-sm text-[#424238]">
              {file.category ? 'Ideias organizadas, mais ou menos.' : descriptions[index % descriptions.length]}
            </p>
          </div>
          <div className="hidden shrink-0 rotate-[-7deg] border border-black/60 bg-[#f6f5e8] px-5 py-4 text-center sm:block">
            <span className="block font-serif text-3xl italic">{file.category ? file.id : '↗'}</span>
            <span className="font-mono text-xs">nota {file.id}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [pinned, setPinned] = useState<number | null>(null);
  const active = hovered ?? pinned;
  const step = 17;
  const expansion = 134;
  const stackHeight = files.length * step + 70 + (active !== null ? expansion : 0);

  function closeFiles() {
    setHovered(null);
    setPinned(null);
  }

  return (
    <main
      className="min-h-screen overflow-x-hidden bg-[#dededc] font-sans text-[#171715] selection:bg-[#faff5c]"
      onKeyDown={(event) => { if (event.key === 'Escape') closeFiles(); }}
    >
      <header className="flex items-start justify-between gap-6 px-6 py-7 md:px-12 md:py-9">
        <a href="#" onClick={(event) => { event.preventDefault(); closeFiles(); }} className="flex min-h-11 items-center gap-2 text-sm tracking-[-0.03em] focus-visible:outline-2">
          <span className="h-2 w-2 rounded-full bg-[#171715]" aria-hidden="true" />
          um arquivo pessoal
        </a>
        <p className="pt-3 text-right font-mono text-xs uppercase tracking-[0.06em]">Ideias, objetos<br />e outras coisas.</p>
      </header>

      <section aria-label="Fichário interativo" className="mx-auto max-w-[1000px] px-5 pb-10 pt-5 md:px-14 md:pt-8">
        <div className="mb-11 flex items-center justify-between gap-4 px-3">
          <p className="font-mono text-xs text-[#50504b]">EST. 2024 — EM CONSTANTE DESORDEM</p>
          <span className="shrink-0 font-mono text-xs text-[#50504b]">{files.filter((file) => !file.category).length} arquivos</span>
        </div>

        <div
          className="relative mx-auto w-[91%] transition-[height] duration-500 motion-reduce:transition-none"
          style={{ height: stackHeight }}
          onMouseLeave={() => setHovered(null)}
        >
          <div className="pointer-events-none absolute -inset-x-2 bottom-0 top-9 border-x border-[#20201e] [transform:perspective(800px)_rotateX(3deg)]" />
          {files.map((file, index) => (
            <Folder
              key={file.id}
              file={file}
              index={index}
              top={index * step + (active !== null && index > active ? expansion : 0)}
              active={active === index}
              pinned={pinned === index}
              onEnter={() => setHovered(index)}
              onLeave={() => setHovered((current) => current === index ? null : current)}
              onPin={() => {
                setPinned((current) => current === index ? null : index);
                setHovered(null);
              }}
            />
          ))}
          <div className="absolute -left-[5%] bottom-[-36px] z-50 h-[90px] w-[110%]">
            <svg className="absolute h-full w-full overflow-visible" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M 0 2 L 1000 2 L 1004 18 L 972 100 M 4 100 L -4 18 L 0 2 M -4 18 L 1004 18" fill="#dededc" stroke="#20201e" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="absolute inset-x-0 top-10 flex justify-center">
              <span className="rotate-[-1deg] rounded-md border border-[#171715] bg-[#faff5c] px-5 py-1.5 text-sm font-medium tracking-[-0.04em] shadow-[1px_2px_0_#171715] md:text-lg">sam's secret files</span>
            </div>
          </div>
        </div>

        <footer className="mt-24 flex flex-col items-center justify-between gap-4 px-2 text-xs text-[#50504b] sm:flex-row">
          <p className="flex items-center gap-2 font-mono">
            <span aria-hidden="true">↗</span>
            <span className="hidden sm:inline">Passe o mouse para explorar. Clique para fixar.</span>
            <span className="sm:hidden">Toque em uma aba para abrir.</span>
          </p>
          <button onClick={closeFiles} className="min-h-11 px-2 font-mono text-xs underline decoration-[#88887d] underline-offset-4 focus-visible:ring-2 focus-visible:ring-black">
            {active !== null ? 'fechar arquivo ×' : 'feito de curiosidade'}
          </button>
        </footer>
      </section>
    </main>
  );
}
