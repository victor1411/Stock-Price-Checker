import Header from "@/components/Header";


/* from the props object and is of type React.ReactNode which means it can 
 be any valid React element or a string or a number or an array of React 
 elements or null or undefined. The component returns a main element with 
 the component is taken children as a prop which is destructured */ 
const Layout = ({ children } : { children: React.ReactNode }) => {
  return (
    /*a class name of min-h-screen and text-gray-400 which are Tailwind CSS 
    classes that set the minimum height of the screen and the text color
    respectively. Inside the main element, there is a Header component 
    and a div with a class name of container py-10 which are also Tailwind 
    CSS classes that set the maximum width of the container and add padding 
    to the top and bottom respectively.*/
    /*The children prop is rendered inside the div, allowing any 
    content passed to the Layout component to be displayed within the 
    container.*/ 
    <main className='min-h-screen text-gray-400'>
        <Header />
        <div className = "container py-10">
            {children}
        </div>
    </main>
  )
}

export default Layout