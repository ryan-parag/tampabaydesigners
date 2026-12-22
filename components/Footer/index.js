import React from 'react'
import Logo from '@components/Logo'
import Link from 'next/link'
import config from '../../siteconfig.json'
import { ExternalLink } from 'react-feather'
import ThemeToggle from '@components/ThemeToggle'

const Footer = () => {

  const navItems = [
    {
      name: 'Groups',
      link: '/groups'
    }, {
      name: 'Slack',
      link: '/slack'
    }, {
      name: 'Events',
      link: '/events'
    }, {
      name: 'About',
      link: '/about'
    }, {
      name: 'Meetup',
      link: config.meetupUrl,
      external: true
    }, {
      name: 'Images',
      link: 'https://tbd-image-gen.vercel.app',
      external: true
    }, {
      name: 'Contribute',
      link: config.githubUrl,
      external: true
    }
  ]

  return (
    <footer className="border-t border-gray-500/10 dark:border-gray-700/30 dark:bg-gray-600/10 px-4 py-16">
      <div className="flex flex-col items-center">
        <Logo small mono />
        <ul className="flex flex-wrap py-4 px-4 justify-center">
          {
            navItems.map((item, i) => (
              <li
                key={i}
                className="my-2"
              >
                {item.external ? (
                  <a href={item.link} target="_blank" rel="noopener noreferrer" className="my-1 inline-flex items-center transition text-black/50 hover:text-black dark:text-white/50 dark:hover:text-white py-1 px-3 hover:bg-black/5 dark:hover:bg-white/10 rounded-full mx-2">
                    { item.name }
                    <div className="ml-1">
                      <ExternalLink size={16}/>
                    </div>
                  </a>
                ) : (
                  <Link
                    href={item.link}
                    className="my-1 inline-flex transition text-black/50 hover:text-black dark:text-white/50 dark:hover:text-white py-1 px-3 hover:bg-black/5 dark:hover:bg-white/10 rounded-full mx-2">

                    { item.name }

                  </Link>
                )}
              </li>
            ))
          }
        </ul>
        <ThemeToggle className="mt-4" />
      </div>
    </footer>
  );
}

export default Footer