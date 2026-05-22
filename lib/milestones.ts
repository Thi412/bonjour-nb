import type { Milestone } from '@/types'
export const DEFAULT_MILESTONES: Milestone[] = [
  { id:'arrived',   title:'Arrived in NB',            subtitle:'Welcome to New Brunswick!',    icon:'✈️',  phase:'arrival',     completed:true },
  { id:'bank',      title:'Opened bank account',      subtitle:'First step to financial life', icon:'🏦',  phase:'arrival',     completed:false },
  { id:'sin',       title:'Got SIN number',            subtitle:'Required for work and taxes',  icon:'🪪',  phase:'arrival',     completed:false },
  { id:'medicare',  title:'Applied for Medicare',     subtitle:'Healthcare coverage',          icon:'❤️',  phase:'settlement',  completed:false },
  { id:'licence',   title:'Driver licence exchanged', subtitle:'Road-legal in NB',             icon:'🚗',  phase:'settlement',  completed:false },
  { id:'apartment', title:'First apartment signed',   subtitle:'Your home in Canada',          icon:'🏠',  phase:'settlement',  completed:false },
  { id:'job',       title:'First job in NB',          subtitle:'Employment milestone',         icon:'💼',  phase:'integration', completed:false },
  { id:'school',    title:'Children enrolled',        subtitle:'Education started',            icon:'🏫',  phase:'integration', completed:false },
]
