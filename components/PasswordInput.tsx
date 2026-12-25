'use client';

import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export interface PasswordInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  leftIcon?: React.ReactNode;
  wrapperClassName?: string;
  buttonClassName?: string;
  iconSize?: number;
}

export default function PasswordInput({
  leftIcon,
  className = '',
  wrapperClassName = '',
  buttonClassName = '',
  iconSize = 16,
  disabled,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={`relative ${wrapperClassName}`.trim()}>
      {leftIcon ? (
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
          {leftIcon}
        </span>
      ) : null}
      <input
        {...props}
        type={visible ? 'text' : 'password'}
        disabled={disabled}
        className={`${className} pr-10`.trim()}
      />
      <button
        type="button"
        disabled={disabled}
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? 'Hide password' : 'Show password'}
        aria-pressed={visible}
        className={`absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center rounded p-0.5 text-gray-400 transition hover:text-[#5145CD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5145CD]/40 disabled:pointer-events-none disabled:opacity-50 ${buttonClassName}`.trim()}
      >
        {visible ? <EyeOff size={iconSize} /> : <Eye size={iconSize} />}
      </button>
    </div>
  );
}
