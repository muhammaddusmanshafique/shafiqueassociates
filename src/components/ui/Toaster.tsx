"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: '#363636',
          color: '#fff',
          fontSize: '16px',
          padding: '16px',
          borderRadius: '8px',
        },
        success: {
          duration: 5000,
          iconTheme: {
            primary: '#4ade80',
            secondary: '#fff',
          },
          style: {
            background: '#10b981',
            color: '#fff',
            fontSize: '16px',
            fontWeight: '500',
          },
        },
        error: {
          duration: 5000,
          iconTheme: {
            primary: '#ef4444',
            secondary: '#fff',
          },
          style: {
            background: '#ef4444',
            color: '#fff',
            fontSize: '16px',
            fontWeight: '500',
          },
        },
      }}
    />
  );
}

