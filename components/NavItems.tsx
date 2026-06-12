/* use client is a directive in Next.js that indicates that the 
 component should be rendered on the client side. 
 This is necessary for components that use hooks or other 
 client-side features. In this case, NavItems uses the usePathname hook, 
 which requires client-side rendering.*/
"use client"

import {NAV_ITEMS} from "@/lib/constants";

import Link from  "next/link";
import { usePathname } from "next/navigation";

const NavItems = () => {
/* the usePathname hook is a next/navigation hook that returns the current URL path */
    const pathname = usePathname();
/*the isActive function checks if the current path matches the given path
and return a true or false and return pathname.startsWith(path)  checks is the link
is currently active*/
    const isActive = (path: string) =>{
        if (path === '/') return pathname === '/'; 
        
        return pathname.startsWith(path);   
    }
  return (
    /* The ul tag is the container for the navigation items with a 
    tailwind CSS class of flex flex-col sm:flex-row p-2 gap-3 
    sm:gap-10 font-medium which are custom styles got from 
    the  */
    <ul className="flex flex-col sm:flex-row p-2 gap-3 sm:gap-10 font-medium">
        {/* we have a map function that iterates over the 
    NAV_ITEMS array and renders a li tag for each item with a key of
    href and a Link component that navigates to the href and disp lays
    he label with a tailwind CSS class of hover:text-yellow-500 
    transition-colors and if the current path is active it will add 
     the text-gray-100 class to the Link component */}
        {NAV_ITEMS.map(({href, label}) => (
            <li key={href}>
                {/* In the Link component we used a dymanic tailwind CSS class
                which simplely mean that it will apply the class based on the condition if 
                isActive(href) is true got from the isActive function  */}
                <Link href={href} className = {`hover:text-yellow-500 transition-colors ${
                    isActive(href) ? 'text-gray-100' : ''
                }`}>
                    {label}
                </Link>
            </li>
        ))}
    </ul>
  )
}

export default NavItems