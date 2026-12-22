import React, { useState } from 'react'
import Logo from '@components/Logo'
import Link from 'next/link'
import { Menu, X } from 'react-feather'
import FadeIn from '@components/FadeIn'
import { useRouter } from 'next/router'
import Profile from '@components/Profile'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useViewTransition } from '@utils/viewTransition'

const NavItem = ({ href, name, mobile, state }) => {

  const navigate = useViewTransition()

  const classes = `border-b-2 inline-flex p-4 transition text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white hover:bg-yellow-500/10 dark:hover:bg-yellow-500/10 ${state === 'active' ? 'border-yellow-500 text-black dark:text-white' : 'border-transparent'}`

  const mobileClasses = `block transition px-4 py-8 text-center text-2xl hover:bg-black/10 dark:hover:bg-white/10 ${state === 'active' ? 'text-yellow-700 dark:text-yellow-300' : 'text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white'}`

  return (
    <Link
      href={href}
      onClick={navigate(href)}
      className={mobile ? mobileClasses : classes}>

      {name}

    </Link>
  );
}

const Header = () => {

  const router = useRouter()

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
    }
  ]

  const activeNavItem = (href) => {
    if(router.pathname === '/' && router.pathname === href) {
      return 'active'
    } else if (href !== '/' && router.pathname.includes(href)) {
      return 'active'
    } else {
      return 'default'
    }
  }

  const [ open, setOpen ] = useState(false)

  const reduceMotion = useReducedMotion()

  return(
    <>
      <div style={{ viewTransitionName: 'site-header' }} className="border-b border-gray-500/10 dark:border-gray-700/30 dark:bg-gray-600/10 px-4 backdrop-blur-2xl">
        <div className="container mx-auto py-2 md:py-0 flex justify-start md:justify-between gap-2 items-center">
          <button
            aria-label="Open menu"
            aria-expanded={open}
            className="inline-flex md:hidden transition dark:hover:bg-black hover:bg-gray-100 text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white rounded-full p-2"
            onClick={() => setOpen(true)}
          >
            <Menu size={20}/>
          </button>
          <Logo small />
          <ul className="hidden md:flex">
            {
              navItems.map((item, i) => (
                <li key={i}>
                  <NavItem
                    name={item.name}
                    href={item.link}
                    state={activeNavItem(item.link)}
                  />
                </li>
              ))
            }
          </ul>
        </div>
      </div>
      <AnimatePresence>
        {
          open && (
            <motion.div
              className="fixed backdrop-blur-2xl bg-white/10 dark:bg-black/10 top-0 bottom-0 right-0 left-0 z-40"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex justify-start gap-2 px-4 py-2">
                <button
                  aria-label="Close menu"
                  className="inline-flex md:hidden transition dark:hover:bg-black hover:bg-gray-100 text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white rounded-full p-2"
                  onClick={() => setOpen(false)}
                >
                  <X size={20}/>
                </button>
                <Logo small/>
              </div>
              <ul className="pt-20 flex flex-col">
                {
                  navItems.map((item, i) => (
                    <FadeIn
                      as={'li'}
                      className="block"
                      key={i}
                      delay={0.05*i}
                    >
                      <NavItem
                        mobile
                        name={item.name}
                        href={item.link}
                        state={activeNavItem(item.link)}
                      />
                    </FadeIn>
                  ))
                }
              </ul>
            </motion.div>
          )
        }
      </AnimatePresence>
    </>
  )
}

export default Header