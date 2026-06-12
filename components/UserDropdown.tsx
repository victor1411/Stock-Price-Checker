/* use client is a directive in Next.js that indicates that the 
 component should be rendered on the client side. 
 This is necessary for components that use hooks or other 
 client-side features. In this case, NavItems uses the usePathname hook, 
 which requires client-side rendering.*/

"use client"
import  { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent, 
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {useRouter} from "next/navigation"
import { LogOut } from "lucide-react"
import NavItems from "@/components/NavItems";

const UserDropdown = () => {
    /*we create a const router with userouter hook got from next/navigation */
    const router = useRouter(); /*or used destructure like const {push} =
    useRouter() and then we can use push("/sign-in") in the 
    handleSignOut function instead of router.push("/sign-in")
    /*we create a function called handleSignOut with an async keyword 
    that returns a promise we then pass router path /sign-in into the 
    router route*/
    const handleSignOut = async() => {
        router.push("/sign-in"); 
        
    }
    // Dummy user data for demonstration purposes
    const user = {name: "Umeh", email:"contact@gmail.com"};
  return (
    <DropdownMenu>
        <DropdownMenuTrigger asChild>
            {/* This a shadcn/ui button got from the shadcn website  */}
            <Button variant='ghost' className="flex items-center gap-3 text-gray-400 hover:text-yellow-500">
                {/* The Avater is a component from shadcn/ui */}
                <Avatar className="h-8 w-8">
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback className="bg-yellow-500 text-yellow-900 text-sm font-bold">
                        {user.name[0]}
                    </AvatarFallback>
                </Avatar>
                <div className="hidden md:flex flex-col item-start">
                    <span className="text-base font-medium text-gray-400">
                        {user.name}
                    </span>
                </div>
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="text-gray-400">
            <DropdownMenuLabel>
            <div className="flex relative items-center gap-3 py-2">
                <Avatar className="h-10 w-10">
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback className="bg-yellow-500 text-yellow-900 text-sm font-bold">
                        {user.name[0]}
                    </AvatarFallback>
                </Avatar>
                <div className="flex  flex-col ">
                    <span className="text-base font-medium text-gray-400">
                        {user.name}
                    </span>
                    <span className="text-sm text-gray-500">{user.email}</span>
                </div>
            </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-gray-600" />
            <DropdownMenuItem onClick={handleSignOut} className="text-gray-100 text-md font-medium focus:bg-transparent focus:text-yellow-500 transition-colors cursor-pointer">
                <LogOut className="h-4 w-4 mr-2 hidden sm:block" />
                Logout
            </DropdownMenuItem>

            <DropdownMenuSeparator className="hidden sm:block bg-gray-600" />
            <nav className = "sm:hidden">
                <NavItems />
            </nav>
        </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default UserDropdown 