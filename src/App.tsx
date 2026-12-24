import { useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent } from 'react'

const assetPathPrefix = '/assets'
const email = 'alex.morgan@example.com'

const memories = [
  {
    id: 'about', node: '8:91', number: '01', title: 'About me', category: 'ABOUT',
    image: '6018f3130567c71b.png', alt: 'Overhead portrait of a person in red seated on a path',
    placement: [40, 106, 198, 264], angle: -2.65, skew: .75, tape: '#ead398c7',
    heading: 'Hi, I’m Alex.', caption: 'IN THE STUDIO  /  STUDENT PORTRAIT',
    story: 'I’m a design student working across typography, illustration, and visual identity. I like making things you can hold: posters, small publications, and printed experiments.',
    noteTitle: 'CURRENTLY EXPLORING',
    note: 'Printmaking, book design, and what happens when digital ideas meet paper.',
  },
  {
    id: 'after-hours', node: '8:98', number: '02', title: 'UMD NSA', category: 'POSTER DESIGN',
    image: 'c9f4a028e2de5554.png', alt: 'Nepali Student Association group photo',
    placement: [466, 108, 344, 193.5], angle: 2.29, skew: -.65, tape: '#e5c8dac7',
    heading: 'After Hours', caption: 'SELECTED WORK  /  RISOGRAPH PRINTS',
    story: 'A poster series for an imagined late-night campus arts festival. I used oversized type and misregistered color to capture what a familiar place feels like after dark.',
    noteTitle: 'PROCESS',
    note: 'I tested two-color risograph prints to see how much energy I could get from a limited palette.',
  },
  {
    id: 'field-notes', node: '8:92', number: '03', title: 'Research', category: 'EDITORIAL', hideCardCategory: true,
    image: '87f1e46a662f6486.png', alt: 'Research poster with charts, maps, and text panels',
    placement: [905, 76, 284, 213], angle: 3, skew: -.85, tape: '#cfc8edc7',
    heading: 'Field Notes', caption: 'SELECTED WORK  /  PUBLICATION DESIGN',
    story: 'A pocket field guide to plants found on everyday walks. I paired botanical drawings with short observations, leaving space for readers to make their own notes.',
    noteTitle: 'PROCESS',
    note: 'I built a modular grid that keeps diagrams and notes readable on a small page.',
  },
  {
    id: 'common-ground', node: '8:93', number: '04', title: 'Photography/Media', category: 'BRAND IDENTITY', hideCardCategory: true,
    image: '2be2b3f639d8957e.png', alt: 'Overhead café photograph with a pastry and a cup of coffee',
    placement: [956, 376, 311, 207.38], angle: -3.09, skew: .88, tape: '#ebddabc7',
    heading: 'Common Ground', caption: 'SELECTED WORK  /  PACKAGING STUDY',
    story: 'A brand concept for a neighborhood coffee shop. A checkerboard inspired by café tablecloths carries the identity across cups, bags, and printed paper.',
    noteTitle: 'PROCESS',
    note: 'I tested how the pattern and wordmark held up at packaging scale and in a single ink.',
  },
  {
    id: 'contact', node: '8:94', number: '05', title: 'Contact & Resume', category: 'CONTACT', hideCardCategory: true,
    image: '0dcd520106b07b69.png', alt: 'Group of friends posing outdoors in the sunlight',
    placement: [581, 581, 314, 209.381], angle: 1.76, skew: -.5, tape: '#d9c8efc7',
    heading: 'Say hello.', caption: 'CORRESPONDENCE  /  LET’S CONNECT',
    story: 'Have a project in mind, or want to talk about student work? I’m open to collaborations, internships, and conversations about design.',
    noteTitle: 'EMAIL', note: email,
  },
] as const

type Memory = (typeof memories)[number]
const exhibitLabel = 'font-inter-semi font-semibold text-[10px] leading-normal tracking-[1.6px] text-[#544179]'
const exhibitAction = 'inline-flex min-h-11 items-center self-start rounded-[3px] border border-[#d9cbe8] bg-[#eae1f8] px-[13px] font-inter-semi text-[12px] leading-normal font-semibold whitespace-pre text-exhibit hover:bg-[#e0d3f1] cursor-pointer'

function Photograph({ memory, alt = '', className }: { memory: Memory; alt?: string; className: string }) {
  const [failed, setFailed] = useState(false)
  return (
    <span className={`relative block overflow-hidden ${className}`}>
      {failed ? (
        <span className="absolute inset-0 grid place-items-center bg-[#f1eaf8] p-2 text-center font-inter text-sm text-exhibit-muted">
          Photograph unavailable
        </span>
      ) : (
        <img src={`${assetPathPrefix}/${memory.image}`} alt={alt} onError={() => setFailed(true)} className="pointer-events-none absolute inset-0 size-full object-contain" />
      )}
    </span>
  )
}

