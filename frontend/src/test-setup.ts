// Tests run in English whatever the language of the machine (Node reports the system's).
Object.defineProperty(globalThis.navigator, 'languages', { value: ['en-US'], configurable: true })
Object.defineProperty(globalThis.navigator, 'language', { value: 'en-US', configurable: true })
