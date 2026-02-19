interface ButtonProps {
    side: number;
    topBottom: number;
    color: string;
    children: React.ReactNode;
}

const Button = ({ side, topBottom, color, children }: ButtonProps) => {
    return (
        <button className={`px-${side} py-${topBottom} bg-${color}`}>
            {children}
        </button>
    )
}

export default Button;