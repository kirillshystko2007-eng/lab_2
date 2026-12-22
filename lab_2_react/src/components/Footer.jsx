import { Fragment, useEffect, useState } from 'react';

function readStorage() {
  return Object.keys(localStorage).map((key) => ({
    key,
    value: localStorage.getItem(key),
  }));
}

function Footer({ github }) {
  const [systemInfo, setSystemInfo] = useState([]);

  useEffect(() => {
    localStorage.setItem('Браузер (userAgent)', navigator.userAgent);
    localStorage.setItem('Платформа', navigator.platform);
    localStorage.setItem('Мова', navigator.language);
    localStorage.setItem('Екран', `${screen.width} × ${screen.height}`);

    setSystemInfo(readStorage());
  }, []);

  return (
    <footer
      id="contacts"
      className="border-t border-stone-300 bg-white px-6 py-10 dark:border-stone-800 dark:bg-stone-900"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-5 font-serif text-2xl font-bold text-orange-700 dark:text-orange-400">
          Контакти
        </h2>
        <address className="leading-loose text-stone-700 not-italic dark:text-stone-300">
          Острув-Великопольський, Польща
          <br />
          GitHub:{' '}
          <a
            href={`https://github.com/${github}`}
            target="_blank"
            rel="noopener"
            className="text-orange-700 underline underline-offset-4 hover:text-orange-900 dark:text-orange-400 dark:hover:text-orange-300"
          >
            github.com/{github}
          </a>
        </address>

        <h2 className="mt-10 mb-5 font-serif text-2xl font-bold text-orange-700 dark:text-orange-400">
          Дані з localStorage
        </h2>
        <dl className="grid gap-x-6 gap-y-1 sm:grid-cols-[max-content_minmax(0,1fr)]">
          {systemInfo.map(({ key, value }) => (
            <Fragment key={key}>
              <dt className="text-stone-600 dark:text-stone-400">{key}</dt>
              <dd className="mb-2 wrap-anywhere text-stone-800 sm:mb-0 dark:text-stone-200">
                {value}
              </dd>
            </Fragment>
          ))}
        </dl>
      </div>
    </footer>
  );
}

export default Footer;
