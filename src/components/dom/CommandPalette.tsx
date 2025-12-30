import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ActionItem {
    name: string
    href?: string
    action?: () => void
}

export const CommandPalette = () => {
    const [isOpen, setIsOpen] = useState(false)

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault()
                setIsOpen((prev) => !prev)
            }
            if (e.key === 'Escape') setIsOpen(false)
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [])

    const actions = [
        { name: 'Go to Introduction', href: '#introduction' },
        { name: 'Go to About', href: '#about' },
        { name: 'Go to Works', href: '#projects' },
        { name: 'Download CV', action: () => alert('Generating CV...') },
        { name: 'Github', href: 'https://github.com/arartz' },
    ]

    const handleAction = (item: ActionItem) => {
        if (item.href) {
            if (item.href.startsWith('#')) {
                document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' })
            } else {
                window.open(item.href, '_blank')
            }
        } else if (item.action) {
            item.action()
        }
        setIsOpen(false)
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        style={{
                            position: 'fixed',
                            inset: 0,
                            backgroundColor: 'rgba(0,0,0,0.8)',
                            backdropFilter: 'blur(4px)',
                            zIndex: 10000
                        }}
                    />
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.95, opacity: 0, y: 20 }}
                        style={{
                            position: 'fixed',
                            top: '20%',
                            left: '50%',
                            width: '90%', // Responsive width (was 100%)
                            maxWidth: '500px',
                            x: '-50%', // Use x instead of translateX for framer-motion props if possible, but style is okay
                            transform: 'translateX(-50%)', // Standard CSS transform
                            zIndex: 10001
                        }}
                    >
                        <div className="glass" style={{ padding: '1rem', border: '1px solid #333', borderRadius: '8px' }}>
                            <div style={{ padding: '0.5rem', opacity: 0.5, fontSize: '0.8rem', textTransform: 'uppercase' }}>
                                Navigation & Actions
                            </div>
                            <div style={{ marginTop: '0.5rem' }}>
                                {actions.map((item, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handleAction(item)}
                                        style={{
                                            width: '100%',
                                            textAlign: 'left',
                                            padding: '1rem',
                                            background: 'transparent',
                                            border: 'none',
                                            color: '#fff',
                                            cursor: 'pointer',
                                            borderRadius: '4px',
                                            fontSize: '1rem'
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                                    >
                                        {item.name}
                                    </button>
                                ))}
                            </div>
                            <div style={{ marginTop: '1rem', padding: '0.5rem', opacity: 0.3, fontSize: '0.75rem', textAlign: 'right' }}>
                                Esc to close · Ctrl + K
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
