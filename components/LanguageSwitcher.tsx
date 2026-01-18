import { useRouter } from 'next/router'

export default function LanguageSwitcher() {
    const { asPath } = useRouter()

    // Basit bir dil tespiti
    const isTr = asPath.includes('/tr/') || asPath.endsWith('/tr')

    // Hedef URL'yi belirle
    let targetUrl = '/'
    if (isTr) {
        // TR -> EN
        // /blog/tr/foo -> /blog/en/foo
        // /tr/foo -> /en/foo
        targetUrl = asPath.replace('/tr/', '/en/').replace('/tr', '/en')
    } else {
        // EN -> TR
        // /blog/en/foo -> /blog/tr/foo
        if (asPath.includes('/en/')) {
            targetUrl = asPath.replace('/en/', '/tr/')
        } else {
            // Eğer URL'de dil kodu yoksa (ana dil EN ise), TR'ye geçiş için /tr ekle
            // Ancak bu her zaman doğru çalışmayabilir, örneğin /blog -> /blog/tr
            if (asPath.startsWith('/blog')) {
                targetUrl = asPath.replace('/blog', '/blog/tr')
            } else {
                targetUrl = '/blog/tr' // Güvenli varsayılan
            }
        }
    }

    return (
        <a
            href={targetUrl}
            style={{
                display: 'flex',
                alignItems: 'center',
                padding: '6px 12px',
                backgroundColor: 'rgba(255,255,255,0.1)',
                color: '#ffffff',
                borderRadius: '6px',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '13px',
                marginLeft: '12px',
                border: '1px solid rgba(255,255,255,0.1)'
            }}
        >
            {isTr ? 'EN' : 'TR'}
        </a>
    )
}
