import React, { useState, useEffect } from 'react'
import Attend from './Attend'
import { Check } from 'react-feather'
import moment from 'moment'
import { motion } from 'framer-motion'
import { GroupLogo } from '@components/Logo'
import { CalendarMobile } from './CalendarItem'
import Avatar from '@components/Avatar'
import EventTiming from '@components/EventTiming'

const Header = ({ event }) => {

  const [copy, setCopy] = useState(false)

  async function copyTextToClipboard(text) {
    if ('clipboard' in navigator) {
      return await navigator.clipboard.writeText(text);
    } else {
      return document.execCommand('copy', true, text);
    }
  }

  const copyLink = (string) => {
    copyTextToClipboard(string)
    .then(() => {
      setCopy(true)
    })
  }

  useEffect(() => {
    setTimeout(() => {
      setCopy(false)
    }, 3000)
  },[copy])

  return(
    <div style={{ viewTransitionName: 'event-card' }} className="bg-white dark:bg-zinc-900/70 w-full border-b border-gray-400/10 dark:border-gray-400/10 shadow-lg relative">
      <div className="w-full md:hidden">
        <CalendarMobile
          date={event.date}
          time={moment(event.date).format('LT')}
          padding={'3'}
        />
      </div>
      <div className="container px-3 pb-8 pt-12 md:pt-8 mx-auto lg:w-1/2 flex">
        <div className="flex-1 pr-4">
          <div className="hidden md:flex flex-wrap items-center gap-2 text-xs lg:text-sm">
            <span>{moment(event.date).format('LLLL')}</span>
            <EventTiming date={event.date} />
          </div>
          <h1 className="my-3 text-2xl lg:text-4xl" style={{ viewTransitionName: 'event-title' }}>{event.name}</h1>
          <motion.div
            className="relative flex items-center opacity-0"
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <span>
              Hosted by
            </span>
            <div className="inline-flex items-center ml-2 dark:text-white text-black">
              <div className="h-6 w-6">
                <GroupLogo group={event.org}/>
              </div>
              <strong className="mx-2">{event.org}</strong>
              {
                copy ? (
                  <div className="cursor-pointer inline-flex justify-center items-center text-sm">
                    <Check size={'16'} className="text-green-500 mr-2"/>
                    Copied
                  </div>
                )
                :
                (
                  <button onClick={() => copyLink(`https://tampabay.design/events/${event.id}`)} className="underline text-sm">Copy Link</button>
                )
              }
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Header
