import React from 'react'
import useSWR from 'swr';
import fetcher from '@utils/fetcher';
import { motion } from 'framer-motion'
import { MapPin, Clock, ExternalLink } from 'react-feather'
import Box from '@components/Box'
import AddToCalendar from './AddToCalendar';
import config from '../../siteconfig.json'
import { useEventTiming } from '@utils/eventTiming'
import PageIcon from '@components/PageIcon';

const EventInfo = ({ event, date, location }) => {

  const { data, error } = useSWR(`/api/hangout-locations/${location}`, fetcher);
  const timing = useEventTiming(event?.date)
  const isPast = Boolean(timing?.isPast)
  const showTiming = timing && timing.label && !isPast

  return(
    <div className="grid grid-cols-1">
      <Box mt={'0'}>
        <motion.div
          className="relative w-full opacity-0 top-4"
          animate={{ opacity: 1, top: 0 }}
          transition={{ duration: 0.3, delay: 0.5 }}
        >
          {
            !isPast && (
              <a
                href={event?.link || config.meetupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition transform pl-1 pr-2 py-0 mb-4 bg-black/10 hover:bg-black/20 text-black dark:bg-white/90 dark:hover:bg-white/100 rounded-lg flex items-center gap-0 text-sm active:scale-[97%] active:shadow-inner"
              >
                <PageIcon type={'meetup'} size={16}/>
                <span className="flex-1 w-full">RSVP on Meetup</span>
                <ExternalLink size={'14'} className="ml-1"/>
              </a>
            )
          }
          {
            showTiming ? (
              <span className={`mb-2 flex items-center gap-2 w-full text-sm font-semibold ${timing.status === 'live' ? 'text-green-700 dark:text-green-400' : 'text-yellow-700 dark:text-yellow-500'}`}>
                {timing.status === 'live' && (
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75 motion-safe:animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                  </span>
                )}
                {timing.label}
              </span>
            )
            :
            null
          }
          {
            isPast ? (
              <span className="mb-2 flex items-center w-full text-sm font-semibold text-red-700 dark:text-red-500">This event already took place</span>
            )
            :
            null
          }
          <div className="flex items-center mb-2 text-black/60 dark:text-white/50">
            <span className="pr-2 mt-0 mb-0 text-sm">Date and time</span>
            <Clock size={'16'}/>
          </div>
          <p className="text-sm my-0">
            {date}
          </p>
          {
            event && !isPast ? (
              <div className="my-2">
                <AddToCalendar
                  name={event.name}
                  description={event.description}
                  location={event.location}
                  dateTime={event.date}
                />
              </div>
            )
            :
            null
          }
        </motion.div>
        <hr className="my-4 border-b border-gray-400/10 dark:border-gray-400/10"/>
        <motion.div
          className="relative w-full opacity-0 top-4"
          animate={{ opacity: 1, top: 0 }}
          transition={{ duration: 0.3, delay: 0.7 }}
        >
          {
            data ? (
              <>
                <div className="flex items-center mb-2 text-black/60 dark:text-white/50">
                  <span className="pr-2 mt-0 mb-0 text-sm">Location</span>
                  <MapPin size={'16'}/>
                </div>
                <div>
                  <p className="text-sm font-bold my-0">{data.item.name}</p>
                  <span className="text-xs">{data.item.address}</span>
                  {
                    data.item.name === 'TBA' ? (
                      <span className="block text-sm mt-2">Location TBA</span>
                    )
                    :
                    (
                      <div className="mt-2">
                        <a className="inline-block text-xs underline" href={`https://maps.google.com/?q=${data.item.name}`} target="_blank" rel="noreferrer">View on Map</a>
                      </div>
                    )
                  }
                </div>
              </>
            )
            :
            (
              <div className="px-2 pb-2">
                <span>Loading...</span>
              </div>
            )
          }
        </motion.div>
      </Box>
    </div>
  )
}

export default EventInfo