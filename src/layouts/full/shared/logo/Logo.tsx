
import { Link } from 'react-router'
import LogoIcon from 'src/assets/images/logos/logoicon.svg'
import { SidebarMenuButton } from 'src/components/ui/sidebar'

const Logo = () => {
    return (
        <SidebarMenuButton
            size="lg"
            render={<Link to="/" aria-label="Shadcn Dashboard Home" />}
            className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
        >
            <img src={LogoIcon} alt="Shadcn Dashboard logo" />
        </SidebarMenuButton>
    )
}

export default Logo