function MemoryCard({ memory, onOpen }: { memory: Memory; onOpen: (event: MouseEvent<HTMLButtonElement>) => void }) {
  const [x, y, width, height] = memory.placement
  const cardCategory = 'hideCardCategory' in memory ? null : memory.category
  const style = {
    '--x': x, '--y': y, '--w': width + 20, '--photo': `${width} / ${height}`,
    '--tilt': `rotate(${memory.angle}deg) skewX(${memory.skew}deg)`, '--tape': memory.tape,
  } as CSSProperties

  return (
    <button
      type="button"
      data-node-id={memory.node}
      aria-haspopup="dialog"
      aria-label={cardCategory ? `${memory.title}, ${cardCategory}` : memory.title}
      onClick={onOpen}
      style={style}
      className={`relative z-10 block w-full min-w-0 cursor-pointer [transform:var(--tilt)] overflow-hidden border border-[#e3ddd3] bg-[#fffefb] px-[calc(9*var(--u))] pt-[calc(9*var(--u))] pb-[calc(10*var(--u))] text-left shadow-[1px_7px_14px_#39304c26] transition-[transform,box-shadow,background-color,border-color] duration-[190ms] ease-out hover:z-20 hover:border-[#bcabd8] hover:bg-[#fffcf5] hover:[transform:var(--tilt)_scale(1.085)] hover:shadow-[1px_13px_26px_#39304c38] focus-visible:z-20 focus-visible:[transform:var(--tilt)_scale(1.045)] min-[800px]:absolute min-[800px]:left-[calc(var(--x)*var(--u))] min-[800px]:top-[calc(var(--y)*var(--u))] min-[800px]:w-[calc(var(--w)*var(--u))] ${memory.id === 'about' ? 'max-[549px]:mx-auto max-[549px]:max-w-[270px]' : ''}`}
    >
      <Photograph memory={memory} className="w-full [aspect-ratio:var(--photo)]" />
      <span className="mt-[calc(6*var(--u))] flex flex-wrap items-center justify-between gap-x-1 gap-y-1 leading-normal min-[800px]:flex-nowrap">
        <span className="flex items-center gap-[calc(8*var(--u))] whitespace-nowrap">
          <span className="font-inter-semi text-[calc(10*var(--u))] font-semibold tracking-[calc(.8*var(--u))] text-caption">{memory.number}</span>
          <span className="font-lora text-[calc(18*var(--u))]">{memory.title}</span>
        </span>
        <span className="flex items-center gap-[calc(8*var(--u))] font-inter-semi font-semibold whitespace-nowrap text-caption">
          {cardCategory && <span className="text-[calc(9*var(--u))] tracking-[calc(.9*var(--u))]">{cardCategory}</span>}
          <span aria-hidden="true" className="text-[calc(14*var(--u))]">↗</span>
        </span>
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute top-[calc(-9*var(--u))] left-1/2 h-[calc(22*var(--u))] w-[calc(84*var(--u))] -translate-x-1/2 rotate-3 rounded-[1px] bg-[var(--tape)]" />
    </button>
  )
}

function Exhibit({ memory, onReturnToWall }: { memory: Memory; onReturnToWall: () => void }) {
  return (
    <div className="grid w-full items-center gap-5 min-[700px]:grid-cols-[minmax(0,450fr)_minmax(0,406fr)] min-[700px]:gap-[32px]">
      <figure className="flex min-w-0 flex-col gap-3">
        <div className="border border-[#e1d9e3] bg-white p-[5px]">
          <Photograph memory={memory} alt={memory.alt} className="aspect-[438/310] w-full bg-[#f2eeea]" />
        </div>
        <figcaption className="font-inter-semi text-[9px] leading-normal font-semibold whitespace-pre-wrap tracking-[1.4px] text-exhibit-muted">{memory.caption}</figcaption>
      </figure>
      <div className="flex min-w-0 flex-col gap-[15px]">
        <h2 id="exhibit-heading" className={`font-lora leading-[1.1] tracking-[-1.8px] ${memory.id === 'common-ground' ? 'text-[clamp(30px,3.8vw,40px)]' : 'text-[clamp(32px,4vw,45px)]'}`}>{memory.heading}</h2>
        <p className="max-w-[386px] font-inter text-[15px] leading-6">{memory.story}</p>
        <div className="flex max-w-[386px] flex-col gap-1.5">
          <p className={exhibitLabel}>{memory.noteTitle}</p>
          <p className="font-inter text-sm leading-[22px] text-exhibit-muted">{memory.note}</p>
        </div>
        {memory.noteTitle === 'PROCESS' && <button type="button" onClick={onReturnToWall} className={exhibitAction}>{'All projects  ↗'}</button>}
        {memory.id === 'contact' && <a href={`mailto:${email}`} className={exhibitAction}>{'Open email  ↗'}</a>}
      </div>
    </div>
  )
}

