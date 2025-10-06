import { FloatingElementProps } from "@/types/element";

const FloatingElement = ({ element }: FloatingElementProps) => (
    <div
        className={`absolute ${element.position} ${element.size} ${element.gradient} rounded-full ${element.blur} ${element.pulse ? 'animate-pulse' : ''}`}
        style={{
            animation: element.pulse ? `gentleFloat ${element.animation} ease-in-out infinite` : `gentleFloat ${element.animation} ease-in-out infinite`,
            animationDelay: element.delay,
            animationDuration: element.pulse ? "4s" : undefined
        }}
    ></div>
);

export default FloatingElement;