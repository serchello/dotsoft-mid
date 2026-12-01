// import { useState } from 'react';

// export default function Header({ post }) {
//   const [menuOpen, setMenuOpen] = useState(false);

//   const title = post?.title || 'EcoCorner';
//   const tagline = post?.excerpt || 'Παροχή εργασιών πεδίου';
//   const quote = post?.meta?.quote || post?.header?.quote || 'Έξυπνη ανακύκλωση, καθαρές πόλεις, ενεργοί πολίτες';

//   const logoUrl = post?.header?.banner?.url || '';
//   const logoUrl2 = post?.header?.logo?.url || '';
//   const line = post?.header?.line?.url || '<div className="relative h-1.5 w-full bg-gradient-to-r from-[#2d7d46] via-[#7ac142] to-[#a8d84a]" />';


//   return (
//     <header className="relative">
//       <div
//         className="absolute inset-0 bg-cover bg-center bg-no-repeat"
//         style={{ backgroundImage: `url('/images/header_bg.png')` }}
//       />
//       <div className="absolute inset-0 bg-[#0d1b1f]/70" />
//       <div className="absolute inset-0 bg-gradient-to-r from-[#0d1b1f]/80 via-transparent to-transparent" />

//       <div className="relative bg-transparent text-white border-b-2 border-white/60">
//         <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6">
//           <a href="https://dotsoft.gr/" className="flex items-center gap-2 shrink-0" aria-label="DOTSOFT" target="_blank" rel="noopener noreferrer">
//             <img src="/images/dotsoft-logo.png" alt="DOTSOFT" className="h-14 w-auto" />
//           </a>

//           <div className="flex items-center gap-4 sm:gap-6">
//             <button className="md:hidden" aria-label="Αναζήτηση">
//               <svg className="h-4 w-4 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z" />
//               </svg>
//             </button>

//             {/* <div className="hidden flex-1 items-center gap-2 md:flex max-w-xs">
//               <svg className="h-4 w-4 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z" />
//               </svg>
//               <input
//                 type="text"
//                 placeholder="Αναζήτηση..."
//                 className="w-full bg-transparent text-sm text-white placeholder-white/40 outline-none"
//               />
//             </div> */}

//             <button className="hidden items-center gap-1 text-sm text-white/80 hover:text-white sm:flex font-['Commissioner',sans-serif]">
//               Ελληνικά
//               {/* <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="white">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
//               </svg> */}
//             </button>

//             {/* <button
//               onClick={() => setMenuOpen((v) => !v)}
//               aria-label="Μενού"
//               aria-expanded={menuOpen}
//               className="grid grid-cols-3 gap-[3px] p-1"
//             >
//               {Array.from({ length: 9 }).map((_, i) => (
//                 <span key={i} className="h-[3px] w-[3px] rounded-full bg-white/80" />
//               ))}
//             </button> */}
//           </div>
//         </div>

//         {menuOpen && (
//           <div className="border-t border-white/10 px-4 py-4 md:hidden">
//             <input
//               type="text"
//               placeholder="Αναζήτηση..."
//               className="mb-3 w-full rounded bg-white/10 px-3 py-2 text-sm text-white placeholder-white/40 outline-none"
//             />
//             <button className="font-['Commissioner',sans-serif] text-sm text-white/80 hover:text-white">Ελληνικά</button>
//           </div>
//         )}
//       </div>

//       <div className="relative">

//         <div
//           className="absolute right-0 top-1/2 h-3/4 w-2/3 -translate-y-1/2 blur-3xl"
//           style={{
//             background: `linear-gradient(
//                   to right,
//                   transparent 0%,
//                   ${post.header?.color || '#7ac142'} 40%,
//                   ${post.header?.color || '#7ac142'} 100%
               
//                 )`,
//           }}
//         />

//         <div className="absolute right-0 top-1/2 h-1/2 w-1/3 -translate-y-1/2 bg-gradient-to-r from-transparent to-[#f5a623]/10 blur-2xl" />

//         <div className="relative mx-auto flex max-w-[1400px] flex-col items-start gap-6 px-4 py-8 sm:px-6 sm:py-12 md:flex-row md:items-center md:justify-between md:py-14">

