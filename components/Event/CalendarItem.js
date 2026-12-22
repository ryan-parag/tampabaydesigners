import React from 'react'
import Tag from '@components/Tag'
import { formatDateParts } from '@utils/date'
import { useEventTiming } from '@utils/eventTiming'
import EventTiming from '@components/EventTiming'

const CalendarItem = ({date}) => {

  const { dayString, numString, monthString, yearString } = formatDateParts(date)

  return(
    <div className="relative z-10 rounded-lg text-center bg-white/70 dark:bg-black/70 backdrop-blur-xs overflow-hidden shadow-sm flex flex-col w-full">
      <div className="text-xs font-semibold py-1 bg-red-500 uppercase text-white font-mono tracking-widest">{dayString}</div>
      <div className="text-lg text-black dark:text-white md:text-2xl font-extrabold py-1 font-mono">{numString}</div>
      <div className="text-xs pb-1 text-black/50 dark:text-white/50 font-mono">{monthString}{' '}{yearString}</div>
    </div>
  )
}

// Static lookup so Tailwind's JIT can see the padding class.
const PX = { '3': 'px-3', '4': 'px-4' }

export const CalendarMobile = ({date, time, padding}) => {

  const { dayString, numString, monthString, yearString } = formatDateParts(date, { longMonth: true })
  const timing = useEventTiming(date)
  const showTiming = timing && timing.label && !timing.isPast

  return(
    <div className={`absolute top-0 right-0 left-0 w-full flex justify-between items-center py-2 ${PX[padding] || ''} border-b border-black/10 dark:border-white/10`}>
      <div className="text-xs font-semibold uppercase font-mono tracking-widest">
        <Tag color={'green'}><span className="font-bold font-mono leading-tight">{dayString}</span></Tag>
        <span className="mx-2 opacity-50">/</span>
        {
          showTiming ? (
            <EventTiming date={date} />
          )
          :
          (
            <>
              {monthString} {numString}{' '}{yearString}
            </>
          )
        }
      </div>
      <Tag><span className="font-bold font-mono leading-tight">{time}</span></Tag>
    </div>
  )
}

export default CalendarItem
