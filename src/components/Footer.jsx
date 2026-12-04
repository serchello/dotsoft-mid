import { useState } from 'react';

// Προϊόντα της οικογένειας easy® (easyParking κ.λπ.) — στο footer τους
// εμφανίζονται οι σύνδεσμοι προς easy.com και easyHistory
const EASY_BRAND_IDS = [26955, 26455];

export default function Footer({ contact = {}, postId }) {
  const isEasyBrand = EASY_BRAND_IDS.includes(Number(postId));

  const [form, setForm] = useState({ name: '', company: '', email: '' });
  const [status, setStatus] = useState('idle');

  const address = contact?.address || 'Ποσειδώνος 71, Θεσσαλονίκη Πυλαία, 55535';
  const email = contact?.email || 'info@dotsoft.gr';
  const phone = contact?.phone || '+30 2310 500181';
  const fax = contact?.fax || '+30 2310 551844';
  const gemh = contact?.gemh || '059277904000';

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => setStatus('sent'), 600);
  }

  return (
    <footer className="relative overflow-hidden text-white font-['Commissioner',sans-serif]">
      <div className="relative">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-[70%] px-14 sm:px-20 pt-12 bg-[#1f2e32]">
            <a href="https://dotsoft.gr/" className="inline-flex items-center gap-2" aria-label="DOTSOFT" target="_blank" rel="noopener noreferrer">
              <img src="/images/logo_footer.png" alt="DOTSOFT" className="h-9 w-auto" />
            </a>

            <div className="mt-10 grid grid-cols-1 gap-10 sm:mt-12 md:grid-cols-2 md:gap-16">

              <div>
                <h3 className="text-md font-semibold tracking-wide text-white/70">Επικοινωνία</h3>
                <ul className="mt-4 space-y-3 text-sm text-white/80">
                  <ContactRow icon={<IconBuilding />}>{address}</ContactRow>
                  <ContactRow icon={<IconMail />}>
                    <a href={`mailto:${email}`} className="hover:text-[#7ac142]">{email}</a>
                  </ContactRow>
                  <ContactRow icon={<IconPhone />}>
                    <a href={`tel:${phone.replace(/\s/g, '')}`} className="hover:text-[#7ac142]">{phone}</a>
                  </ContactRow>
                  <ContactRow icon={<IconFax />}>{fax}</ContactRow>
                  <ContactRow icon={<IconId />}>Αρ.ΓΕΜΗ: {gemh}</ContactRow>
                </ul>
              </div>

              <div>
                <h3 className="text-md font-semibold tracking-wide text-white/70">Σχετικά με εμάς</h3>
                <p className="mt-4 text-sm text-white/80">
                  Η DOTSOFT είναι μια εταιρεία που ειδικεύεται στην ανάπτυξη καινοτόμων τεχνολογιών για επιχειρήσεις και οργανισμούς.
                  Προσφέρουμε λύσεις λογισμικού υψηλής ποιότητας που καλύπτουν τις ανάγκες των πελατών μας.

                </p>
              </div>


              {/* <div>
                <h3 className="text-md font-semibold tracking-wide text-white/70">Εγγραφείτε στο Newsletter!</h3>

                {status === 'sent' ? (
                  <p className="mt-4 rounded border border-[#7ac142]/40 bg-[#7ac142]/10 px-4 py-3 text-sm text-[#7ac142]">
                    ✓ Εγγραφήκατε επιτυχώς στο newsletter.
                  </p>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-5 max-w-md">
                    <FooterInput name="name" placeholder="Ονοματεπώνυμο *" value={form.name} onChange={handleChange} />
                    <FooterInput name="company" placeholder="Φορέας *" value={form.company} onChange={handleChange} />
                    <FooterInput name="email" type="email" placeholder="Διεύθυνση Email *" value={form.email} onChange={handleChange} />
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="mt-1 w-full border-b border-white/20 py-3 text-center text-sm font-medium text-white/90 transition hover:border-[#7ac142] hover:text-[#7ac142] disabled:opacity-60"
                    >
                      {status === 'sending' ? 'Αποστολή…' : 'Εγγραφείτε!'}
                    </button>
                  </form>
                )}
              </div> */}
            </div>
          </div>

          <div className={`${isEasyBrand ? 'block' : 'hidden md:block'} w-full bg-cover bg-center bg-no-repeat md:w-[30%] md:min-h-[370px]`}
            style={{ backgroundImage: `url('/images/Background.png')` }} >



            <div className="flex h-full flex-col items-center justify-center px-14 sm:px-20 py-12">

              {/* Μόνο για τα προϊόντα easy® — ανοίγουν σε νέα καρτέλα */}
              {isEasyBrand && (
                <div className="mt-6 w-full max-w-[320px] rounded-xl border border-white/15 bg-white/5 px-5 py-4 backdrop-blur-sm">
                  <a
                    href="https://easy.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 text-sm !text-white/85 transition-colors hover:!text-[#7ac142]"
                  >
                    <span className="!text-inherit">
                      Part of the{' '}
                      <strong className="font-semibold !text-white group-hover:!text-[#7ac142]">easy®</strong>{' '}
                      family of brands
                    </span>
                    <IconExternal />
                  </a>

                  <div className="my-3 h-px bg-white/10" aria-hidden="true" />

                  <a
                    href="https://easyhistory.info"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 text-sm !text-white/85 transition-colors hover:!text-[#7ac142]"
                  >
                    <span className="!text-inherit">
                      Please visit{' '}
                      <strong className="font-semibold !text-white group-hover:!text-[#7ac142]">easyHistory</strong>{' '}
                      for more information.
                    </span>
                    <IconExternal />
                  </a>
                </div>
              )}

            </div>




          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-[#19272B]">
        <div className="mx-auto flex max-w-[1800px] flex-col items-center gap-4 px-4 py-6 text-sm text-white/80 sm:px-6 md:flex-row md:justify-between">
          <div className="flex items-center gap-3 order-1">
            <SocialIcon href="https://www.facebook.com/dotsoft/" label="Facebook">
              <img src="/images/svg/facebook.svg" alt="Facebook" className="h-7 w-7" />
            </SocialIcon>
            <SocialIcon href="https://www.youtube.com/@dotsoftinfo7067" label="YouTube">
              <img src="/images/svg/youtube.svg" alt="YouTube" className="h-7 w-7" />
            </SocialIcon>
            <SocialIcon href="https://www.linkedin.com/company/dotsoft-sa/posts/?feedView=all" label="LinkedIn">
              <img src="/images/svg/linkedin.svg" alt="LinkedIn" className="h-7 w-7" />
            </SocialIcon>
          </div>
          <p className="order-3 text-center md:order-2 text-[#f1ffff]">
            © Copyright DOTSOFT SA {new Date().getFullYear()}. All Rights Reserved.
          </p>

          <div className="order-2 flex flex-col items-center gap-1 text-center md:order-3 md:items-end md:text-right text-[#ffffff]">
            <div className="flex gap-4">
              <a href="/cookie-policy" className="hover:text-white text-[#ffffff] transition-colors">Πολιτική Cookies</a>
              <a href="/terms-of-use" className="hover:text-white text-[#ffffff] transition-colors">Όροι Χρήσης</a>
            </div>
            <a href="/privacy-policy" className="hover:text-white transition-colors">Προσωπικά Δεδομένα</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ContactRow({ icon, children }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 text-[#7ac142]">{icon}</span>
      <span className="text-[#ffffff]">{children}</span>
    </li>
  );
}

function FooterInput(props) {
  return (
    <input
      {...props}
      required
      className="mb-4 w-full border-b border-white/20 bg-transparent pb-2 text-sm text-white placeholder-white/50 outline-none transition focus:border-[#7ac142]"
    />
  );
}

function SocialIcon({ href, label, children }) {
  return (
    <a href={href} aria-label={label} className="flex items-center justify-center rounded-full transition hover:scale-110 hover:opacity-80">
      {children}
    </a>
  );
}

function IconBuilding() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="#ffffff">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 21h18M5 21V6l7-3 7 3v15M9 9h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1" />
    </svg>
  );
}
function IconMail() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="#ffffff">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 6l9 6 9-6M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1z" />
    </svg>
  );
}
function IconPhone() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="#ffffff">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5c0 9.4 6.6 16 16 16l2-4-5-2-2 2c-2.5-1-4-2.5-5-5l2-2-2-5H3z" />
    </svg>
  );
}
function IconFax() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="#ffffff">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 3h9v6H6zM4 9h16v10a1 1 0 01-1 1H5a1 1 0 01-1-1V9zM8 14h8" />
    </svg>
  );
}
function IconId() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="#ffffff">
      <rect x="3" y="5" width="18" height="14" rx="2" strokeWidth={1.8} />
      <path strokeLinecap="round" strokeWidth={1.8} d="M7 9h4M7 12h6M7 15h3" />
    </svg>
  );
}

function IconExternal() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 shrink-0 !stroke-white opacity-70 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:!stroke-[#7ac142] group-hover:opacity-100"
      fill="none"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" />
    </svg>
  )
}