//           <div className="flex items-center gap-3 sm:gap-4">
//             {logoUrl && (
//               <img src={logoUrl} alt={title} className="h-16 w-auto sm:h-24" />
//             )}
//             <div>
//               {logoUrl2 && (
//                 <img src={logoUrl2} alt={title} className="h-12 w-auto sm:h-12" />
//               )}
//               <p className="font-['Commissioner',sans-serif] mt-1 text-md tracking-widest text-white/50 sm:text-md">{tagline}</p>
//             </div>
//           </div>

//           {quote && (
//             <div className="relative w-full md:w-auto">

//               <div
//                 className="-inset-6 to-transparent blur-3xl"
//                 style={{
//                   background: `linear-gradient(
//               to right,
//               transparent 0%,
//               ${post.header?.color || '#7ac142'} 50%,
//               ${post.header?.color || '#7ac142'} 100%
//             )`,
//                 }}
//               />

//               <div className="absolute -inset-8 bg-gradient-to-r from-[#f5a623]/20 to-transparent blur-3xl" />
//               <p className="font-['Commissioner',sans-serif] relative max-w-sm text-center text-xl font-semibold leading-relaxed text-white/95 sm:text-xl md:text-center md:text-xl lg:text-xl">
//                 {quote}
//               </p>
//             </div>
//           )}
//         </div>

//         { line.trim().startsWith('<div') ? (
//           null
//         ) : (
//           <div className="absolute bottom-0 left-0 w-full">
//             <img src={line} alt='line' />
//           </div>
//         )}
//       </div>

//     </header>
//   );
// }


























import { useState } from 'react';

// ID брендов, для которых нужен простой однотонный хедер
const SIMPLE_HEADER_IDS = [26455, 26955];
const SIMPLE_HEADER_COLORS = {
  26455: '#FF6B00', // easyBin
  26955: '#FF6B00', // easyParking
};