export default function App() {
  const [overlay, setOverlay] = useState<Memory | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const backdropPress = useRef(false)

  useLayoutEffect(() => {
    if (!overlay || !dialog.current) return
    if (!dialog.current.open) dialog.current.showModal()
    dialog.current.scrollTop = 0
    closeButton.current?.focus({ preventScroll: true })
  }, [overlay])

  function onClose() {
    setOverlay(null)
    trigger.current?.focus({ preventScroll: true })
  }

  return (
    <>
      <main data-node-id="8:90" aria-label="Memory Wall" className="relative min-h-dvh overflow-hidden bg-[#e4e0dc] text-ink">
        <img src={`${assetPathPrefix}/5634f74c9d807639.png`} alt="" onError={(event) => { event.currentTarget.hidden = true }} className="pointer-events-none absolute inset-0 size-full object-cover" />
        <div className="relative mx-auto max-w-[1440px] [container-type:inline-size]">
          <div className="relative mx-auto grid max-w-[680px] grid-cols-1 items-start gap-x-7 gap-y-8 px-6 py-8 [--u:1px] min-[550px]:grid-cols-2 min-[800px]:block min-[800px]:min-h-[calc(850*var(--u))] min-[800px]:max-w-none min-[800px]:p-0 min-[800px]:[--u:calc(100cqw/1440)]">
            <div aria-hidden="true" data-node-id="8:95" className="pointer-events-none z-[11] hidden border border-[#d8cdea] bg-[#eae2fd] shadow-[1px_10px_13px_#39304c26] min-[800px]:absolute min-[800px]:top-[calc(405*var(--u))] min-[800px]:left-[calc(39*var(--u))] min-[800px]:block min-[800px]:h-[calc(235*var(--u))] min-[800px]:w-[calc(484*var(--u))] min-[800px]:[transform:rotate(-1.06deg)_skewX(.3deg)]">
              <span className="absolute top-[calc(68*var(--u))] left-[calc(31*var(--u))] h-px w-[calc(364*var(--u))] bg-[#9888bcba]" />
            </div>
            <aside data-node-id="8:99" className="relative order-first col-span-full w-full max-w-[312px] [transform:rotate(-2.82deg)_skewX(.8deg)] overflow-hidden border border-[#f0e2ba] bg-[#fff3ce] px-[calc(17*var(--u))] pt-[calc(16*var(--u))] pb-[calc(22*var(--u))] leading-normal shadow-[1px_6px_13px_#39304c1a] min-[800px]:absolute min-[800px]:top-[calc(704*var(--u))] min-[800px]:left-[calc(48*var(--u))] min-[800px]:min-h-[calc(104*var(--u))] min-[800px]:w-[calc(312*var(--u))]">
              <h1 className="font-lora-italic text-[calc(26*var(--u))] italic">Pick a memory.</h1>
              <p className="mt-[calc(10*var(--u))] font-inter text-[calc(13*var(--u))] text-[#554b58]">Hover to zoom. Click to look closer.</p>
              <span aria-hidden="true" className="absolute top-[calc(-5*var(--u))] left-[calc(104*var(--u))] h-[calc(16*var(--u))] w-[calc(60*var(--u))] rotate-5 bg-[#e9d8aeb5]" />
            </aside>
            {memories.map((memory) => (
              <MemoryCard key={memory.id} memory={memory} onOpen={(event) => {
                trigger.current = event.currentTarget
                setOverlay(memory)
              }} />
            ))}
          </div>
        </div>
      </main>
      <dialog
        ref={dialog}
        aria-labelledby="exhibit-heading"
        onClose={onClose}
        onPointerDown={(event) => { backdropPress.current = event.target === event.currentTarget }}
        onClick={(event) => {
          if (event.target === event.currentTarget && backdropPress.current) dialog.current?.close()
          backdropPress.current = false
        }}
        className="fixed inset-0 m-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-[950px] overflow-auto overscroll-contain rounded-[9px] border border-[#dad0e7] bg-[#fffdfa] p-0 text-exhibit shadow-[0px_16px_46px_#3329403d] open:animate-dissolve backdrop:bg-[#41354f57] min-[800px]:w-[min(66%,950px)]"
      >
        {overlay && (
          <div key={overlay.id} className="flex animate-dissolve flex-col gap-5 px-4 pt-3 pb-5 min-[700px]:gap-[25px] min-[700px]:px-[clamp(18px,2.1vw,30px)] min-[700px]:pt-[clamp(14px,1.6vw,23px)] min-[700px]:pb-[clamp(18px,2vw,28px)]">
            <header className="flex items-center justify-between gap-3">
              <p className={`${exhibitLabel} whitespace-pre-wrap`}>{`THE PORTFOLIO WALL   /   ${overlay.number} / ${overlay.category}`}</p>
              <button ref={closeButton} type="button" onClick={() => dialog.current?.close()} className={`${exhibitAction} shrink-0`}>{'Close  ×'}</button>
            </header>
            <hr className="border-0 border-t border-[#ddd1e6]" />
            <Exhibit memory={overlay} onReturnToWall={() => dialog.current?.close()} />
          </div>
        )}
      </dialog>
    </>
  )
}
