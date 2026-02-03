
import React from 'react';

export function Card({ children, className = '' }: { children: React.ReactNode, className?: string }) {
    return (
        <div className={`bg-card border border-white/5 p-6 ${className}`}>
            {children}
        </div>
    );
}
