import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="social-medias">
        <a href="https://facebook.com" target="_blank" rel="noreferrer"><img src="/images/fb.png" alt="Facebook icon" /></a>
        <a href="https://x.com" target="_blank" rel="noreferrer"><img src="/images/tw.png" alt="Twitter icon" /></a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer"><img src="/images/ig.png" alt="Instagram icon" /></a>
      </div>

      <div className="logo">
        <img src="/images/logo.png" alt="Logo"/>
      </div>

      <div className="text">
        <p>Desenvolvido por Gabriel P. com Alura.</p>
      </div>
    </footer>
  );
};

export default Footer;
