
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export function Input({ label, className = '', ...props }: InputProps) {
    return (
        <div className="flex flex-col gap-2 w-full">
            {label && (
                <label className="text-gray-400 text-sm font-sans uppercase tracking-wider">
                    {label}
                </label>
            )}
            <input
                className={`bg-card border border-white/10 text-white p-4 font-sans focus:border-neon focus:outline-none focus:ring-1 focus:ring-neon transition-all placeholder:text-gray-600 ${className}`}
                {...props}
            />
        </div>
    );
}
