import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
export function DropdownMenu({ trigger, items, className, megaMenu = false, }) {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);
    return (_jsxs("div", { ref: menuRef, className: "relative group", children: [_jsxs("button", { onClick: () => setIsOpen(!isOpen), className: cn("flex items-center gap-1 font-sans text-sm tracking-wide transition-colors duration-300 hover:text-foreground", className), children: [trigger, _jsx(ChevronDown, { size: 16, className: cn("transition-transform duration-300", isOpen && "rotate-180") })] }), isOpen && (_jsx("div", { className: cn("absolute top-full left-0 z-50 min-w-max transition-all duration-300", megaMenu
                    ? "mt-0 w-96 bg-white shadow-xl rounded-none border-t border-border"
                    : "mt-2 bg-white rounded-lg shadow-lg border border-border"), children: megaMenu ? (_jsx("div", { className: "grid grid-cols-2 gap-0 p-6", children: items.map((item) => (_jsxs(Link, { to: item.href, onClick: () => setIsOpen(false), className: "group/item px-3 py-3 hover:bg-muted rounded transition-colors", children: [_jsx("div", { className: "font-medium text-sm text-foreground group-hover/item:text-accent", children: item.label }), item.description && (_jsx("div", { className: "text-xs text-muted-foreground mt-1", children: item.description }))] }, item.href))) })) : (_jsx("div", { className: "py-2", children: items.map((item) => (_jsx(Link, { to: item.href, onClick: () => setIsOpen(false), className: "block px-4 py-2.5 text-sm text-foreground hover:bg-muted transition-colors first:rounded-t-lg last:rounded-b-lg", children: item.label }, item.href))) })) }))] }));
}
