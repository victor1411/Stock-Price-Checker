import Link from "next/link";
import Image from "next/image";
import NavItems from "@/components/NavItems"
import UserDropdown from "@/components/UserDropdown"

const  Header = () => { 
  return (
    /* The header tag is the container for the header content with a tailwind CSS classname of 
    sticky top-0 header sticky for the header to remain at the top of the 
    page while scrolling, top-0 tell react that the position inside the component
    should not be moved and header is a custom component the div tag contains a Link and image tags
    which are imported from nextjs library the div has the tailwind CSS class container header-wrapper 
    which are custom style got from the global styleswe have the nav tag with the navItems componente 
    which are    */
    <header className ="sticky top-0 header">
      
      <div className="container header-wrapper">
        <Link href="/">
          <Image src="/assets/icons/logo.svg" alt="Stock Price Checker" width={140} height={32} className="h-8 w-auto cursor-pointer"/>
        </Link>
        <nav className='hidden sm:block'>
          {/* NavItem */}
          <NavItems/>
        </nav>
        {/* UserDropdown */}
        <UserDropdown />
      </div>
    </header>
  ) 
}

export default  Header