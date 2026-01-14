import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function BlogRedirect() {
    const router = useRouter();

    useEffect(() => {
        // Default to Turkish blog if accessing /blog directly
        router.replace('/blog/tr');
    }, [router]);

    return null;
}
