import { useRouter } from 'next/router'

export default function CourseSwitcher() {
    const { asPath } = useRouter()
    const isClaudeCourse = asPath.startsWith('/claude-course')

    return (
        <a
            href={isClaudeCourse ? '/' : '/claude-course'}
            style={{
                display: 'flex',
                alignItems: 'center',
                padding: '6px 12px',
                backgroundColor: isClaudeCourse ? '#2563EB' : '#7C3AED',
                color: '#ffffff',
                borderRadius: '6px',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '13px',
                marginLeft: '12px',
                whiteSpace: 'nowrap',
                border: '1px solid rgba(255,255,255,0.1)'
            }}
        >
            {isClaudeCourse ? '← Antigravity Kursuna Dön' : 'Claude Code Arşivi →'}
        </a>
    )
}
