import type React from "react";

type PrimaryButton = {
    label: string;
    variant: "primary";
    onClick: () => void;
} 

type IconButton = {
    variant: "icon" ;
    icon: React.ReactNode
    onClick: () => void;
} 

type LinkButton = {
    variant: "link";
    href: string;
    target?: "_blank" | "_self" | "_parent" | "_top";
    rel?: "noopener noreferrer";
    label: string;
    onClick?: () => void;
}


type ButtonProps = PrimaryButton | IconButton | LinkButton

export function Button( props: ButtonProps ){
    const { variant, onClick } = props
    

if (variant === "primary") {
    return (
        <button onClick={onClick} className="btn btn-primary">{props.label}</button>
    )} 
    
    else if (variant === "icon") {
        return (
            <button onClick={onClick} className="btn btn-icon">
                {props.icon}
            </button>
        )
    } else if (variant === "link") {
        const rel = props.target === "_blank" ? "noopener noreferrer" : props.rel;
    return (
        <a href={props.href} target={props.target} rel={rel} className="btn btn-link">
            {props.label}
        </a>
    )
 } 
 else {
    throw new Error("Unexpected variant")
 }
}