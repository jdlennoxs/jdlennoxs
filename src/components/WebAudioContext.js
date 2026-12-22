const { createContext, useState, useEffect, useContext, useMemo } = require('react')

const WebAudioContext = createContext()

const WebAudioContextProvider = ({ children }) => {
  const [audioContext, setAudioContext] = useState(null)

  useEffect(() => {
    const getWindow = () => {
      const context = new (window.AudioContext || window.webkitAudioContext)()
      setAudioContext(context)
    }

    getWindow()
  }, [])

  const contextValue = useMemo(
    () => ({
      audioContext,
    }),
    [audioContext]
  )

  useEffect(() => {
    console.log(audioContext)
  }, [audioContext])

  return <WebAudioContext.Provider value={contextValue}>{children}</WebAudioContext.Provider>
}

// context consumer hook
const useAudioContext = () => {
  // get the context
  const context = useContext(WebAudioContext)

  // if `undefined`, throw an error
  if (context === undefined) {
    throw new Error('useAudioContext was used outside of its Provider')
  }

  return context
}

export { WebAudioContext, WebAudioContextProvider, useAudioContext }
