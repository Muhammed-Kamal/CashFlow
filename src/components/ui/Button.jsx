import clsx from 'clsx';

const Button = ({ 
    children, 
    onClick, 
    type = 'button', 
    variant = 'primary', 
    size = 'md', 
    className, 
    disabled = false,
    icon: Icon,
    fullWidth = false,
    ...props 
}) => {
    const baseStyles = "inline-flex items-center justify-center gap-2 font-bold transition-all duration-200 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100";
    
    const variants = {
        primary: "bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30",
        secondary: "bg-gray-100 dark:bg-white/5 text-black dark:text-white border border-gray-200 dark:border-white/10 hover:bg-gray-200 dark:hover:bg-white/10",
        danger: "bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-500/20",
        success: "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-500/20",
        ghost: "text-black dark:text-white hover:bg-gray-100 dark:hover:bg-white/10",
        outline: "border-2 border-cyan-600 text-cyan-600 hover:bg-cyan-50 dark:hover:bg-cyan-900/10"
    };

    const sizes = {
        sm: "px-3 py-1.5 text-xs rounded-lg",
        md: "px-5 py-2.5 text-sm rounded-xl",
        lg: "px-8 py-3.5 text-base rounded-2xl"
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={clsx(
                baseStyles,
                variants[variant],
                sizes[size],
                fullWidth && "w-full",
                className
            )}
            {...props}
        >
            {Icon && <Icon className={clsx(size === 'sm' ? 'w-4 h-4' : 'w-5 h-5')} />}
            {children}
        </button>
    );
};

export default Button;
