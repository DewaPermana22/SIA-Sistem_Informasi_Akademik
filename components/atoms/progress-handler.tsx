'use client';

import { useEffect } from 'react';
import NProgress from 'nprogress';

export default function ProgressHandler() {
    useEffect(() => {
        NProgress.done();
    }, []);

    return null;
}