import React, { createContext, useEffect, useState } from 'react'

const LOCAL_SETTINGS_KEY = 'evmcodes_settings'

type ContextProps = {
  getSetting: (key: string) => any
  setSetting: (key: string, value: any) => void
  settings: any
  settingsLoaded: boolean
}

export enum Setting {
  EditorCodeType = 'editor::codetype',
  VmChain = 'vm::chain',
  VmFork = 'vm::fork',
}

export const SettingsContext = createContext<ContextProps>({
  settings: {},
  settingsLoaded: false,

  getSetting: () => null,
  setSetting: () => null,
})

export const SettingsProvider: React.FC<{}> = ({ children }) => {
  const [settings, setSettings] = useState<any>({})
  const [settingsLoaded, setSettingsLoaded] = useState(false)

  const getSetting = (key: string) => {
    return settings[key]
  }

  const setSetting = (key: string, value: any) => {
    setSettings((previous: Record<string, unknown>) => ({
      ...previous,
      [key]: value,
    }))
  }

  useEffect(() => {
    try {
      const current = localStorage.getItem(LOCAL_SETTINGS_KEY)
      const saved = current ? JSON.parse(current) : null
      if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
        setSettings((previous: Record<string, unknown>) => ({
          ...saved,
          ...previous,
        }))
      }
    } catch {
      // Invalid or unavailable storage should not prevent the app loading.
    }
    setSettingsLoaded(true)
  }, [])

  useEffect(() => {
    if (settingsLoaded) {
      try {
        localStorage.setItem(LOCAL_SETTINGS_KEY, JSON.stringify(settings))
      } catch {
        // Keep the current session usable when storage is blocked or full.
      }
    }
  }, [settings, settingsLoaded])

  return (
    <SettingsContext.Provider
      value={{
        settings,
        settingsLoaded,

        getSetting,
        setSetting,
      }}
    >
      {children}
    </SettingsContext.Provider>
  )
}
