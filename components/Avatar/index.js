import React from 'react'
import Image from "next/image"

const Avatar = ({ name, img, color, sm }) => {

  const abbr = name.slice(0, 1)

  const getType = color => {
    switch(color) {
      case 'red':
        return 'bg-red-500/10 text-red-500 border-red-500/10 dark:border-red-500/20'
        break;
      case 'blue':
        return 'bg-blue-500/10 text-blue-500 border-blue-500/10 dark:border-blue-500/20'
        break;
      case 'green':
        return 'bg-green-500/10 text-green-500 border-green-500/10 dark:border-green-500/20'
        break;
      case 'purple':
        return 'bg-purple-500/10 text-purple-500 border-purple-500/10 dark:border-purple-500/20'
        break;
      case 'yellow':
        return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/10 dark:border-yellow-500/20'
        break;
      case 'indigo':
        return 'bg-indigo-500/10 text-indigo-500 border-indigo-500/10 dark:border-indigo-500/20'
        break;
      case 'pink':
        return 'bg-pink-500/10 text-pink-500 border-pink-500/10 dark:border-pink-500/20'
        break;
      default:
        return 'bg-slate-500/10 border-slate-500/10 dark:border-slate-500/20'
    }
  }

  return(
    <div className={`inline-flex items-center justify-center rounded-full ${sm ? 'w-8 h-8' : 'w-12 h-12'} border ${getType(color)} relative overflow-hidden`} title={name}>
      {
        img ? (
          <Image src={img ?? ''} alt={name} fill className="object-cover" />
        )
        :
        (
          <span className="uppercase">{abbr}</span>
        )
      }
    </div>
  )
}

export default Avatar