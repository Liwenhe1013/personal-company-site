import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string) {
  return new Date(date).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function getStageColor(type: string) {
  const colors: Record<string, string> = {
    FORMATION: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    EXPLORATION: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    FOCUS: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
    EXPANSION: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    TRANSITION: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    OTHER: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300',
  }
  return colors[type] || colors.OTHER
}

export function getEventIcon(type: string) {
  const icons: Record<string, string> = {
    EDUCATION: '🎓',
    RESEARCH: '🔬',
    PROJECT: '🚀',
    PUBLICATION: '📄',
    TALK: '🎤',
    DECISION: '⚖️',
    LIFE: '❤️',
    SKILL: '💡',
    OTHER: '📌',
  }
  return icons[type] || icons.OTHER
}