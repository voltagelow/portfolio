import { site, social } from "../content_option";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p suppressHydrationWarning>© {new Date().getFullYear()} {site.name}</p>
        <ul>
          {social.linkedin && <li><a href={social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>}
          {social.github && <li><a href={social.github} target="_blank" rel="noreferrer">GitHub</a></li>}
          <li><a href="#top">Back to top ↑</a></li>
        </ul>
      </div>
    </footer>
  );
}
