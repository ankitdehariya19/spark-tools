
import React from 'react';


export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';


export type ButtonSize = 'sm' | 'md' | 'lg';


export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {

    variant?: ButtonVariant;

    size?: ButtonSize;

    isLoading?: boolean;

    icon?: React.ReactNode;

    fullWidth?: boolean;
}

function getVariantClasses(variant: ButtonVariant, disabled: boolean): string {
    if (disabled) {
        return 'bg-gray-700 text-gray-500 cursor-not-allowed';
    }

    const variants: Record<ButtonVariant, string> = {
        primary: 'bg-gray-100 text-gray-900 hover:bg-white shadow-sm',
        secondary: 'bg-gray-700 text-gray-300 hover:bg-gray-600',
        danger: 'bg-red-500 text-white hover:bg-red-600 shadow-md',
        ghost: 'text-gray-300 hover:bg-gray-800',
    };

    return variants[variant];
}


function getSizeClasses(size: ButtonSize): string {
    const sizes: Record<ButtonSize, string> = {
        sm: 'px-3 py-1.5 text-xs',
        md: 'px-4 py-2 text-sm',
        lg: 'px-6 py-3 text-base',
    };

    return sizes[size];
}

export default function Button({
    variant = 'primary',
    size = 'md',
    isLoading = false,
    icon,
    fullWidth = false,
    disabled,
    children,
    className = '',
    ...props
}: ButtonProps) {
    const isDisabled = disabled || isLoading;

    return (
        <button
            disabled={isDisabled}
            className={`
                ${getVariantClasses(variant, isDisabled)}
                ${getSizeClasses(size)}
                ${fullWidth ? 'w-full' : ''}
                rounded-md font-medium transition-all
                ${!isDisabled ? 'transform hover:scale-105 active:scale-95' : ''}
                inline-flex items-center justify-center space-x-2
                ${className}
            `}
            {...props}
        >
            {isLoading ? (
                <>
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Loading...</span>
                </>
            ) : (
                <>
                    {icon && <span>{icon}</span>}
                    {children && <span>{children}</span>}
                </>
            )}
        </button>
    );
}
