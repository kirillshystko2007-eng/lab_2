function Footer({ email, github }) {
  return (
    <footer id="contacts">
      <h2>Контакти</h2>
      <address>
        Острув-Великопольський, Польща
        <br />
        Email: <a href={`mailto:${email}`}>{email}</a>
        <br />
        GitHub:{' '}
        <a href={`https://github.com/${github}`} target="_blank" rel="noopener">
          github.com/{github}
        </a>
      </address>
    </footer>
  );
}

export default Footer;