export default function Header({ post, postId }) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Определяем, какой хедер рендерить
  const id = Number(postId ?? post?.id);
  const isSimple = SIMPLE_HEADER_IDS.includes(id);

  // Общие данные
  const title = post?.title || 'EcoCorner';
  const tagline = post?.excerpt || 'Παροχή εργασιών πεδίου';
  const quote = post?.meta?.quote || post?.header?.quote || 'Έξυπνη ανακύκλωση, καθαρές πόλεις, ενεργοί πολίτες';

  // Переменные из оригинала
  const logoUrl = post?.header?.banner?.url || '';
  const logoUrl2 = post?.header?.logo?.url || '';
  const line = post?.header?.line?.url || '<div className="relative h-1.5 w-full bg-gradient-to-r from-[#2d7d46] via-[#7ac142] to-[#a8d84a]" />';

  // Переменные для простого хедера
  const simpleColor = post?.header?.color || SIMPLE_HEADER_COLORS[id] || '#FF6B00';

  // ==========================================
  // ВЕТКА 1: ДЛЯ EASYBIN / EASYPARKING
  // ==========================================
  if (isSimple) {
    return (
      <header className="relative">
        {/* ТЕМНАЯ ПАНЕЛЬ НАВИГАЦИИ */}
        <div className="relative z-10 bg-[#1F2937] text-white border-b border-white/10">
          <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6">
            <a href="https://dotsoft.gr/" className="flex items-center gap-2 shrink-0" aria-label="DOTSOFT" target="_blank" rel="noopener noreferrer">
              <img src="/images/dotsoft-logo.png" alt="DOTSOFT" className="h-10 w-auto" />
            </a>
            <div className="flex items-center gap-4 sm:gap-6">
              <button className="md:hidden" aria-label="Αναζήτηση">
                <svg className="h-4 w-4 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button className="hidden items-center gap-1 text-sm text-white/80 hover:text-white sm:flex font-['Commissioner',sans-serif]">
                Ελληνικά
              </button>
            </div>
          </div>
        </div>

        {/* ОРАНЖЕВЫЙ БАННЕР */}
        <div className="relative">
          <div className="absolute inset-0" style={{ backgroundColor: simpleColor }} />

          <div className="relative mx-auto flex max-w-[1400px] flex-col items-start px-4 py-10 sm:px-6 sm:py-14">
            <div className="flex flex-col items-start gap-1">
              {/* Используем logoUrl2 (так как в твоем оригинале logo лежит в header.logo) */}
              {logoUrl2 && <img src={logoUrl2} alt={title}
                className={`w-full ${ (isSimple !==26455 || isSimple !==26955) ? 'h-32 w-auto object-contain object-left sm:h-28' : 'h-10 w-auto object-contain object-left sm:h-16'}`}

              />}
              <div className="flex flex-col items-start">
                 <p className="font-['Commissioner',sans-serif] mt-1 text-left text-base tracking-wide text-white sm:text-lg">
                  {tagline}
                </p>
              </div>
            </div>
          </div>

          {/* Белая линия снизу */}
          {line.trim().startsWith('<div') ? (
            <div className="absolute bottom-0 left-0 w-full h-[3px] bg-white" />
          ) : (
            <div className="absolute bottom-0 left-0 w-full">
              <img src={line} alt='line' className="w-full h-auto" />
            </div>
          )}
        </div>
      </header>
    );
  }

  // ==========================================
  // ВЕТКА 2: ОРИГИНАЛЬНЫЙ ХЕДЕР (ДЛЯ ВСЕХ ОСТАЛЬНЫХ)
  // ==========================================
  return (
    <header className="relative">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('/images/header_bg.png')` }}
      />
      <div className="absolute inset-0 bg-[#0d1b1f]/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0d1b1f]/80 via-transparent to-transparent" />

      <div className="relative bg-transparent text-white border-b-2 border-white/60">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6">
          <a href="https://dotsoft.gr/" className="flex items-center gap-2 shrink-0" aria-label="DOTSOFT" target="_blank" rel="noopener noreferrer">
            <img src="/images/dotsoft-logo.png" alt="DOTSOFT" className="h-14 w-auto" />
          </a>

          <div className="flex items-center gap-4 sm:gap-6">
            <button className="md:hidden" aria-label="Αναζήτηση">
              <svg className="h-4 w-4 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            <button className="hidden items-center gap-1 text-sm text-white/80 hover:text-white sm:flex font-['Commissioner',sans-serif]">
              Ελληνικά
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 px-4 py-4 md:hidden">
            <input
              type="text"
              placeholder="Αναζήτηση..."
              className="mb-3 w-full rounded bg-white/10 px-3 py-2 text-sm text-white placeholder-white/40 outline-none"
            />
            <button className="font-['Commissioner',sans-serif] text-sm text-white/80 hover:text-white">Ελληνικά</button>
          </div>
        )}
      </div>

      <div className="relative">
        <div
          className="absolute right-0 top-1/2 h-3/4 w-2/3 -translate-y-1/2 blur-3xl"
          style={{
            background: `linear-gradient(
                  to right,
                  transparent 0%,
                  ${post.header?.color || '#7ac142'} 40%,
                  ${post.header?.color || '#7ac142'} 100%
               
                )`,
          }}
        />

        <div className="absolute right-0 top-1/2 h-1/2 w-1/3 -translate-y-1/2 bg-gradient-to-r from-transparent to-[#f5a623]/10 blur-2xl" />

        <div className="relative mx-auto flex max-w-[1400px] flex-col items-start gap-6 px-4 py-8 sm:px-6 sm:py-12 md:flex-row md:items-center md:justify-between md:py-14">

          <div className="flex items-center gap-3 sm:gap-4">
            {logoUrl && (
              <img src={logoUrl} alt={title} className="h-16 w-auto sm:h-24" />
            )}
            <div>
              {logoUrl2 && (
                <img src={logoUrl2} alt={title} className="h-12 w-auto sm:h-12" />
              )}
              <p className="font-['Commissioner',sans-serif] mt-1 text-md tracking-widest text-white/50 sm:text-md">{tagline}</p>
            </div>
          </div>

          {quote && (
            <div className="relative w-full md:w-auto">
              <div
                className="-inset-6 to-transparent blur-3xl"
                style={{
                  background: `linear-gradient(
              to right,
              transparent 0%,
              ${post.header?.color || '#7ac142'} 50%,
              ${post.header?.color || '#7ac142'} 100%
            )`,
                }}
              />

              <div className="absolute -inset-8 bg-gradient-to-r from-[#f5a623]/20 to-transparent blur-3xl" />
              <p className="font-['Commissioner',sans-serif] relative max-w-sm text-center text-xl font-semibold leading-relaxed text-white/95 sm:text-xl md:text-center md:text-xl lg:text-xl">
                {quote}
              </p>
            </div>
          )}
        </div>

        { line.trim().startsWith('<div') ? (
          null
        ) : (
          <div className="absolute bottom-0 left-0 w-full">
            <img src={line} alt='line' />
          </div>
        )}
      </div>

    </header>
  );
}