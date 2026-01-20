'use client';

import { useState, useRef, useEffect } from 'react';

interface CustomDropdownOption {
    value: string;
    label: string;
    subtitle?: string;
}

interface CustomDropdownProps {
    options: CustomDropdownOption[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    label?: string;
    icon?: React.ReactNode;
}

export default function CustomDropdown({
    options,
    value,
    onChange,
    placeholder = 'Select an option',
    label,
    icon,
}: CustomDropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const selectedOption = options.find((opt) => opt.value === value);


    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (optionValue: string) => {
        onChange(optionValue);
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={dropdownRef}>
            {label && (
                <label className="block text-sm font-medium text-gray-200 mb-2">
                    {label}
                </label>
            )}


            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-700 bg-[#1a1a1a] text-white transition-all outline-none focus:outline-none focus:ring-0 flex items-center justify-between hover:bg-[#252525] hover:border-gray-600"
            >
                <div className="flex items-center space-x-3">
                    {icon && <span className="text-gray-400">{icon}</span>}
                    <span className={selectedOption ? 'text-white' : 'text-gray-400'}>
                        {selectedOption ? selectedOption.label : placeholder}
                    </span>
                </div>
                <svg
                    className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isOpen ? 'transform rotate-180' : ''
                        }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>


            {isOpen && (
                <div className="absolute z-50 w-full mt-1 bg-[#1a1a1a] rounded-lg border border-gray-800 max-h-60 overflow-y-auto shadow-xl">
                    {options.length === 0 ? (
                        <div className="px-4 py-3 text-sm text-gray-400 text-center">
                            No options available
                        </div>
                    ) : (
                        options.map((option) => (
                            <button
                                key={option.value}
                                type="button"
                                onClick={() => handleSelect(option.value)}
                                className={`w-full px-4 py-2.5 text-left transition-colors flex items-center justify-between ${option.value === value
                                    ? 'bg-[#1e1e1e] text-white'
                                    : 'text-gray-400 hover:bg-[#1e1e1e]'
                                    } ${option === options[0] ? 'rounded-t-lg' : ''} ${option === options[options.length - 1] ? 'rounded-b-lg' : ''
                                    }`}
                            >
                                <div className="flex-1">
                                    <div className="font-medium text-sm">{option.label}</div>
                                    {option.subtitle && (
                                        <div className="text-xs text-gray-600 mt-0.5">
                                            {option.subtitle}
                                        </div>
                                    )}
                                </div>
                                {option.value === value && (
                                    <svg
                                        className="w-4 h-4 text-gray-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                )}
                            </button>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}
