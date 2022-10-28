import { Logo } from 'components/Icons';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import footerGraphic from 'public/footerGraphic.svg';
import * as React from 'react';

const Widget = dynamic(() => import('./AnteWIdget'), {
  ssr: false,
});

// TODO add translations
const Footer = () => {
  return (
    <footer className="relative mt-20 flex flex-col flex-wrap gap-12 bg-lc-black p-10 text-lp-white sm:p-20 sm:min-h-[26.25rem] md:min-h-[20rem] md:flex-row md:justify-between md:p-24">
      <div className="z-10 flex flex-col gap-4 2xl:gap-8 items-start">
        <Logo />
        <p className="flex w-fit flex-wrap gap-[2px] rounded text-sm text-lc-primary backdrop-blur-xl lg:text-base xl:flex-col">
          <span>© LeafCoin 2022.</span> <span>All rights reserved.</span>
        </p>
      </div>

      <div className="z-10 flex flex-wrap gap-12 rounded sm:gap-24 md:flex-row xl:mr-[21.25rem] xl:text-lg 2xl:mr-[25rem]">
        <div className="flex flex-col gap-4">
          <h3 className="font-exo w-fit rounded text-xl font-bold backdrop-blur-xl xl:text-2xl">Community</h3>
          <ul className="flex w-fit flex-col gap-2 rounded backdrop-blur-xl md:gap-4">
            <li>
              <a href="https://twitter.com/" target="_blank" rel="noreferrer noopener">
                Twitter
              </a>
            </li>
            <li>
              <a href="https://instagram.com/" target="_blank" rel="noreferrer noopener">
                Instagram
              </a>
            </li>
            <li>
              <a href="https://t.me/" target="_blank" rel="noreferrer noopener">
                Telegram
              </a>
            </li>
            <li>
              <a href="https://discord.gg/" target="_blank" rel="noreferrer noopener">
                Discord
              </a>
            </li>
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="font-exo w-fit rounded text-xl font-bold backdrop-blur-xl xl:text-2xl">Resources</h3>
          <ul className="flex w-fit flex-col gap-2 rounded backdrop-blur-xl md:gap-4">
            <li>
              <a href="https://docs.theleafcoin.io/" target="_blank" rel="noreferrer noopener">
                Documentation
              </a>
            </li>
            <li>
              <a href="https://faq.theleafcoin.io/" target="_blank" rel="noreferrer noopener">
                FAQ
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
