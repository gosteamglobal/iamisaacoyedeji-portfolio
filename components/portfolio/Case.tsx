import Image from "next/image";

const MESS = ["Has Musa paid?", "Register_FINAL_v3", "Class moved to 4pm", "Who marked today?", "Send me the report", "School list (new)", "Bisi was absent", "Resend the receipt", "Fees_Nov_copy", "Which link is it?", "New school, 40 children", "Where is the timetable?"];

/** The case study. Each hard decision has a small moving picture that shows it, not an icon. */
export function Case() {
  return (
    <section id="case-study" className="case">
      <div className="case-in">
        <h2>From WhatsApp and spreadsheets to <em>one platform.</em></h2>
        <div className="mess" data-r>
          <div className="mess-end"><Image src="/portfolio/gs-today.webp" alt="GO STEAM OS: classes today and who is waiting for an answer. Made-up names" fill sizes="(min-width: 1000px) 980px, 92vw" /></div>
          {MESS.map((m, k) => <i key={m} style={{ "--k": k } as React.CSSProperties} aria-hidden>{m}</i>)}
        </div>
        <div className="told">
          <div><h3>The situation</h3><p>GO STEAM teaches coding and robotics to children in homes and partner schools. Classes, attendance, payments and parent reports lived in chats and spreadsheets, and every new school added more manual work.</p></div>
          <div><h3>My role</h3><p>Sole engineer and product owner. I designed the data model, wrote the frontend and backend, set up auth and security, and run deploys and production support myself.</p></div>
          <div><h3>How it is built</h3><p>Next.js on Vercel. Supabase Postgres with row-level security on every table, and Supabase Auth with a request gate for approval. Resend for email, pg_cron for scheduled jobs, and AI calls through one shared helper with fallbacks.</p></div>
        </div>

        <div className="hard">
          <h3>Four hard decisions</h3>
          <article data-r>
            <div className="toy" aria-hidden><div className="own"><b>Family 1 <span>Mon 4pm</span></b><b className="mine">Your family <span>Tue 5pm</span></b><b>Family 3 <span>Wed 4pm</span></b><b>Family 4 <span>Sat 10am</span></b></div></div>
            <div><h4>The database protects privacy, not the screen</h4><p>An audit showed that parents could see class sessions from other families’ groups, and any instructor could read every recurring schedule. Hiding rows on the screen was not enough. I rewrote the Postgres row-level security so each role can only query its own rows, then removed the default grants and gave every table explicit ones.</p></div>
          </article>
          <article data-r>
            <div className="toy" aria-hidden><div className="seat">{([["Class code", "K7Q2"], ["Seat", "14"], ["PIN", "••••"]] as const).map(([l, v], r) => <label key={l}>{l}<b>{[...v].map((c, i) => <span key={i} style={{ "--t": r * 4 + i } as React.CSSProperties}>{c}</span>)}</b></label>)}<u>Start learning</u></div></div>
            <div><h4>Children with no email still get real accounts</h4><p>Schools buy seats for whole classrooms of children who have no email address. Each seat is a real auth user. A child signs in with a class code, a seat number and a PIN they choose the first time. Heads of school get one read-only login that admins can remove.</p></div>
          </article>
          <article data-r>
            <div className="toy" aria-hidden>
              <svg className="wifi" viewBox="0 0 32 28"><path d="M3 10a19 19 0 0 1 26 0M8 16a12 12 0 0 1 16 0M13 22a5 5 0 0 1 6 0" /><path className="cut" d="M4 3l24 23" /></svg>
              <div className="cert">Certificate<small>Module 1 passed</small><svg viewBox="0 0 9 9"><path d="M0 0h3v3H0zM6 0h3v3H6zM0 6h3v3H0zM4 0h1v2H4zM4 3h2v1H4zM0 4h2v1H0zM7 4h2v1H7zM3 5h1v1H3zM5 5h1v2H5zM7 6h1v1H7zM4 7h1v2H4zM6 8h1v1H6zM8 7h1v2H8zM3 4h1v1H3z" /></svg></div>
            </div>
            <div><h4>Tests and certificates that work without Wi-Fi</h4><p>Many partner schools have weak or no internet. Module tests mark on the device. Each certificate carries a validated code and a QR that anyone can check on the public site once the device is back online.</p></div>
          </article>
          <article data-r>
            <div className="toy" aria-hidden><div className="facts"><div>{["3 classes", "2 lessons done", "120 points"].map((f, k) => <b key={f} style={{ "--k": k } as React.CSSProperties}>{f}</b>)}</div><p>Bisi came to all three classes this week and finished two lessons.</p></div></div>
            <div><h4>AI that reports only facts, at a fixed cost</h4><p>Every Monday, parents get a short story of their child’s week. It gathers real attendance, lessons and points, and makes one cached model call per child. If the main provider fails it uses a free model, and in a quiet week it writes nothing.</p></div>
          </article>
        </div>

        <dl className="sums" data-r>
          {[["2,100+", "children on attendance registers"], ["49", "partner schools managed in one place"], ["138", "class sessions logged by instructors"], ["15", "staff accounts running their work in it"]].map(([n, l], k) => <div key={l} style={{ "--k": k } as React.CSSProperties}><dt>{n}</dt><dd>{l}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
