"use client"

import Link from "next/link";
import {usePathname} from "next/navigation";
import {cn} from "@/lib/utils";

const navItemsDataPoints = [
    {label: 'Home', href: '/'},
    {label: 'Companions', href: '/companions'},
    {label: 'My Journey', href: '/my-journey'},
]

const NavItem = () => {
    const pathname: string = usePathname(); // return a string of current url path name

    return (<nav className="flex items-center gap-4">
        {[navItemsDataPoints.map(({label, href}) => (
            <Link href={href} key={label} className={cn(pathname === href && 'text-primary font-semibold')}>
                {label}
            </Link>
        ))]}
    </nav>)
}

export default NavItem;
