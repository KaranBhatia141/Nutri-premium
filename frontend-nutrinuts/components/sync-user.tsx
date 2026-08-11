'use client';

import { useAuth } from '@clerk/nextjs';
import { useEffect, useRef } from 'react';

export function SyncUser() {
  const { isSignedIn, getToken } = useAuth();
  // console.log('isSignedIn', isSignedIn);

  useEffect(() => {
    if (!isSignedIn) return;

    getToken().then((token) => {
      if (!token) return;

      fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/me`, {
        headers:{ Authorization: `Bearer ${token}` },
      });
    });

  }, [isSignedIn, getToken]);
  return null;
}